import {
  SPOTIFY_PLAYLIST_TRACKS,
  formatAudioTime,
  generateTrackPalette,
  slugifyTrackKey,
  type MusicTrack,
} from "@/data/music";

export interface SyncedPlaylistPayload {
  synced: boolean;
  playlistName: string;
  playlistUrl: string | null;
  tracks: MusicTrack[];
}

interface SpotifyImage {
  url: string;
  width?: number | null;
  height?: number | null;
}

interface SpotifyTrackObject {
  id?: string | null;
  name?: string;
  duration_ms?: number;
  is_local?: boolean;
  external_urls?: { spotify?: string };
  artists?: Array<{ name?: string }>;
  album?: {
    name?: string;
    images?: SpotifyImage[];
  };
}

interface SpotifyPlaylistItemEntry {
  track?: SpotifyTrackObject | null;
  item?: SpotifyTrackObject | null;
}

export interface SpotifyPlaylistApiResponse {
  id?: string;
  name?: string;
  external_urls?: { spotify?: string };
  tracks?: {
    items?: SpotifyPlaylistItemEntry[];
  };
  items?: SpotifyPlaylistItemEntry[];
}

const SPOTIFY_TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token";
const SPOTIFY_API_BASE = "https://api.spotify.com/v1";

let cachedAccessToken: { token: string; expiresAt: number } | null = null;

/**
 * Extracts a clean 22-char Spotify Playlist ID from a raw ID, Spotify URI, or full URL.
 */
export function parseSpotifyPlaylistId(raw?: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const urlMatch = /open\.spotify\.com\/playlist\/([A-Za-z0-9]+)/i.exec(trimmed);
  if (urlMatch?.[1]) return urlMatch[1];

  const uriMatch = /spotify:playlist:([A-Za-z0-9]+)/i.exec(trimmed);
  if (uriMatch?.[1]) return uriMatch[1];

  if (/^[A-Za-z0-9]{10,40}$/.test(trimmed)) return trimmed;
  return null;
}

function normalizeMatchText(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function findPinnedTrack(
  spotifyId: string | null | undefined,
  title: string,
  artist: string,
): MusicTrack | undefined {
  if (spotifyId) {
    const byId = SPOTIFY_PLAYLIST_TRACKS.find(
      (t) => t.spotifyTrackId === spotifyId,
    );
    if (byId) return byId;
  }

  const normTitle = normalizeMatchText(title);
  const normArtist = normalizeMatchText(artist);
  return SPOTIFY_PLAYLIST_TRACKS.find((t) => {
    const pinnedTitle = normalizeMatchText(t.title);
    const pinnedArtist = normalizeMatchText(t.artistMatch);
    return (
      (pinnedTitle === normTitle || normTitle.includes(pinnedTitle)) &&
      normArtist.includes(pinnedArtist)
    );
  });
}

function pickOptimalArtwork(images?: SpotifyImage[]): string | null {
  if (!images || images.length === 0) return null;
  // Prefer medium ~300px image for crisp square art without multi-MB 640px overhead
  const medium = images.find(
    (img) => typeof img.width === "number" && img.width >= 200 && img.width <= 360,
  );
  return medium?.url ?? images[images.length - 1]?.url ?? images[0]?.url ?? null;
}

/**
 * Pure mapper converting Spotify Web API playlist JSON into portfolio MusicTrack entries.
 */
export function mapSpotifyPlaylistResponse(
  data: SpotifyPlaylistApiResponse,
): SyncedPlaylistPayload {
  const rawEntries = data.tracks?.items ?? data.items ?? [];
  const mapped: MusicTrack[] = [];
  const seenIds = new Set<string>();

  for (const entry of rawEntries) {
    const track = entry.track ?? entry.item;
    if (!track || track.is_local || !track.name) continue;

    const artistNames = (track.artists ?? [])
      .map((a) => a.name?.trim())
      .filter((n): n is string => Boolean(n));
    const artist = artistNames.join(", ") || "Unknown Artist";
    const primaryArtist = artistNames[0] ?? artist;
    const pinned = findPinnedTrack(track.id, track.name, artist);

    const slug = pinned?.id ?? slugifyTrackKey(track.name, primaryArtist);
    const id = track.id ?? slug;
    if (seenIds.has(id)) continue;
    seenIds.add(id);

    const durationSec =
      typeof track.duration_ms === "number" && track.duration_ms > 0
        ? track.duration_ms / 1000
        : 0;

    mapped.push({
      id,
      spotifyTrackId: track.id ?? pinned?.spotifyTrackId,
      title: track.name,
      artist,
      album: track.album?.name ?? pinned?.album ?? "",
      localSrc: pinned?.localSrc ?? `/music/${slug}.mp3`,
      youtubeId: pinned?.youtubeId,
      youtubeFallbackId: pinned?.youtubeFallbackId,
      artworkUrl: pickOptimalArtwork(track.album?.images),
      itunesQuery: `${track.name} ${primaryArtist}`,
      artistMatch: primaryArtist.toLowerCase(),
      spotifyUrl:
        track.external_urls?.spotify ??
        pinned?.spotifyUrl ??
        `https://open.spotify.com/search/${encodeURIComponent(
          `${primaryArtist} ${track.name}`,
        )}`,
      palette: pinned?.palette ?? generateTrackPalette(id),
      durationHint:
        durationSec > 0
          ? formatAudioTime(durationSec)
          : pinned?.durationHint ?? "3:30",
    });
  }

  return {
    synced: mapped.length > 0,
    playlistName: data.name?.trim() || "Spotify Playlist",
    playlistUrl: data.external_urls?.spotify ?? null,
    tracks: mapped.length > 0 ? mapped : [...SPOTIFY_PLAYLIST_TRACKS],
  };
}

export function isSpotifySyncConfigured(): boolean {
  return Boolean(
    process.env.SPOTIFY_CLIENT_ID &&
      process.env.SPOTIFY_CLIENT_SECRET &&
      process.env.SPOTIFY_REFRESH_TOKEN &&
      parseSpotifyPlaylistId(process.env.SPOTIFY_PLAYLIST_ID),
  );
}

export async function getSpotifyAccessToken(
  overrideRefreshToken?: string,
): Promise<string | null> {
  const clientId = process.env.SPOTIFY_CLIENT_ID?.trim();
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET?.trim();
  const refreshToken =
    overrideRefreshToken?.trim() ?? process.env.SPOTIFY_REFRESH_TOKEN?.trim();

  if (!clientId || !clientSecret || !refreshToken) return null;

  if (
    !overrideRefreshToken &&
    cachedAccessToken &&
    cachedAccessToken.expiresAt > Date.now()
  ) {
    return cachedAccessToken.token;
  }

  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const body = new URLSearchParams({
    grant_type: "refresh_token",
    refresh_token: refreshToken,
  });

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const res = await fetch(SPOTIFY_TOKEN_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Basic ${basic}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: body.toString(),
      cache: "no-store",
      signal: controller.signal,
    });

    if (!res.ok) return null;
    const json = (await res.json()) as {
      access_token?: string;
      expires_in?: number;
    };
    if (!json.access_token) return null;

    if (!overrideRefreshToken) {
      const ttlMs = Math.max(60, (json.expires_in ?? 3600) - 90) * 1000;
      cachedAccessToken = {
        token: json.access_token,
        expiresAt: Date.now() + ttlMs,
      };
    }

    return json.access_token;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function fetchSyncedSpotifyPlaylist(
  overrideAccessToken?: string,
): Promise<SyncedPlaylistPayload> {
  const fallback: SyncedPlaylistPayload = {
    synced: false,
    playlistName: "Spotify Picks",
    playlistUrl: null,
    tracks: [...SPOTIFY_PLAYLIST_TRACKS],
  };

  const playlistId = parseSpotifyPlaylistId(process.env.SPOTIFY_PLAYLIST_ID);
  if (!playlistId) return fallback;

  const accessToken = overrideAccessToken ?? (await getSpotifyAccessToken());
  if (!accessToken) return fallback;

  const fields =
    "id,name,external_urls(spotify),tracks.items(track(id,name,duration_ms,is_local,external_urls(spotify),artists(name),album(name,images)))";
  const url = `${SPOTIFY_API_BASE}/playlists/${encodeURIComponent(
    playlistId,
  )}?fields=${encodeURIComponent(fields)}`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5500);

  try {
    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
      next: { revalidate: 60 },
      signal: controller.signal,
    });

    if (!res.ok) return fallback;
    const data = (await res.json()) as SpotifyPlaylistApiResponse;
    return mapSpotifyPlaylistResponse(data);
  } catch {
    return fallback;
  } finally {
    clearTimeout(timeout);
  }
}
