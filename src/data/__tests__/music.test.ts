import { describe, expect, it } from "vitest";
import {
  SPOTIFY_PLAYLIST_TRACKS,
  formatAudioTime,
  getMusicTrackById,
} from "@/data/music";

describe("SPOTIFY_PLAYLIST_TRACKS data integrity", () => {
  it("contains all 6 requested tracks in the exact curated order", () => {
    expect(SPOTIFY_PLAYLIST_TRACKS).toHaveLength(6);
    expect(
      SPOTIFY_PLAYLIST_TRACKS.map((t) => `${t.title} - ${t.artist}`),
    ).toEqual([
      "Sway - Colorcode",
      "About You - The 1975",
      "love. - wave to earth",
      "Magnolia - Magnolia Celebration",
      "Fly Me to the Moon - The Macarons Project",
      "To The Bone - Pamungkas",
    ]);
  });

  it("enforces unique slugs, valid local /music/*.mp3 paths, official 11-char YouTube IDs, and https://open.spotify.com URLs", () => {
    const ids = new Set<string>();
    for (const track of SPOTIFY_PLAYLIST_TRACKS) {
      expect(ids.has(track.id)).toBe(false);
      ids.add(track.id);
      expect(track.localSrc).toBe(`/music/${track.id}.mp3`);
      expect(track.youtubeId).toMatch(/^[A-Za-z0-9_-]{11}$/);
      expect(track.spotifyUrl).toMatch(/^https:\/\/open\.spotify\.com\//);
      expect(track.itunesQuery.trim().length).toBeGreaterThan(3);
      expect(getMusicTrackById(track.id)).toEqual(track);
    }
  });

  it("formats audio timestamps cleanly in m:ss format", () => {
    expect(formatAudioTime(0)).toBe("0:00");
    expect(formatAudioTime(7)).toBe("0:07");
    expect(formatAudioTime(30.9)).toBe("0:30");
    expect(formatAudioTime(125)).toBe("2:05");
    expect(formatAudioTime(Number.NaN)).toBe("0:00");
    expect(formatAudioTime(-5)).toBe("0:00");
  });
});
