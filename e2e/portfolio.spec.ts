import { test, expect } from "@playwright/test";

test.describe("Portfolio Production E2E & Performance Guardrails", () => {
  test("loads homepage fast with zero eager PDF downloads, zero external skillicons requests, zero eager audio requests, and zero console errors", async ({
    page,
  }) => {
    const pdfRequests: string[] = [];
    const skillIconRequests: string[] = [];
    const eagerAudioRequests: string[] = [];
    const nextImageRequests: string[] = [];
    const failedResponses: string[] = [];
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on("request", (req) => {
      const url = req.url();
      if (url.toLowerCase().includes(".pdf")) {
        pdfRequests.push(url);
      }
      if (url.includes("skillicons.dev")) {
        skillIconRequests.push(url);
      }
      if (
        url.includes("/api/music") ||
        url.includes("youtube.com") ||
        url.includes("ytimg.com") ||
        url.toLowerCase().endsWith(".mp3") ||
        url.toLowerCase().endsWith(".m4a")
      ) {
        eagerAudioRequests.push(url);
      }
      if (url.includes("/_next/image")) {
        nextImageRequests.push(url);
      }
    });

    page.on("response", (res) => {
      if (res.status() >= 400) {
        failedResponses.push(`${res.status()} ${res.url()}`);
      }
    });

    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });
    page.on("pageerror", (err) => {
      pageErrors.push(err.message);
    });

    await page.goto("/", { waitUntil: "networkidle" });

    // 1. Zero eager PDF downloads (fixes the 8x <object type="application/pdf"> bottleneck)
    expect(pdfRequests).toEqual([]);
    // 2. Zero external skillicons.dev network latency
    expect(skillIconRequests).toEqual([]);
    // 3. Zero eager audio or music API requests before user interaction
    expect(eagerAudioRequests).toEqual([]);
    // 4. Next.js image optimization is active
    expect(nextImageRequests.length).toBeGreaterThan(0);
    // 5. Clean runtime with zero uncaught errors or 404s
    expect(failedResponses).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);

    // 5. CV link resolves to HTTP 200 PDF
    const viewCvHref = await page
      .getByRole("link", { name: /view cv/i })
      .getAttribute("href");
    expect(viewCvHref).toBeTruthy();
    const cvResponse = await page.request.get(viewCvHref!);
    expect(cvResponse.status()).toBe(200);
    expect(cvResponse.headers()["content-type"]).toContain("pdf");
  });

  test("groups all 30 tech stack skills into Frontend, Backend, and Tools with working category filters", async ({
    page,
  }) => {
    await page.goto("/");

    const techStack = page.locator("#tech-stack");
    await techStack.scrollIntoViewIfNeeded();

    await expect(
      techStack.getByRole("heading", { name: /^frontend$/i }),
    ).toBeVisible();
    await expect(
      techStack.getByRole("heading", { name: /^backend$/i }),
    ).toBeVisible();
    await expect(
      techStack.getByRole("heading", { name: /^tools/i }),
    ).toBeVisible();

    // Spot-check skills across all 3 categories including Golang, Supabase, and AI tools
    for (const skillName of [
      "Next.js",
      "Vue.js",
      "Flutter",
      "Tailwind CSS",
      "Bootstrap",
      "Laravel",
      "Flask",
      "Golang",
      "Supabase",
      "PostgreSQL",
      "MongoDB",
      "RESTful API",
      "Beautiful Soup",
      "Postman Docs",
      "Claude Code",
      "Antigravity",
      "GitHub Copilot",
      "Codex",
    ]) {
      await expect(
        techStack.getByText(skillName, { exact: true }),
      ).toBeVisible();
    }

    // Filter to Frontend only
    await techStack.getByRole("button", { name: /frontend/i }).click();
    await expect(
      techStack.getByText("Tailwind CSS", { exact: true }),
    ).toBeVisible();
    await expect(
      techStack.getByText("PostgreSQL", { exact: true }),
    ).not.toBeVisible();

    // Reset back to All
    await techStack.getByRole("button", { name: /^all/i }).click();
    await expect(
      techStack.getByText("PostgreSQL", { exact: true }),
    ).toBeVisible();
  });

  test("navigates from clickable project card to /projects/[slug] detail page with lightbox and back flow", async ({
    page,
  }) => {
    await page.goto("/");

    const projectsSection = page.locator("#projects");
    await projectsSection.scrollIntoViewIfNeeded();

    const mavokaLink = projectsSection
      .locator('a[href="/projects/mavoka"]')
      .first();
    await expect(mavokaLink).toBeVisible();
    await mavokaLink.click();

    await expect(page).toHaveURL(/\/projects\/mavoka$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Mavoka" }),
    ).toBeVisible();

    // Screenshot lightbox opens & closes cleanly
    await page.getByRole("button", { name: /view full screenshot/i }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).not.toBeVisible();

    // Optional diagrams section is cleanly omitted when empty
    await expect(
      page.getByRole("heading", { name: /system design & diagrams/i }),
    ).not.toBeVisible();

    // Navigate back to homepage projects section
    await page.getByRole("link", { name: /back to projects/i }).click();
    await expect(page).toHaveURL(/\/#projects$/);
  });

  test("defaults to Dark Mode, switches cleanly to Light Mode, and persists preference across reload", async ({
    page,
  }) => {
    await page.goto("/");

    const html = page.locator("html");
    await expect(html).toHaveClass(/\bdark\b/);

    const darkBg = await page.evaluate(
      () => getComputedStyle(document.body).backgroundColor,
    );

    const themeSwitch = page
      .getByRole("switch", { name: /switch to light mode/i })
      .first();
    await expect(themeSwitch).toBeVisible();
    await themeSwitch.click();

    await expect(html).toHaveClass(/\blight\b/);
    await expect(html).not.toHaveClass(/\bdark\b/);

    await expect
      .poll(() =>
        page.evaluate(() => getComputedStyle(document.body).backgroundColor),
      )
      .not.toBe(darkBg);

    // Reload and confirm persistence
    await page.reload({ waitUntil: "networkidle" });
    await expect(html).toHaveClass(/\blight\b/);
    await expect(
      page.getByRole("switch", { name: /switch to dark mode/i }).first(),
    ).toBeVisible();
  });

  test("renders persistent floating Spotify Music Mini-Dock with all 6 tracks and ElasticSlider volume across routes", async ({
    page,
  }) => {
    // Isolate fallback 6-track test from live personal Spotify playlist edits in .env.local
    await page.route("**/api/spotify/playlist", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          synced: false,
          playlistName: "Spotify Picks",
          playlistUrl: null,
          tracks: [],
        }),
      });
    });

    await page.goto("/");

    const dock = page.getByRole("complementary", {
      name: /spotify playlist music player/i,
    });
    await expect(dock).toBeVisible({ timeout: 10_000 });

    // Expand mini-dock
    await dock
      .getByRole("button", { name: /expand music playlist and volume/i })
      .click();

    const panel = page.getByRole("region", {
      name: /playlist and volume controls/i,
    });
    await expect(panel).toBeVisible();

    // Verify all 6 curated tracks are listed
    for (const trackTitle of [
      "Sway",
      "About You",
      "love.",
      "Magnolia",
      "Fly Me to the Moon",
      "To The Bone",
    ]) {
      await expect(
        panel.getByRole("listitem").filter({ hasText: trackTitle }),
      ).toBeVisible();
    }

    // Verify React Bits ElasticSlider volume control responds to keyboard
    const volumeSlider = panel.getByRole("slider", { name: "Music volume" });
    await expect(volumeSlider).toBeVisible();
    await volumeSlider.focus();
    const initialVal = Number(await volumeSlider.getAttribute("aria-valuenow"));
    await page.keyboard.press("ArrowRight");
    await expect(volumeSlider).toHaveAttribute(
      "aria-valuenow",
      String(initialVal + 1),
    );

    // Collapse dock so leftmost project card is unobstructed, then navigate to /projects/mavoka
    await panel.getByRole("button", { name: /minimize music player/i }).click();
    await expect(panel).not.toBeVisible();

    await page.locator("#projects").scrollIntoViewIfNeeded();
    await page.locator('a[href="/projects/mavoka"]').first().click();
    await expect(page).toHaveURL(/\/projects\/mavoka$/);

    // Confirm Music Mini-Dock persists across route navigation with preserved ElasticSlider volume
    await expect(dock).toBeVisible();
    await dock
      .getByRole("button", { name: /expand music playlist and volume/i })
      .click();
    await expect(
      page.getByRole("slider", { name: "Music volume" }),
    ).toHaveAttribute("aria-valuenow", String(initialVal + 1));
  });

  test("dynamically reflects live Spotify playlist updates from /api/spotify/playlist", async ({
    page,
  }) => {
    await page.route("**/api/spotify/playlist", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          synced: true,
          playlistName: "Sobri Live Spotify",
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
      });
    });

    await page.goto("/");
    const dock = page.getByRole("complementary", {
      name: /spotify playlist music player/i,
    });
    await expect(dock.getByText("Bertaut")).toBeVisible({ timeout: 10_000 });

    await dock
      .getByRole("button", { name: /expand music playlist and volume/i })
      .click();
    await expect(page.getByText(/sobri live spotify · 1 tracks/i)).toBeVisible();
    await expect(
      page.getByRole("link", { name: /open playlist/i }),
    ).toHaveAttribute("href", "https://open.spotify.com/playlist/live123");
  });
});
