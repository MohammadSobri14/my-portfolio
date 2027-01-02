export interface MusicTrack {
  id: string;
  /** Optional Spotify track ID used for deduplication and pinned metadata matching */
  spotifyTrackId?: string;
  title: string;
  artist: string;
  album: string;
  /** Optional full-length local override placed at public/music/<id>.mp3 */
  localSrc: string;
  /** Primary official full-length YouTube video ID (optional for dynamically synced Spotify tracks) */
  youtubeId?: string;
  /** Optional backup YouTube video ID if the primary video restricts embedding */
  youtubeFallbackId?: string;
  /** Official album cover art URL when provided by Spotify playlist sync */
  artworkUrl?: string | null;
  /** Search terms used by /api/music/[id] to resolve full-length audio or preview fallback */
  itunesQuery: string;
  /** Expected artist substring used to rank search matches accurately */
  artistMatch: string;
  /** Direct Spotify track or search link */
  spotifyUrl: string;
  /** Visual vinyl disc & sleeve duotone palette (instant render, zero CLS) */
  palette: {
    from: string;
    to: string;
    accent: string;
  };
  /** Full-track duration label shown before metadata loads */
  durationHint: string;
}

const VINYL_PALETTES: readonly MusicTrack["palette"][] = [
  { from: "#d97706", to: "#78350f", accent: "#fbbf24" },
  { from: "#475569", to: "#0f172a", accent: "#38bdf8" },
  { from: "#0d9488", to: "#134e4a", accent: "#5eead4" },
  { from: "#7c3aed", to: "#312e81", accent: "#c4b5fd" },
  { from: "#2563eb", to: "#1e1b4b", accent: "#93c5fd" },
  { from: "#e11d48", to: "#4c0519", accent: "#fda4af" },
  { from: "#059669", to: "#064e3b", accent: "#6ee7b7" },
  { from: "#c026d3", to: "#4a044e", accent: "#f0abfc" },
];

export function generateTrackPalette(seed: string): MusicTrack["palette"] {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return VINYL_PALETTES[hash % VINYL_PALETTES.length];
}

export function slugifyTrackKey(title: string, artist: string): string {
  const raw = `${title}-${artist}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return raw || "spotify-track";
}

export const SPOTIFY_PLAYLIST_TRACKS: readonly MusicTrack[] = [
  {
    id: "sway-colorcode",
    spotifyTrackId: "0RGxQocQrEo7hMEaGNSlSg",
    title: "Sway",
    artist: "Colorcode",
    album: "Constant Change",
    localSrc: "/music/sway-colorcode.mp3",
    youtubeId: "3EszkD0Wwp8",
    youtubeFallbackId: "8c9fB6ceUaU",
    itunesQuery: "Sway Colorcode",
    artistMatch: "colorcode",
    spotifyUrl: "https://open.spotify.com/track/0RGxQocQrEo7hMEaGNSlSg",
    palette: {
      from: "#d97706",
      to: "#78350f",
      accent: "#fbbf24",
    },
    durationHint: "4:08",
  },
  {
    id: "about-you-the-1975",
    spotifyTrackId: "3hEfpBHxgieRLz4t3kLNEg",
    title: "About You",
    artist: "The 1975",
    album: "Being Funny in a Foreign Language",
    localSrc: "/music/about-you-the-1975.mp3",
    youtubeId: "tGv7CUutzqU",
    youtubeFallbackId: "fXW9P1VbH60",
    itunesQuery: "About You The 1975",
    artistMatch: "1975",
    spotifyUrl: "https://open.spotify.com/track/3hEfpBHxgieRLz4t3kLNEg",
    palette: {
      from: "#475569",
      to: "#0f172a",
      accent: "#38bdf8",
    },
    durationHint: "5:26",
  },
  {
    id: "love-wave-to-earth",
    spotifyTrackId: "5mtTAScDytxMMqZj14NmlN",
    title: "love.",
    artist: "wave to earth",
    album: "0.1 flaws and all.",
    localSrc: "/music/love-wave-to-earth.mp3",
    youtubeId: "Q49pnA4jsp8",
    itunesQuery: "love. wave to earth",
    artistMatch: "wave to earth",
    spotifyUrl: "https://open.spotify.com/track/5mtTAScDytxMMqZj14NmlN",
    palette: {
      from: "#0d9488",
      to: "#134e4a",
      accent: "#5eead4",
    },
    durationHint: "5:07",
  },
  {
    id: "magnolia-magnolia-celebration",
    spotifyTrackId: "3JkDuxcnIzBUngCk6peKZi",
    title: "Magnolia",
    artist: "Magnolia Celebration",
    album: "Fantasia",
    localSrc: "/music/magnolia-magnolia-celebration.mp3",
    youtubeId: "3UdVruU2qGc",
    itunesQuery: "Magnolia Magnolia Celebration",
    artistMatch: "magnolia",
    spotifyUrl: "https://open.spotify.com/track/3JkDuxcnIzBUngCk6peKZi",
    palette: {
      from: "#7c3aed",
      to: "#312e81",
      accent: "#c4b5fd",
    },
    durationHint: "4:05",
  },
  {
    id: "fly-me-to-the-moon-the-macarons-project",
    spotifyTrackId: "0Wpv0xS4g3oV8O1j78Vp25",
    title: "Fly Me to the Moon",
    artist: "The Macarons Project",
    album: "Fly Me to the Moon",
    localSrc: "/music/fly-me-to-the-moon-the-macarons-project.mp3",
    youtubeId: "Ev_-gOW-gMo",
    itunesQuery: "Fly Me to the Moon The Macarons Project",
    artistMatch: "macarons",
    spotifyUrl: "https://open.spotify.com/track/0Wpv0xS4g3oV8O1j78Vp25",
    palette: {
      from: "#2563eb",
      to: "#1e1b4b",
      accent: "#93c5fd",
    },
    durationHint: "2:46",
  },
  {
    id: "to-the-bone-pamungkas",
    spotifyTrackId: "3Ev9pCuUTWRR79JgQo9J27",
    title: "To The Bone",
    artist: "Pamungkas",
    album: "Flying Solo",
    localSrc: "/music/to-the-bone-pamungkas.mp3",
    youtubeId: "oIYWenB637c",
    itunesQuery: "To The Bone Pamungkas",
    artistMatch: "pamungkas",
    spotifyUrl: "https://open.spotify.com/track/3Ev9pCuUTWRR79JgQo9J27",
    palette: {
      from: "#e11d48",
      to: "#4c0519",
      accent: "#fda4af",
    },
    durationHint: "5:44",
  },
];

export function getMusicTrackById(id: string): MusicTrack | undefined {
  return SPOTIFY_PLAYLIST_TRACKS.find(
    (track) => track.id === id || track.spotifyTrackId === id,
  );
}

export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const whole = Math.floor(seconds);
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}
