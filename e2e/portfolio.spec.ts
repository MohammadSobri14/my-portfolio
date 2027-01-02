import { test, expect } from "@playwright/test";

test.describe("Portfolio Production E2E & Performance Guardrails", () => {
  test("loads homepage fast with zero eager PDF downloads, zero external skillicons requests, and zero console errors", async ({
    page,
  }) => {
    const pdfRequests: string[] = [];
    const skillIconRequests: string[] = [];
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
    // 3. Next.js image optimization is active
    expect(nextImageRequests.length).toBeGreaterThan(0);
    // 4. Clean runtime with zero uncaught errors or 404s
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

    const lightBg = await page.evaluate(
      () => getComputedStyle(document.body).backgroundColor,
    );
    expect(lightBg).not.toBe(darkBg);

    // Reload and confirm persistence
    await page.reload({ waitUntil: "networkidle" });
    await expect(html).toHaveClass(/\blight\b/);
    await expect(
      page.getByRole("switch", { name: /switch to dark mode/i }).first(),
    ).toBeVisible();
  });
});
