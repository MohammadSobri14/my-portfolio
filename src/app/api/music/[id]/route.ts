import { access } from "node:fs/promises";
import path from "node:path";
import type { NextRequest } from "next/server";
import { getMusicTrackById, slugifyTrackKey } from "@/data/music";

export interface ResolvedTrackMedia {
  id: string;
  source: "local" | "youtube" | "preview" | "spotify-only";
  audioUrl: string | null;
  youtubeId: string | null;
  artworkUrl: string | null;
  spotifyUrl: string;
}

interface ItunesTrackResult {
  trackName?: string;
  artistName?: string;
  previewUrl?: string;
  artworkUrl100?: string;
}

interface ItunesSearchResponse {
  results?: ItunesTrackResult[];
}

interface YouTubeSearchItem {
  id?: { videoId?: string };
  snippet?: { title?: string; channelTitle?: string };
}

interface YouTubeSearchResponse {
  items?: YouTubeSearchItem[];
}

const CACHE_TTL_MS = 1000 * 60 * 60 * 24; // 24 hours
const mediaCache = new Map<
  string,
  { expiresAt: number; payload: ResolvedTrackMedia }
>();

const RESPONSE_HEADERS = {
  "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
};

async function hasLocalAudioFile(localSrc: string): Promise<boolean> {
  const safeRelative = localSrc.replace(/^\/+/, "");
  if (safeRelative.includes("..")) return false;
  const fullPath = path.join(process.cwd(), "public", safeRelative);
  try {
    await access(fullPath);
    return true;
  } catch {
    return false;
  }
}

function pickBestItunesMatch(
  results: ItunesTrackResult[],
  title: string,
  artistMatch: string,
): ItunesTrackResult | null {
  const normalizedTitle = title.toLowerCase().replace(/[^a-z0-9]/g, "");
  const normalizedArtist = artistMatch.toLowerCase();

  const scored = results
    .filter((item) => Boolean(item.previewUrl))
    .map((item) => {
      const itemArtist = (item.artistName ?? "").toLowerCase();
      const itemTitle = (item.trackName ?? "")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");
      let score = 0;
      if (normalizedArtist && itemArtist.includes(normalizedArtist)) score += 6;
      if (itemTitle === normalizedTitle) score += 5;
      else if (
        normalizedTitle &&
        (itemTitle.includes(normalizedTitle) ||
          normalizedTitle.includes(itemTitle))
      ) {
        score += 3;
      }
      return { item, score };
    })
    .sort((a, b) => b.score - a.score);

  if (!scored.length || scored[0].score < 3) return null;
  return scored[0].item;
}

async function resolveFromItunes(
  query: string,
  title: string,
  artistMatch: string,
): Promise<{ audioUrl: string; artworkUrl: string | null } | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4500);

  try {
    const endpoint = `https://itunes.apple.com/search?term=${encodeURIComponent(
      query,
    )}&entity=song&limit=6&country=ID`;
    const res = await fetch(endpoint, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
      next: { revalidate: 86400 },
    });

    if (!res.ok) return null;
    const data = (await res.json()) as ItunesSearchResponse;
    const best = pickBestItunesMatch(data.results ?? [], title, artistMatch);

    if (!best?.previewUrl) return null;
    const artworkUrl = best.artworkUrl100
      ? best.artworkUrl100.replace(/100x100bb/i, "300x300bb")
      : null;

    return { audioUrl: best.previewUrl, artworkUrl };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Uses official YouTube Data API v3 (when YOUTUBE_API_KEY is configured) to resolve
 * an embeddable full-length music video ID for newly synced Spotify tracks.
 */
async function resolveYouTubeVideoId(
  title: string,
  artist: string,
): Promise<string | null> {
  const apiKey = process.env.YOUTUBE_API_KEY?.trim();
  if (!apiKey) return null;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4500);

  try {
    const q = `${artist} ${title} official audio`;
    const params = new URLSearchParams({
      part: "snippet",
      type: "video",
      videoEmbeddable: "true",
      videoCategoryId: "10",
      maxResults: "5",
      q,
      key: apiKey,
    });
    const res = await fetch(
      `https://www.googleapis.com/youtube/v3/search?${params.toString()}`,
      {
        signal: controller.signal,
        headers: { Accept: "application/json" },
        next: { revalidate: 86400 },
      },
    );

    if (!res.ok) return null;
    const data = (await res.json()) as YouTubeSearchResponse;
    const items = data.items ?? [];
    if (!items.length) return null;

    const normTitle = title.toLowerCase();
    const normArtist = artist.toLowerCase().split(",")[0]?.trim() ?? "";

    const ranked = items
      .filter((item) => Boolean(item.id?.videoId))
      .map((item) => {
        const ytTitle = (item.snippet?.title ?? "").toLowerCase();
        const ytChannel = (item.snippet?.channelTitle ?? "").toLowerCase();
        let score = 0;
        if (normArtist && (ytTitle.includes(normArtist) || ytChannel.includes(normArtist))) {
          score += 5;
        }
        if (ytTitle.includes(normTitle)) score += 4;
        if (ytTitle.includes("official") || ytChannel.includes("topic")) score += 2;
        if (ytTitle.includes("live") || ytTitle.includes("cover")) score -= 2;
        return { videoId: item.id!.videoId!, score };
      })
      .sort((a, b) => b.score - a.score);

    return ranked[0]?.videoId ?? null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const knownTrack = getMusicTrackById(id);

  const queryTitle = request.nextUrl.searchParams.get("title")?.trim() ?? "";
  const queryArtist = request.nextUrl.searchParams.get("artist")?.trim() ?? "";

  if (!knownTrack && (!queryTitle || !queryArtist)) {
    return Response.json({ error: "Track not found" }, { status: 404 });
  }

  const title = knownTrack?.title ?? queryTitle;
  const artist = knownTrack?.artist ?? queryArtist;
  const primaryArtist = artist.split(",")[0]?.trim() || artist;
  const slug = knownTrack?.id ?? slugifyTrackKey(title, primaryArtist);
  const localCandidates = Array.from(
    new Set([
      knownTrack?.localSrc ?? `/music/${slug}.mp3`,
      `/music/${id}.mp3`,
    ]),
  );
  const spotifyUrl =
    knownTrack?.spotifyUrl ??
    `https://open.spotify.com/search/${encodeURIComponent(
      `${primaryArtist} ${title}`,
    )}`;

  // Priority 1: Local full-length MP3 override in public/music/<id>.mp3
  for (const candidate of localCandidates) {
    if (await hasLocalAudioFile(candidate)) {
      const payload: ResolvedTrackMedia = {
        id,
        source: "local",
        audioUrl: candidate,
        youtubeId: knownTrack?.youtubeId ?? null,
        artworkUrl: null,
        spotifyUrl,
      };
      return Response.json(payload, { headers: RESPONSE_HEADERS });
    }
  }

  // Priority 2: In-memory cached resolution
  const cached = mediaCache.get(id);
  if (cached && cached.expiresAt > Date.now()) {
    return Response.json(cached.payload, { headers: RESPONSE_HEADERS });
  }

  // Priority 3: Pinned YouTube ID or official YouTube Data API v3 auto-match for new Spotify tracks
  const resolvedYouTubeId =
    knownTrack?.youtubeId ?? (await resolveYouTubeVideoId(title, primaryArtist));

  // Resolve artwork / 30s fallback preview from iTunes
  const preview = await resolveFromItunes(
    knownTrack?.itunesQuery ?? `${title} ${primaryArtist}`,
    title,
    knownTrack?.artistMatch ?? primaryArtist.toLowerCase(),
  );

  const payload: ResolvedTrackMedia = resolvedYouTubeId
    ? {
        id,
        source: "youtube",
        audioUrl: preview?.audioUrl ?? null,
        youtubeId: resolvedYouTubeId,
        artworkUrl: preview?.artworkUrl ?? null,
        spotifyUrl,
      }
    : preview
      ? {
          id,
          source: "preview",
          audioUrl: preview.audioUrl,
          youtubeId: null,
          artworkUrl: preview.artworkUrl,
          spotifyUrl,
        }
      : {
          id,
          source: "spotify-only",
          audioUrl: null,
          youtubeId: null,
          artworkUrl: null,
          spotifyUrl,
        };

  if (payload.source === "youtube" || payload.source === "preview") {
    mediaCache.set(id, {
      expiresAt: Date.now() + CACHE_TTL_MS,
      payload,
    });
  }

  return Response.json(payload, { headers: RESPONSE_HEADERS });
}
