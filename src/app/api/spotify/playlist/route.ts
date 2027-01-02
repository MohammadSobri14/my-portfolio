import { fetchSyncedSpotifyPlaylist } from "@/lib/spotify";

export const dynamic = "force-dynamic";

export async function GET() {
  const payload = await fetchSyncedSpotifyPlaylist();
  return Response.json(payload, {
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}
