import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import MusicPlayer from "@/components/MusicPlayer";
import { SPOTIFY_PLAYLIST_TRACKS } from "@/data/music";

describe("<MusicPlayer /> Floating Collapsible Mini-Dock", () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    window.localStorage.clear();
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        synced: false,
        playlistName: "Spotify Picks",
        playlistUrl: null,
        tracks: [...SPOTIFY_PLAYLIST_TRACKS],
      }),
    }) as unknown as typeof fetch;
  });

  afterEach(() => {
    global.fetch = originalFetch;
  });

  it("renders collapsed pill with zero eager audio or YouTube requests on mount", () => {
    const fetchSpy = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        synced: false,
        playlistName: "Spotify Picks",
        playlistUrl: null,
        tracks: [...SPOTIFY_PLAYLIST_TRACKS],
      }),
    });
    global.fetch = fetchSpy as unknown as typeof fetch;

    render(<MusicPlayer />);

    expect(
      screen.getByRole("complementary", {
        name: /spotify playlist music player/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("Sway")).toBeInTheDocument();
    expect(screen.getByText("Colorcode")).toBeInTheDocument();

    const calledUrls = fetchSpy.mock.calls.map(([url]) => String(url));
    expect(calledUrls.some((u) => u.includes("/api/music"))).toBe(false);
  });

  it("expands to show all 6 curated tracks, ElasticSlider volume, mute toggle, and Spotify link", async () => {
    const user = userEvent.setup();
    render(<MusicPlayer />);

    await user.click(
      screen.getByRole("button", { name: /expand music playlist and volume/i }),
    );

    const panel = screen.getByRole("region", {
      name: /playlist and volume controls/i,
    });
    expect(panel).toBeInTheDocument();

    for (const title of [
      "Sway",
      "About You",
      "love.",
      "Magnolia",
      "Fly Me to the Moon",
      "To The Bone",
    ]) {
      expect(screen.getAllByText(title).length).toBeGreaterThan(0);
    }

    const volumeSlider = screen.getByRole("slider", { name: "Music volume" });
    expect(volumeSlider).toHaveAttribute("aria-valuenow", "60");

    volumeSlider.focus();
    await user.keyboard("{ArrowRight}");
    expect(volumeSlider).toHaveAttribute("aria-valuenow", "61");

    // Toggle Mute -> 0% and Unmute -> restores 61%
    await user.click(screen.getByRole("button", { name: /mute music/i }));
    expect(volumeSlider).toHaveAttribute("aria-valuenow", "0");
    await user.click(screen.getByRole("button", { name: /unmute music/i }));
    expect(volumeSlider).toHaveAttribute("aria-valuenow", "61");

    const spotifyLink = screen.getByRole("link", {
      name: /open sway on spotify/i,
    });
    expect(spotifyLink).toHaveAttribute(
      "href",
      expect.stringMatching(/^https:\/\/open\.spotify\.com\//),
    );

    // Clicking outside the dock closes the expanded playlist card
    await user.click(document.body);
    await waitFor(() => {
      expect(
        screen.queryByRole("region", { name: /playlist and volume controls/i }),
      ).not.toBeInTheDocument();
    });
  });

  it("automatically updates tracklist when /api/spotify/playlist returns a live synced playlist", async () => {
    const user = userEvent.setup();
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        synced: true,
        playlistName: "Sobri Live Mix",
        playlistUrl: "https://open.spotify.com/playlist/live123",
        tracks: [
          {
            id: "bertaut-nadin",
            title: "Bertaut",
            artist: "Nadin Amizah",
            album: "Selamat Ulang Tahun",
            localSrc: "/music/bertaut-nadin.mp3",
            itunesQuery: "Bertaut Nadin Amizah",
            artistMatch: "nadin",
            spotifyUrl: "https://open.spotify.com/track/bertaut",
            palette: { from: "#0d9488", to: "#134e4a", accent: "#5eead4" },
            durationHint: "5:16",
          },
        ],
      }),
    }) as unknown as typeof fetch;

    render(<MusicPlayer />);

    await waitFor(() => {
      expect(screen.getByText("Bertaut")).toBeInTheDocument();
    });

    await user.click(
      screen.getByRole("button", { name: /expand music playlist and volume/i }),
    );
    expect(screen.getByText(/sobri live mix · 1 tracks/i)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /open playlist/i }),
    ).toHaveAttribute("href", "https://open.spotify.com/playlist/live123");
  });

  it("gracefully surfaces Spotify fallback when YouTube and preview are unavailable offline", async () => {
    const user = userEvent.setup();
    global.fetch = vi.fn().mockImplementation(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/api/spotify/playlist")) {
        return {
          ok: true,
          json: async () => ({
            synced: false,
            playlistName: "Spotify Picks",
            playlistUrl: null,
            tracks: [...SPOTIFY_PLAYLIST_TRACKS],
          }),
        };
      }
      return {
        ok: true,
        json: async () => ({
          id: "about-you-the-1975",
          source: "spotify-only",
          audioUrl: null,
          youtubeId: null,
          artworkUrl: null,
          spotifyUrl: "https://open.spotify.com/track/3hEfpBHxgieRLz4t3kLNEg",
        }),
      };
    }) as unknown as typeof fetch;

    const origAppendChild = document.head.appendChild.bind(document.head);
    const appendSpy = vi
      .spyOn(document.head, "appendChild")
      .mockImplementation((node) => {
        if (node instanceof HTMLScriptElement && node.src.includes("youtube")) {
          queueMicrotask(() => node.onerror?.(new Event("error")));
          return node;
        }
        return origAppendChild(node);
      });

    try {
      render(<MusicPlayer />);

      await user.click(
        screen.getByRole("button", { name: /expand music playlist and volume/i }),
      );
      await user.click(screen.getByRole("button", { name: /about you/i }));

      await waitFor(() => {
        expect(
          screen.getByText(/preview unavailable offline/i),
        ).toBeInTheDocument();
      });
    } finally {
      appendSpy.mockRestore();
    }
  });
});
