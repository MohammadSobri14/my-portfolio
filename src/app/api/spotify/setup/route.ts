import { randomBytes } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { parseSpotifyPlaylistId } from "@/lib/spotify";

const SPOTIFY_AUTHORIZE_URL = "https://accounts.spotify.com/authorize";
const SCOPES = "playlist-read-private playlist-read-collaborative";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function GET(request: NextRequest) {
  // Strictly disabled in production so OAuth setup endpoints are never publicly reachable
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const host = request.headers.get("host") ?? "127.0.0.1:3000";
  const port = host.includes(":") ? host.split(":")[1] : "3000";

  // Spotify 2025-2026 OAuth security policy prohibits `localhost`; redirect automatically to 127.0.0.1
  if (host.toLowerCase().startsWith("localhost")) {
    const target = new URL(request.url);
    target.hostname = "127.0.0.1";
    target.port = port;
    return NextResponse.redirect(target);
  }

  const redirectUri = `http://127.0.0.1:${port}/api/spotify/callback`;
  const clientId = process.env.SPOTIFY_CLIENT_ID?.trim() ?? "";
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET?.trim() ?? "";
  const playlistId = parseSpotifyPlaylistId(process.env.SPOTIFY_PLAYLIST_ID);
  const hasRefreshToken = Boolean(process.env.SPOTIFY_REFRESH_TOKEN?.trim());
  const hasYouTubeKey = Boolean(process.env.YOUTUBE_API_KEY?.trim());

  const action = request.nextUrl.searchParams.get("action");
  if (action === "authorize" && clientId && clientSecret) {
    const state = randomBytes(16).toString("hex");
    const params = new URLSearchParams({
      response_type: "code",
      client_id: clientId,
      scope: SCOPES,
      redirect_uri: redirectUri,
      state,
      show_dialog: "true",
    });

    const response = NextResponse.redirect(
      `${SPOTIFY_AUTHORIZE_URL}?${params.toString()}`,
    );
    response.cookies.set("spotify_oauth_state", state, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 600,
    });
    return response;
  }

  const badge = (ok: boolean, label: string) =>
    `<span style="display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:600;background:${
      ok ? "rgba(16,185,129,0.14)" : "rgba(245,158,11,0.14)"
    };color:${ok ? "#34d399" : "#fbbf24"};">${ok ? "✓" : "•"} ${label}</span>`;

  const canAuthorize = Boolean(clientId && clientSecret);

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Spotify Live Playlist Setup (Dev Only)</title>
  <style>
    body { margin:0; font-family:system-ui,-apple-system,sans-serif; background:#0e1117; color:#f1f5f9; display:grid; place-items:center; min-height:100vh; padding:24px; }
    .card { width:100%; max-width:560px; background:#141820; border:1px solid #272d38; border-radius:24px; padding:28px; box-shadow:0 20px 50px rgba(0,0,0,0.45); }
    h1 { margin:0 0 8px; font-size:20px; }
    p { margin:0 0 18px; color:#94a3b8; font-size:14px; line-height:1.55; }
    .row { display:flex; justify-content:space-between; align-items:center; padding:10px 0; border-bottom:1px solid #1f2633; font-size:13px; }
    .row:last-of-type { border-bottom:none; }
    code { background:#0b0e14; padding:4px 8px; border-radius:8px; color:#38bdf8; font-size:12px; word-break:break-all; }
    .cta { display:inline-flex; align-items:center; justify-content:center; width:100%; margin-top:20px; padding:12px 18px; border-radius:999px; background:#1db954; color:#06120a; font-weight:700; font-size:14px; text-decoration:none; }
    .cta.disabled { opacity:0.45; pointer-events:none; }
    .box { margin-top:16px; background:#0b0e14; border:1px solid #272d38; border-radius:16px; padding:14px; font-size:12px; color:#cbd5e1; line-height:1.6; }
  </style>
</head>
<body>
  <main class="card">
    <h1>Spotify Live Playlist Setup</h1>
    <p>Hubungkan akun Spotify Anda <strong>1 kali saja</strong> agar playlist khusus di Spotify otomatis sinkron ke Music Mini-Dock setiap 60 detik.</p>

    <div class="row"><span>SPOTIFY_CLIENT_ID</span>${badge(Boolean(clientId), clientId ? "Configured" : "Missing in .env.local")}</div>
    <div class="row"><span>SPOTIFY_CLIENT_SECRET</span>${badge(Boolean(clientSecret), clientSecret ? "Configured" : "Missing in .env.local")}</div>
    <div class="row"><span>SPOTIFY_PLAYLIST_ID</span>${badge(Boolean(playlistId), playlistId ? escapeHtml(playlistId) : "Missing in .env.local")}</div>
    <div class="row"><span>SPOTIFY_REFRESH_TOKEN</span>${badge(hasRefreshToken, hasRefreshToken ? "Connected" : "Click Connect below")}</div>
    <div class="row"><span>YOUTUBE_API_KEY (Full-length new songs)</span>${badge(hasYouTubeKey, hasYouTubeKey ? "Active" : "Optional")}</div>

    <div class="box">
      <strong>Redirect URI wajib di Spotify Developer Dashboard:</strong><br/>
      <code>${escapeHtml(redirectUri)}</code>
    </div>

    <a class="cta ${canAuthorize ? "" : "disabled"}" href="/api/spotify/setup?action=authorize">
      ${canAuthorize ? "Authorize My Spotify Account →" : "Isi SPOTIFY_CLIENT_ID & SECRET di .env.local terlebih dahulu"}
    </a>
  </main>
</body>
</html>`;

  return new NextResponse(html, {
    status: 200,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
