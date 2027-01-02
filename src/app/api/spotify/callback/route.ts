import { NextResponse, type NextRequest } from "next/server";
import { fetchSyncedSpotifyPlaylist } from "@/lib/spotify";

const SPOTIFY_TOKEN_URL = "https://accounts.spotify.com/api/token";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderHtml(title: string, body: string, status = 200) {
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <style>
    body { margin:0; font-family:system-ui,-apple-system,sans-serif; background:#0e1117; color:#f1f5f9; display:grid; place-items:center; min-height:100vh; padding:24px; }
    .card { width:100%; max-width:600px; background:#141820; border:1px solid #272d38; border-radius:24px; padding:28px; box-shadow:0 20px 50px rgba(0,0,0,0.45); }
    h1 { margin:0 0 10px; font-size:20px; }
    p { margin:0 0 14px; color:#94a3b8; font-size:14px; line-height:1.55; }
    pre { background:#0b0e14; border:1px solid #272d38; border-radius:14px; padding:14px; color:#34d399; font-size:12px; overflow-x:auto; white-space:pre-wrap; word-break:break-all; }
    button { margin-top:12px; padding:10px 18px; border-radius:999px; border:none; background:#06b6d4; color:#090d16; font-weight:700; cursor:pointer; }
    a { color:#38bdf8; text-decoration:none; font-size:13px; }
  </style>
</head>
<body>
  <main class="card">${body}</main>
</body>
</html>`;
  return new NextResponse(html, {
    status,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}

export async function GET(request: NextRequest) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const error = request.nextUrl.searchParams.get("error");
  if (error) {
    return renderHtml(
      "Spotify Authorization Cancelled",
      `<h1>Authorization Cancelled</h1><p>Spotify returned: <code>${escapeHtml(error)}</code>.</p><a href="/api/spotify/setup">← Back to setup</a>`,
      400,
    );
  }

  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const storedState = request.cookies.get("spotify_oauth_state")?.value;

  if (!code || !state || !storedState || state !== storedState) {
    return renderHtml(
      "Invalid OAuth State",
      `<h1>Invalid OAuth State</h1><p>CSRF state cookie mismatch or expired. Please restart from the setup page.</p><a href="/api/spotify/setup">← Retry setup</a>`,
      400,
    );
  }

  const clientId = process.env.SPOTIFY_CLIENT_ID?.trim();
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET?.trim();
  if (!clientId || !clientSecret) {
    return renderHtml(
      "Missing Credentials",
      `<h1>Missing Spotify Credentials</h1><p>Ensure <code>SPOTIFY_CLIENT_ID</code> and <code>SPOTIFY_CLIENT_SECRET</code> are set in <code>.env.local</code>.</p>`,
      400,
    );
  }

  const host = request.headers.get("host") ?? "127.0.0.1:3000";
  const port = host.includes(":") ? host.split(":")[1] : "3000";
  const redirectUri = `http://127.0.0.1:${port}/api/spotify/callback`;

  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const body = new URLSearchParams({
    grant_type: "authorization_code",
    code,
    redirect_uri: redirectUri,
  });

  const tokenRes = await fetch(SPOTIFY_TOKEN_URL, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
    cache: "no-store",
  });

  if (!tokenRes.ok) {
    const errText = await tokenRes.text();
    return renderHtml(
      "Token Exchange Failed",
      `<h1>Spotify Token Exchange Failed</h1><p>Status ${tokenRes.status}</p><pre>${escapeHtml(errText)}</pre><a href="/api/spotify/setup">← Back to setup</a>`,
      502,
    );
  }

  const tokenJson = (await tokenRes.json()) as {
    access_token?: string;
    refresh_token?: string;
  };

  if (!tokenJson.refresh_token) {
    return renderHtml(
      "No Refresh Token",
      `<h1>No Refresh Token Returned</h1><p>Try re-authorizing so Spotify issues a refresh token.</p><a href="/api/spotify/setup">← Back to setup</a>`,
      400,
    );
  }

  // Test live playlist read immediately if SPOTIFY_PLAYLIST_ID is configured
  const preview = tokenJson.access_token
    ? await fetchSyncedSpotifyPlaylist(tokenJson.access_token)
    : null;

  const envLine = `SPOTIFY_REFRESH_TOKEN=${tokenJson.refresh_token}`;
  const syncNote = preview?.synced
    ? `<p style="color:#34d399;">✓ Live test sukses! Terbaca playlist <strong>${escapeHtml(preview.playlistName)}</strong> (${preview.tracks.length} lagu).</p>`
    : `<p>Salin baris di bawah ke <code>.env.local</code> (dan Vercel Environment Variables sebagai <strong>Secret</strong>), lalu restart <code>npm run dev</code>.</p>`;

  const response = renderHtml(
    "Spotify Connected!",
    `<h1>Spotify Connected!</h1>
    ${syncNote}
    <pre id="env-line">${escapeHtml(envLine)}</pre>
    <button type="button" onclick="navigator.clipboard.writeText(document.getElementById('env-line').textContent); this.textContent='Copied!'">Copy SPOTIFY_REFRESH_TOKEN</button>
    <p style="margin-top:16px;"><a href="/">← Kembali ke Portfolio</a></p>`,
  );

  response.cookies.delete("spotify_oauth_state");
  return response;
}
