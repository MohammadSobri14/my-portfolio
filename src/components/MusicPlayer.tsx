"use client";

import {
  memo,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { VolumeHighIcon, VolumeLowIcon } from "@hugeicons/core-free-icons";
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Disc3,
  VolumeX,
} from "lucide-react";
import ElasticSlider from "@/components/ElasticSlider";
import {
  SPOTIFY_PLAYLIST_TRACKS,
  formatAudioTime,
  type MusicTrack,
} from "@/data/music";
import { useMusicPlayer } from "@/hooks/useMusicPlayer";
import { EASE_OUT_EXPO } from "@/lib/animations";

const SpotifyIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2Zm4.586 14.424a.623.623 0 0 1-.857.207c-2.348-1.435-5.304-1.76-8.785-.964a.623.623 0 0 1-.277-1.215c3.809-.87 7.076-.496 9.712 1.115a.624.624 0 0 1 .207.857Zm1.224-2.722a.78.78 0 0 1-1.072.257c-2.687-1.652-6.785-2.131-9.965-1.166a.78.78 0 0 1-.452-1.493c3.632-1.102 8.147-.568 11.233 1.33a.78.78 0 0 1 .256 1.072Zm.105-2.835c-3.223-1.914-8.54-2.09-11.618-1.156a.935.935 0 1 1-.542-1.79c3.532-1.072 9.404-.865 13.115 1.338a.936.936 0 0 1-.955 1.608Z" />
  </svg>
);

interface VinylDiscProps {
  track: MusicTrack;
  artworkUrl: string | null;
  isPlaying: boolean;
  size: "sm" | "md";
}

const VinylDisc = memo(function VinylDisc({
  track,
  artworkUrl,
  isPlaying,
  size,
}: VinylDiscProps) {
  const dimensions = size === "sm" ? "h-8 w-8" : "h-12 w-12";
  const spindle = size === "sm" ? "h-2 w-2" : "h-3 w-3";

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full ring-1 ring-black/15 dark:ring-white/15 ${dimensions} animate-[spin_9s_linear_infinite] motion-reduce:animate-none`}
      style={{
        animationPlayState: isPlaying ? "running" : "paused",
        backgroundImage: `radial-gradient(circle at 30% 25%, ${track.palette.accent} 0%, ${track.palette.from} 45%, ${track.palette.to} 100%)`,
      }}
      aria-hidden="true"
    >
      {artworkUrl ? (
        // Native img with lazy decode for on-demand 300px external artwork (never fetched on initial page load)
        <img
          src={artworkUrl}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      ) : (
        <span className="absolute inset-[22%] rounded-full border border-white/20" />
      )}
      <span
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-background/90 shadow-inner ${spindle}`}
      />
    </div>
  );
});

const EqualizerBars = memo(function EqualizerBars({
  active,
}: {
  active: boolean;
}) {
  return (
    <span
      className="inline-flex h-3 items-end gap-[2px]"
      aria-hidden="true"
    >
      <span
        className={`w-[2px] rounded-full bg-primary ${
          active ? "music-eq-bar-1 h-full" : "h-1 opacity-40"
        }`}
      />
      <span
        className={`w-[2px] rounded-full bg-primary ${
          active ? "music-eq-bar-2 h-full" : "h-2 opacity-40"
        }`}
      />
      <span
        className={`w-[2px] rounded-full bg-primary ${
          active ? "music-eq-bar-3 h-full" : "h-1.5 opacity-40"
        }`}
      />
    </span>
  );
});

export default function MusicPlayer() {
  const prefersReduced = useReducedMotion();
  const [isExpanded, setIsExpanded] = useState(false);
  const dockRef = useRef<HTMLElement | null>(null);

  // Close expanded playlist card on outside click or Escape key (only attached while expanded)
  useEffect(() => {
    if (!isExpanded) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (dockRef.current && target && !dockRef.current.contains(target)) {
        setIsExpanded(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsExpanded(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isExpanded]);

  const {
    tracks,
    playlistName,
    playlistUrl,
    isSynced,
    currentIndex,
    currentTrack,
    status,
    isPlaying,
    isLoading,
    volume,
    currentTime,
    duration,
    currentArtwork,
    currentSource,
    ytContainerRef,
    playTrack,
    togglePlayPause,
    nextTrack,
    prevTrack,
    setVolume,
    persistVolume,
    toggleMute,
    seek,
  } = useMusicPlayer({
    tracks: SPOTIFY_PLAYLIST_TRACKS,
    emitProgress: isExpanded,
  });

  const progressPct =
    duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  const handleProgressClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (duration <= 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = (event.clientX - rect.left) / Math.max(1, rect.width);
    seek(ratio);
  };

  const handleProgressKeyDown = (
    event: ReactKeyboardEvent<HTMLDivElement>,
  ) => {
    if (duration <= 0) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      seek(Math.min(1, (currentTime + 5) / duration));
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      seek(Math.max(0, (currentTime - 5) / duration));
    }
  };

  // Occupies the primary bottom-left anchor symmetrically opposite HireMeButton (bottom-6 right-6)
  const dockPositionClass = "fixed bottom-6 left-4 z-50 sm:bottom-6 sm:left-6";

  return (
    <aside
      ref={dockRef}
      aria-label="Spotify playlist music player"
      className={dockPositionClass}
    >
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            id="music-player-panel"
            role="region"
            aria-label="Playlist and volume controls"
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.96 }
            }
            animate={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: 10, scale: 0.96 }
            }
            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            className="mb-3 w-[calc(100vw-2rem)] max-w-[336px] origin-bottom-left rounded-3xl border border-border/90 bg-card/95 p-4 text-card-foreground shadow-card backdrop-blur-xl sm:w-[336px]"
          >
            {/* Active Track Header */}
            <div className="flex items-start gap-3">
              <VinylDisc
                track={currentTrack}
                artworkUrl={currentArtwork}
                isPlaying={isPlaying}
                size="md"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="truncate text-sm font-semibold tracking-tight text-foreground">
                    {currentTrack.title}
                  </h2>
                  <div className="flex shrink-0 items-center gap-1">
                    <a
                      href={currentTrack.spotifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${currentTrack.title} on Spotify`}
                      className="inline-flex items-center gap-1 rounded-full border border-border/80 bg-secondary/70 px-2 py-0.5 text-[11px] font-medium text-foreground transition-colors hover:border-emerald-500/40 hover:text-emerald-600 dark:hover:text-emerald-400"
                    >
                      <SpotifyIcon className="h-3 w-3 text-[#1DB954]" />
                      <span>Spotify</span>
                      <ExternalLink className="h-2.5 w-2.5 opacity-60" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setIsExpanded(false)}
                      aria-label="Minimize music player"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <p className="truncate text-xs text-muted-foreground">
                  {currentTrack.artist}
                </p>

                {/* Progress Bar & Tabular Timestamps */}
                <div className="mt-2.5 flex items-center gap-2">
                  <span className="font-mono text-[10px] tabular-nums text-muted-foreground">
                    {formatAudioTime(currentTime)}
                  </span>
                  <div
                    role="slider"
                    tabIndex={duration > 0 ? 0 : -1}
                    aria-label="Track progress"
                    aria-valuemin={0}
                    aria-valuemax={Math.round(duration || 30)}
                    aria-valuenow={Math.round(currentTime)}
                    onClick={handleProgressClick}
                    onKeyDown={handleProgressKeyDown}
                    className={`relative h-1.5 flex-1 overflow-hidden rounded-full bg-secondary ${
                      duration > 0 ? "cursor-pointer" : "cursor-default"
                    }`}
                  >
                    <div
                      className="h-full rounded-full bg-primary transition-[width] duration-200 ease-out"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                  <span className="font-mono text-[10px] tabular-nums text-muted-foreground">
                    {duration > 0
                      ? formatAudioTime(duration)
                      : currentTrack.durationHint}
                  </span>
                </div>
              </div>
            </div>

            {/* Honest Status Notice when preview is unavailable offline */}
            {status === "spotify-only" && (
              <div className="mt-3 flex items-center justify-between gap-2 rounded-2xl border border-border/80 bg-secondary/60 px-3 py-2 text-[11px] text-muted-foreground">
                <span>Preview unavailable offline.</span>
                <a
                  href={currentTrack.spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 font-medium text-primary hover:underline"
                >
                  Open Spotify
                </a>
              </div>
            )}

            {/* Transport Controls */}
            <div className="mt-3.5 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/70 px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                <Disc3 className="h-3 w-3 text-primary" aria-hidden="true" />
                {currentSource === "local" || currentSource === "youtube"
                  ? "Full track"
                  : currentSource === "preview"
                    ? "30s preview"
                    : `${currentIndex + 1} / ${tracks.length}`}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={prevTrack}
                  aria-label="Previous track"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <SkipBack className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => void togglePlayPause()}
                  aria-label={isPlaying ? "Pause music" : "Play music"}
                  disabled={isLoading}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm transition-transform hover:opacity-95 active:scale-95 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Play
                      className="h-4 w-4 translate-x-[1px]"
                      aria-hidden="true"
                    />
                  )}
                </button>
                <button
                  type="button"
                  onClick={nextTrack}
                  aria-label="Next track"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <SkipForward className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Modern Frosted Volume Capsule + React Bits <ElasticSlider /> */}
            <div className="mt-3 overflow-visible rounded-2xl border border-border/75 bg-gradient-to-b from-secondary/65 to-secondary/35 px-3.5 py-2.5 shadow-inner dark:from-secondary/55 dark:to-background/40">
              <div className="mb-1 flex items-center justify-between">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={volume === 0 ? "Unmute music" : "Mute music"}
                  className="inline-flex items-center gap-1.5 rounded-full text-[11px] font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {volume === 0 ? (
                    <VolumeX
                      className="h-3.5 w-3.5 text-destructive"
                      aria-hidden="true"
                    />
                  ) : (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                  )}
                  <span>{volume === 0 ? "Muted" : "Volume"}</span>
                </button>
                <span className="rounded-full bg-background/75 px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-foreground ring-1 ring-border/70">
                  {volume}%
                </span>
              </div>

              <ElasticSlider
                value={volume}
                startingValue={0}
                maxValue={100}
                onChange={setVolume}
                onChangeEnd={persistVolume}
                leftIcon={
                  <HugeiconsIcon
                    icon={VolumeLowIcon}
                    size={17}
                    strokeWidth={1.8}
                  />
                }
                rightIcon={
                  <HugeiconsIcon
                    icon={VolumeHighIcon}
                    size={17}
                    strokeWidth={1.8}
                  />
                }
                valuePosition="bubble"
                formatValue={(v) => `${Math.round(v)}%`}
                thumb={true}
                thumbColor="#ffffff"
                thickness={7}
                activeThickness={11}
                maxStretch={22}
                bounce={0.42}
                restOpacity={0.92}
                wheel={true}
                trackColor="color-mix(in srgb, hsl(var(--foreground)) 14%, transparent)"
                rangeColor="hsl(var(--primary))"
                iconColor="hsl(var(--muted-foreground))"
                ariaLabel="Music volume"
                className="w-full"
              />
            </div>

            {/* Synced Playlist Label Row */}
            <div className="mt-3 flex items-center justify-between px-1">
              <div className="flex min-w-0 items-center gap-1.5">
                {isSynced && (
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
                    aria-hidden="true"
                  />
                )}
                <span className="truncate text-[11px] font-medium text-muted-foreground">
                  {playlistName} · {tracks.length} tracks
                </span>
              </div>
              {isSynced && playlistUrl && (
                <a
                  href={playlistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 text-[11px] font-medium text-primary hover:underline"
                >
                  Open playlist
                </a>
              )}
            </div>

            {/* Curated / Live-Synced Playlist */}
            <ul
              aria-label="Spotify playlist tracks"
              className="mt-1.5 max-h-44 space-y-1 overflow-y-auto pr-0.5"
            >
              {tracks.map((track, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <li key={track.id}>
                    <button
                      type="button"
                      aria-current={isActive ? "true" : undefined}
                      onClick={() => {
                        if (isActive) {
                          void togglePlayPause();
                        } else {
                          void playTrack(idx);
                        }
                      }}
                      className={`flex w-full items-center gap-2.5 rounded-2xl px-2.5 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        isActive
                          ? "bg-primary/12 text-foreground"
                          : "text-muted-foreground hover:bg-secondary/75 hover:text-foreground"
                      }`}
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center font-mono text-[11px] tabular-nums">
                        {isActive && isPlaying ? (
                          <EqualizerBars active={true} />
                        ) : (
                          idx + 1
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`truncate text-xs font-medium ${
                            isActive ? "text-primary" : "text-foreground"
                          }`}
                        >
                          {track.title}
                        </p>
                        <p className="truncate text-[11px] text-muted-foreground">
                          {track.artist}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] tabular-nums text-muted-foreground/80">
                        {isActive && isLoading
                          ? "..."
                          : isActive && isPlaying
                            ? "Playing"
                            : track.durationHint}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Collapsed Floating Mini-Pill */}
      <div className="flex items-center gap-2 rounded-full border border-border/85 bg-card/90 p-1.5 pr-2 text-card-foreground shadow-card backdrop-blur-md transition-colors hover:border-primary/40">
        <button
          type="button"
          onClick={() => void togglePlayPause()}
          aria-label={
            isPlaying
              ? `Pause ${currentTrack.title}`
              : `Play ${currentTrack.title}`
          }
          className="group relative flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <VinylDisc
            track={currentTrack}
            artworkUrl={currentArtwork}
            isPlaying={isPlaying}
            size="sm"
          />
          <span className="absolute inset-0 flex items-center justify-center rounded-full bg-black/35 text-white opacity-0 transition-opacity group-hover:opacity-100">
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play
                className="h-3.5 w-3.5 translate-x-[0.5px]"
                aria-hidden="true"
              />
            )}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          aria-controls="music-player-panel"
          aria-label={
            isExpanded
              ? "Collapse music playlist"
              : "Expand music playlist and volume"
          }
          className="flex min-w-0 max-w-[140px] items-center gap-2 rounded-full px-1 py-0.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:max-w-[176px]"
        >
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold leading-tight text-foreground">
              {currentTrack.title}
            </p>
            <p className="truncate text-[11px] leading-tight text-muted-foreground">
              {currentTrack.artist}
            </p>
          </div>
          {isPlaying && <EqualizerBars active={true} />}
          {isExpanded ? (
            <ChevronDown
              className="h-3.5 w-3.5 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
          ) : (
            <ChevronUp
              className="h-3.5 w-3.5 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
          )}
        </button>
      </div>
      {/* Hidden 1x1 YouTube audio host — stays completely empty (0 KB) until Play is clicked */}
      <div
        ref={ytContainerRef}
        aria-hidden="true"
        className="pointer-events-none fixed -left-[9999px] top-0 h-px w-px overflow-hidden opacity-0"
      />
    </aside>
  );
}
