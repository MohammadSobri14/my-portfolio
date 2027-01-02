import { describe, expect, it } from "vitest";
import {
  fetchSyncedSpotifyPlaylist,
  mapSpotifyEmbedEntity,
  mapSpotifyPlaylistResponse,
  parseSpotifyPlaylistId,
} from "@/lib/spotify";
import { SPOTIFY_PLAYLIST_TRACKS } from "@/data/music";

describe("Spotify Playlist Live Sync helpers", () => {
  it("parses raw IDs, Spotify URIs, and full open.spotify.com playlist URLs", () => {
    expect(parseSpotifyPlaylistId("37i9dQZF1DXcBWIGoYBM5M")).toBe(
      "37i9dQZF1DXcBWIGoYBM5M",
    );
    expect(
      parseSpotifyPlaylistId(
        "https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M?si=abc123",
      ),
    ).toBe("37i9dQZF1DXcBWIGoYBM5M");
    expect(
      parseSpotifyPlaylistId("spotify:playlist:37i9dQZF1DXcBWIGoYBM5M"),
    ).toBe("37i9dQZF1DXcBWIGoYBM5M");
    expect(parseSpotifyPlaylistId("")).toBeNull();
    expect(parseSpotifyPlaylistId("not a playlist")).toBeNull();
  });

  it("maps live Spotify tracks, inherits pinned YouTube IDs, and generates palettes for newly added songs", () => {
    const result = mapSpotifyPlaylistResponse({
      id: "playlist-1",
      name: "Sobri Coding Vibes",
      external_urls: { spotify: "https://open.spotify.com/playlist/playlist-1" },
      tracks: {
        items: [
          {
            track: {
              id: "3hEfpBHxgieRLz4t3kLNEg",
              name: "About You",
              duration_ms: 326000,
              external_urls: {
                spotify:
                  "https://open.spotify.com/track/3hEfpBHxgieRLz4t3kLNEg",
              },
              artists: [{ name: "The 1975" }],
              album: {
                name: "Being Funny in a Foreign Language",
                images: [
                  { url: "https://i.scdn.co/image/640", width: 640 },
                  { url: "https://i.scdn.co/image/300", width: 300 },
                  { url: "https://i.scdn.co/image/64", width: 64 },
                ],
              },
            },
          },
          {
            track: {
              id: "newTrack999",
              name: "Bertaut",
              duration_ms: 316000,
              external_urls: {
                spotify: "https://open.spotify.com/track/newTrack999",
              },
              artists: [{ name: "Nadin Amizah" }],
              album: {
                name: "Selamat Ulang Tahun",
                images: [{ url: "https://i.scdn.co/image/bertaut", width: 300 }],
              },
            },
          },
          {
            track: {
              id: "local-skip",
              name: "Local File",
              is_local: true,
            },
          },
        ],
      },
    });

    expect(result.synced).toBe(true);
    expect(result.playlistName).toBe("Sobri Coding Vibes");
    expect(result.playlistUrl).toBe(
      "https://open.spotify.com/playlist/playlist-1",
    );
    expect(result.tracks).toHaveLength(2);

    // Known song inherits pinned full-length YouTube ID and prefers 300px artwork
    expect(result.tracks[0].youtubeId).toBe("tGv7CUutzqU");
    expect(result.tracks[0].artworkUrl).toBe("https://i.scdn.co/image/300");
    expect(result.tracks[0].durationHint).toBe("5:26");

    // Newly added Spotify song gets exact duration, Spotify link, and deterministic palette
    expect(result.tracks[1].title).toBe("Bertaut");
    expect(result.tracks[1].artist).toBe("Nadin Amizah");
    expect(result.tracks[1].durationHint).toBe("5:16");
    expect(result.tracks[1].youtubeId).toBeUndefined();
    expect(result.tracks[1].palette.from).toMatch(/^#/);
  });

  it("maps public Spotify embed __NEXT_DATA__ tracks cleanly (including NBSP artist separators)", () => {
    const result = mapSpotifyEmbedEntity(
      {
        name: "Fav",
        trackList: [
          {
            uri: "spotify:track:0RGxQocQrEo7hMEaGNSlSg",
            title: "Sway",
            subtitle: "COLORCODE,\u00a0Sekar Agny",
            duration: 248000,
          },
          {
            uri: "spotify:track:3hEfpBHxgieRLz4t3kLNEg",
            title: "About You",
            subtitle: "The 1975",
            duration: 326490,
          },
        ],
      },
      "4wN3oN7KkKrMNAyg1EMfgg",
    );

    expect(result.synced).toBe(true);
    expect(result.playlistName).toBe("Fav");
    expect(result.playlistUrl).toBe(
      "https://open.spotify.com/playlist/4wN3oN7KkKrMNAyg1EMfgg",
    );
    expect(result.tracks).toHaveLength(2);
    expect(result.tracks[0].artist).toBe("COLORCODE, Sekar Agny");
    expect(result.tracks[0].youtubeId).toBe("3EszkD0Wwp8");
    expect(result.tracks[0].durationHint).toBe("4:08");
    expect(result.tracks[1].youtubeId).toBe("tGv7CUutzqU");
    expect(result.tracks[1].durationHint).toBe("5:26");
  });

  it("falls back cleanly to static curated tracks when Spotify env vars are unset", async () => {
    const prevPlaylist = process.env.SPOTIFY_PLAYLIST_ID;
    delete process.env.SPOTIFY_PLAYLIST_ID;
    try {
      const payload = await fetchSyncedSpotifyPlaylist();
      expect(payload.synced).toBe(false);
      expect(payload.tracks).toHaveLength(SPOTIFY_PLAYLIST_TRACKS.length);
    } finally {
      if (prevPlaylist !== undefined) {
        process.env.SPOTIFY_PLAYLIST_ID = prevPlaylist;
      }
    }
  });
});
