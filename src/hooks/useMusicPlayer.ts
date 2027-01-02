"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MusicTrack } from "@/data/music";

export type TrackPlaybackStatus =
  | "idle"
  | "loading"
  | "playing"
  | "paused"
  | "spotify-only"
  | "error";

export type TrackAudioSource = "local" | "youtube" | "preview" | "spotify-only";

interface ResolvedTrackCacheEntry {
  source: TrackAudioSource;
  audioUrl: string | null;
  youtubeId: string | null;
  artworkUrl: string | null;
}

interface YTPlayer {
  loadVideoById: (videoId: string) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  setVolume: (volume: number) => void;
  mute: () => void;
  unMute: () => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      height?: string | number;
      width?: string | number;
      videoId?: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayer }) => void;
        onStateChange?: (event: { data: number; target: YTPlayer }) => void;
        onError?: (event: { data: number; target: YTPlayer }) => void;
      };
    },
  ) => YTPlayer;
  PlayerState: {
    UNSTARTED: -1;
    ENDED: 0;
    PLAYING: 1;
    PAUSED: 2;
    BUFFERING: 3;
    CUED: 5;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const STORAGE_VOLUME_KEY = "sobri-music-volume";
const STORAGE_TRACK_KEY = "sobri-music-track-index";
const DEFAULT_VOLUME = 60;

let ytApiPromise: Promise<YTNamespace | null> | null = null;

/**
 * Lazily injects the official YouTube IFrame Player API only after the user clicks Play,
 * keeping initial page load at 0 KB of third-party player code.
 */
function loadYouTubeIframeAPI(): Promise<YTNamespace | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise<YTNamespace | null>((resolve) => {
    const timeout = window.setTimeout(() => {
      ytApiPromise = null;
      resolve(null);
    }, 8000);

    const finish = (yt: YTNamespace | null) => {
      window.clearTimeout(timeout);
      if (!yt) ytApiPromise = null;
      resolve(yt);
    };

    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousReady?.();
      finish(window.YT ?? null);
    };

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]',
    );
    if (!existing) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => finish(null);
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

interface UseMusicPlayerOptions {
  tracks: readonly MusicTrack[];
  /** Only emit progress re-renders while UI is expanded to keep background playback 0-render */
  emitProgress?: boolean;
  /** Fetch live playlist updates from /api/spotify/playlist after mount (default true) */
  enableLiveSync?: boolean;
}

export function useMusicPlayer({
  tracks: fallbackTracks,
  emitProgress = false,
  enableLiveSync = true,
}: UseMusicPlayerOptions) {
  const [tracks, setTracks] = useState<readonly MusicTrack[]>(fallbackTracks);
  const [playlistName, setPlaylistName] = useState("Spotify Picks");
  const [playlistUrl, setPlaylistUrl] = useState<string | null>(null);
  const [isSynced, setIsSynced] = useState(false);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [status, setStatus] = useState<TrackPlaybackStatus>("idle");
  const [volume, setVolumeState] = useState(DEFAULT_VOLUME);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [artworkMap, setArtworkMap] = useState<Record<string, string>>({});
  const [sourceMap, setSourceMap] = useState<Record<string, TrackAudioSource>>(
    {},
  );

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ytContainerRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayer | null>(null);
  const activeEngineRef = useRef<"none" | "html5" | "youtube">("none");
  const fallbackAttemptedRef = useRef<Set<string>>(new Set());

  const resolvedCacheRef = useRef<Map<string, ResolvedTrackCacheEntry>>(
    new Map(),
  );
  const activeRequestIdRef = useRef(0);
  const lastNonZeroVolumeRef = useRef(DEFAULT_VOLUME);
  const emitProgressRef = useRef(emitProgress);
  emitProgressRef.current = emitProgress;
  const currentIndexRef = useRef(currentIndex);
  currentIndexRef.current = currentIndex;
  const tracksRef = useRef(tracks);
  tracksRef.current = tracks;
  const volumeRef = useRef(volume);
  volumeRef.current = volume;

  // Hydrate persisted volume & track selection without touching Audio, YouTube, or network
  useEffect(() => {
    try {
      const savedVol = window.localStorage.getItem(STORAGE_VOLUME_KEY);
      if (savedVol !== null) {
        const parsed = Number(savedVol);
        if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 100) {
          setVolumeState(parsed);
          volumeRef.current = parsed;
          if (parsed > 0) lastNonZeroVolumeRef.current = parsed;
        }
      }

      const savedIdx = window.localStorage.getItem(STORAGE_TRACK_KEY);
      if (savedIdx !== null) {
        const parsedIdx = Number(savedIdx);
        if (
          Number.isInteger(parsedIdx) &&
          parsedIdx >= 0 &&
          parsedIdx < tracksRef.current.length
        ) {
          setCurrentIndex(parsedIdx);
          currentIndexRef.current = parsedIdx;
        }
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  // Live Spotify playlist sync (non-blocking; keeps fallbackTracks if env vars are unset)
  useEffect(() => {
    if (!enableLiveSync || typeof fetch !== "function") return;
    let cancelled = false;

    const syncPlaylist = async () => {
      try {
        const res = await fetch("/api/spotify/playlist");
        if (!res.ok || cancelled) return;
        const data = (await res.json()) as {
          synced?: boolean;
          playlistName?: string;
          playlistUrl?: string | null;
          tracks?: MusicTrack[];
        };
        if (cancelled || !Array.isArray(data.tracks) || data.tracks.length === 0) {
          return;
        }
        if (data.synced) {
          setTracks(data.tracks);
          tracksRef.current = data.tracks;
          setPlaylistName(data.playlistName || "Spotify Playlist");
          setPlaylistUrl(data.playlistUrl ?? null);
          setIsSynced(true);
          setCurrentIndex((prev) => {
            const clamped = Math.min(prev, data.tracks!.length - 1);
            currentIndexRef.current = clamped;
            return clamped;
          });
        }
      } catch {
        // Keep static fallback tracks silently when offline
      }
    };

    void syncPlaylist();
    return () => {
      cancelled = true;
    };
  }, [enableLiveSync]);

  const syncProgressNow = useCallback(() => {
    if (activeEngineRef.current === "youtube" && ytPlayerRef.current) {
      try {
        const t = ytPlayerRef.current.getCurrentTime();
        const d = ytPlayerRef.current.getDuration();
        if (Number.isFinite(t) && t >= 0) setCurrentTime(t);
        if (Number.isFinite(d) && d > 0) setDuration(d);
      } catch {
        // Player may still be initializing
      }
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;
    setCurrentTime(audio.currentTime || 0);
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      setDuration(audio.duration);
    }
  }, []);

  // Poll YouTube timestamp at 4 Hz ONLY while expanded & playing (0 background re-renders when collapsed)
  useEffect(() => {
    if (!emitProgress) return;
    syncProgressNow();
    if (status !== "playing" || activeEngineRef.current !== "youtube") return;

    const timer = window.setInterval(syncProgressNow, 250);
    return () => window.clearInterval(timer);
  }, [emitProgress, status, syncProgressNow]);

  const resolveTrackMedia = useCallback(
    async (track: MusicTrack): Promise<ResolvedTrackCacheEntry> => {
      const cached = resolvedCacheRef.current.get(track.id);
      if (cached) return cached;

      try {
        const qs = new URLSearchParams({
          title: track.title,
          artist: track.artist,
        });
        const res = await fetch(
          `/api/music/${encodeURIComponent(track.id)}?${qs.toString()}`,
          { cache: "force-cache" },
        );
        if (!res.ok) {
          return {
            source: "spotify-only",
            audioUrl: null,
            youtubeId: null,
            artworkUrl: null,
          };
        }
        const data = (await res.json()) as {
          source?: TrackAudioSource;
          audioUrl?: string | null;
          youtubeId?: string | null;
          artworkUrl?: string | null;
        };

        const entry: ResolvedTrackCacheEntry = {
          source: data.source ?? "spotify-only",
          audioUrl: data.audioUrl ?? null,
          youtubeId: data.youtubeId ?? null,
          artworkUrl: data.artworkUrl ?? null,
        };

        if (entry.audioUrl || entry.youtubeId) {
          resolvedCacheRef.current.set(track.id, entry);
        }

        if (entry.artworkUrl) {
          setArtworkMap((prev) =>
            prev[track.id] ? prev : { ...prev, [track.id]: entry.artworkUrl! },
          );
        }

        return entry;
      } catch {
        return {
          source: "spotify-only",
          audioUrl: null,
          youtubeId: null,
          artworkUrl: null,
        };
      }
    },
    [],
  );

  const playIndexRef = useRef<(index: number) => Promise<void>>(
    async () => {},
  );

  const ensureAudioElement = useCallback(() => {
    if (audioRef.current) return audioRef.current;

    const audio = new Audio();
    audio.preload = "none";
    audio.volume = volumeRef.current / 100;

    let lastProgressTick = 0;

    audio.addEventListener("loadedmetadata", () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
    });

    audio.addEventListener("timeupdate", () => {
      if (!emitProgressRef.current) return;
      const now = performance.now();
      if (now - lastProgressTick < 250) return;
      lastProgressTick = now;
      setCurrentTime(audio.currentTime || 0);
    });

    audio.addEventListener("ended", () => {
      const list = tracksRef.current;
      if (list.length <= 1) {
        setStatus("paused");
        setCurrentTime(0);
        return;
      }
      const nextIdx = (currentIndexRef.current + 1) % list.length;
      void playIndexRef.current(nextIdx);
    });

    audio.addEventListener("error", () => {
      setStatus("spotify-only");
    });

    audioRef.current = audio;
    return audio;
  }, []);

  const playHtml5Audio = useCallback(
    async (
      audioUrl: string,
      trackId: string,
      source: "local" | "preview",
      reqId: number,
    ) => {
      try {
        ytPlayerRef.current?.pauseVideo();
      } catch {
        // ignore
      }
      activeEngineRef.current = "html5";
      setSourceMap((prev) =>
        prev[trackId] === source ? prev : { ...prev, [trackId]: source },
      );

      const audio = ensureAudioElement();
      audio.pause();
      if (audio.src !== audioUrl) {
        audio.src = audioUrl;
      }
      audio.currentTime = 0;
      audio.volume = volumeRef.current / 100;
      audio.muted = volumeRef.current === 0;

      try {
        await audio.play();
        if (reqId !== activeRequestIdRef.current) return;
        setStatus("playing");
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          setDuration(audio.duration);
        }
      } catch {
        if (reqId !== activeRequestIdRef.current) return;
        setStatus("paused");
      }
    },
    [ensureAudioElement],
  );

  const playViaYouTube = useCallback(
    async (
      track: MusicTrack,
      videoId: string,
      fallbackMedia: ResolvedTrackCacheEntry,
      reqId: number,
    ) => {
      const YT = await loadYouTubeIframeAPI();
      if (reqId !== activeRequestIdRef.current) return;

      if (!YT || !ytContainerRef.current) {
        if (fallbackMedia.audioUrl) {
          await playHtml5Audio(
            fallbackMedia.audioUrl,
            track.id,
            "preview",
            reqId,
          );
        } else {
          setSourceMap((prev) => ({ ...prev, [track.id]: "spotify-only" }));
          setStatus("spotify-only");
        }
        return;
      }

      if (audioRef.current) {
        audioRef.current.pause();
      }

      activeEngineRef.current = "youtube";
      setSourceMap((prev) =>
        prev[track.id] === "youtube" ? prev : { ...prev, [track.id]: "youtube" },
      );
      if (!track.artworkUrl) {
        setArtworkMap((prev) =>
          prev[track.id]
            ? prev
            : {
                ...prev,
                [track.id]: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
              },
        );
      }

      if (ytPlayerRef.current) {
        try {
          if (volumeRef.current === 0) {
            ytPlayerRef.current.mute();
            ytPlayerRef.current.setVolume(0);
          } else {
            ytPlayerRef.current.unMute();
            ytPlayerRef.current.setVolume(volumeRef.current);
          }
          ytPlayerRef.current.loadVideoById(videoId);
          return;
        } catch {
          try {
            ytPlayerRef.current.destroy();
          } catch {
            // ignore
          }
          ytPlayerRef.current = null;
        }
      }

      const mountNode = document.createElement("div");
      ytContainerRef.current.innerHTML = "";
      ytContainerRef.current.appendChild(mountNode);

      ytPlayerRef.current = new YT.Player(mountNode, {
        height: "1",
        width: "1",
        videoId,
        playerVars: {
          autoplay: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: ({ target }) => {
            if (volumeRef.current === 0) {
              target.mute();
              target.setVolume(0);
            } else {
              target.unMute();
              target.setVolume(volumeRef.current);
            }
            target.playVideo();
          },
          onStateChange: ({ data, target }) => {
            if (activeEngineRef.current !== "youtube") return;
            if (data === 1) {
              setStatus("playing");
              if (volumeRef.current === 0) {
                target.mute();
                target.setVolume(0);
              } else {
                target.unMute();
                target.setVolume(volumeRef.current);
              }
              const d = target.getDuration();
              if (Number.isFinite(d) && d > 0) setDuration(d);
            } else if (data === 2) {
              setStatus("paused");
            } else if (data === 3) {
              setStatus("loading");
            } else if (data === 0) {
              const list = tracksRef.current;
              const nextIdx = (currentIndexRef.current + 1) % list.length;
              void playIndexRef.current(nextIdx);
            }
          },
          onError: () => {
            if (activeEngineRef.current !== "youtube") return;
            const activeTrack = tracksRef.current[currentIndexRef.current];
            if (!activeTrack) return;

            if (
              activeTrack.youtubeFallbackId &&
              !fallbackAttemptedRef.current.has(activeTrack.id)
            ) {
              fallbackAttemptedRef.current.add(activeTrack.id);
              try {
                ytPlayerRef.current?.loadVideoById(
                  activeTrack.youtubeFallbackId,
                );
                return;
              } catch {
                // fall through
              }
            }

            const cached = resolvedCacheRef.current.get(activeTrack.id);
            if (cached?.audioUrl) {
              void playHtml5Audio(
                cached.audioUrl,
                activeTrack.id,
                "preview",
                activeRequestIdRef.current,
              );
            } else {
              setSourceMap((prev) => ({
                ...prev,
                [activeTrack.id]: "spotify-only",
              }));
              setStatus("spotify-only");
            }
          },
        },
      });
    },
    [playHtml5Audio],
  );

  const playTrack = useCallback(
    async (index: number) => {
      const list = tracksRef.current;
      if (!list.length) return;

      const safeIndex = ((index % list.length) + list.length) % list.length;
      const track = list[safeIndex];
      if (!track) return;

      const reqId = ++activeRequestIdRef.current;
      setCurrentIndex(safeIndex);
      currentIndexRef.current = safeIndex;
      setCurrentTime(0);
      setDuration(0);
      setStatus("loading");

      try {
        window.localStorage.setItem(STORAGE_TRACK_KEY, String(safeIndex));
      } catch {
        // ignore
      }

      const resolved = await resolveTrackMedia(track);
      if (reqId !== activeRequestIdRef.current) return;

      // Priority 1: Local full-length MP3 in public/music/<id>.mp3
      if (resolved.source === "local" && resolved.audioUrl) {
        await playHtml5Audio(resolved.audioUrl, track.id, "local", reqId);
        return;
      }

      // Priority 2: Full-length YouTube audio (pinned OR dynamically resolved via YouTube Data API v3)
      const videoId = track.youtubeId ?? resolved.youtubeId;
      if (videoId) {
        await playViaYouTube(track, videoId, resolved, reqId);
        return;
      }

      // Priority 3: 30s preview fallback or Spotify link
      if (resolved.audioUrl) {
        await playHtml5Audio(resolved.audioUrl, track.id, "preview", reqId);
      } else {
        setSourceMap((prev) => ({ ...prev, [track.id]: "spotify-only" }));
        setStatus("spotify-only");
      }
    },
    [playHtml5Audio, playViaYouTube, resolveTrackMedia],
  );

  playIndexRef.current = playTrack;

  const togglePlayPause = useCallback(async () => {
    if (activeEngineRef.current === "youtube" && ytPlayerRef.current) {
      if (status === "playing") {
        ytPlayerRef.current.pauseVideo();
        setStatus("paused");
        return;
      }
      if (status === "paused") {
        ytPlayerRef.current.playVideo();
        setStatus("playing");
        return;
      }
    }

    const audio = audioRef.current;
    if (activeEngineRef.current === "html5" && audio) {
      if (status === "playing") {
        audio.pause();
        setStatus("paused");
        return;
      }
      if (status === "paused" && audio.src) {
        try {
          await audio.play();
          setStatus("playing");
          return;
        } catch {
          // Fall through to full playTrack reload
        }
      }
    }

    await playTrack(currentIndexRef.current);
  }, [playTrack, status]);

  const nextTrack = useCallback(() => {
    const list = tracksRef.current;
    if (!list.length) return;
    const nextIdx = (currentIndexRef.current + 1) % list.length;
    void playTrack(nextIdx);
  }, [playTrack]);

  const prevTrack = useCallback(() => {
    if (activeEngineRef.current === "youtube" && ytPlayerRef.current) {
      try {
        if (ytPlayerRef.current.getCurrentTime() > 3) {
          ytPlayerRef.current.seekTo(0, true);
          setCurrentTime(0);
          return;
        }
      } catch {
        // ignore
      }
    } else if (audioRef.current && audioRef.current.currentTime > 3) {
      audioRef.current.currentTime = 0;
      setCurrentTime(0);
      return;
    }

    const list = tracksRef.current;
    if (!list.length) return;
    const prevIdx =
      (currentIndexRef.current - 1 + list.length) % list.length;
    void playTrack(prevIdx);
  }, [playTrack]);

  const persistVolume = useCallback((nextValue: number) => {
    const clamped = Math.max(0, Math.min(100, Math.round(nextValue)));
    try {
      window.localStorage.setItem(STORAGE_VOLUME_KEY, String(clamped));
    } catch {
      // ignore
    }
  }, []);

  const setVolume = useCallback((nextValue: number) => {
    const clamped = Math.max(0, Math.min(100, Math.round(nextValue)));
    setVolumeState(clamped);
    volumeRef.current = clamped;
    if (clamped > 0) {
      lastNonZeroVolumeRef.current = clamped;
    }

    if (audioRef.current) {
      audioRef.current.volume = clamped / 100;
      audioRef.current.muted = clamped === 0;
    }
    if (ytPlayerRef.current) {
      try {
        if (clamped === 0) {
          ytPlayerRef.current.mute();
          ytPlayerRef.current.setVolume(0);
        } else {
          ytPlayerRef.current.unMute();
          ytPlayerRef.current.setVolume(clamped);
        }
      } catch {
        // ignore while player initializes
      }
    }
  }, []);

  const toggleMute = useCallback(() => {
    const nextVol =
      volumeRef.current > 0
        ? 0
        : lastNonZeroVolumeRef.current || DEFAULT_VOLUME;
    setVolume(nextVol);
    persistVolume(nextVol);
  }, [persistVolume, setVolume]);

  const seek = useCallback((ratio: number) => {
    const clamped = Math.max(0, Math.min(1, ratio));

    if (activeEngineRef.current === "youtube" && ytPlayerRef.current) {
      try {
        const d = ytPlayerRef.current.getDuration();
        if (Number.isFinite(d) && d > 0) {
          const nextSeconds = clamped * d;
          ytPlayerRef.current.seekTo(nextSeconds, true);
          setCurrentTime(nextSeconds);
        }
      } catch {
        // ignore
      }
      return;
    }

    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) {
      return;
    }
    const nextSeconds = clamped * audio.duration;
    audio.currentTime = nextSeconds;
    setCurrentTime(nextSeconds);
  }, []);

  // Cleanup both engines on full unmount
  useEffect(() => {
    return () => {
      activeRequestIdRef.current += 1;
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
        audioRef.current = null;
      }
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // ignore
        }
        ytPlayerRef.current = null;
      }
    };
  }, []);

  const currentTrack = tracks[currentIndex] ?? tracks[0];

  return {
    tracks,
    playlistName,
    playlistUrl,
    isSynced,
    currentIndex,
    currentTrack,
    status,
    isPlaying: status === "playing",
    isLoading: status === "loading",
    volume,
    currentTime,
    duration,
    currentArtwork:
      currentTrack.artworkUrl ?? artworkMap[currentTrack.id] ?? null,
    currentSource: sourceMap[currentTrack.id] ?? null,
    artworkMap,
    ytContainerRef,
    playTrack,
    togglePlayPause,
    nextTrack,
    prevTrack,
    setVolume,
    persistVolume,
    toggleMute,
    seek,
  };
}
