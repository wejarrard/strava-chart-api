import { fetchActivities } from "./strava";
import { generateSVG } from "./chart";

export interface Env {
  STRAVA_ACCESS_TOKEN: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname;

    // Get athlete ID from path
    let athleteId = pathname.slice(1); // Remove leading slash
    athleteId = athleteId.replace(".svg", ""); // Remove .svg extension if present

    if (!athleteId) {
      return new Response(
        "Usage: /{athlete_id}\nExample: /12345678",
        {
          status: 200,
          headers: { "Content-Type": "text/plain" },
        }
      );
    }

    // Check for access token
    if (!env.STRAVA_ACCESS_TOKEN) {
      return new Response("STRAVA_ACCESS_TOKEN not configured", {
        status: 500,
        headers: { "Content-Type": "text/plain" },
      });
    }

    try {
      // Fetch activities from Strava
      const activities = await fetchActivities(athleteId, env.STRAVA_ACCESS_TOKEN);

      // Generate SVG chart
      const svg = generateSVG(activities);

      // Return SVG with cache headers
      return new Response(svg, {
        headers: {
          "Content-Type": "image/svg+xml",
          "Cache-Control": "public, max-age=86400", // 24 hour cache
        },
      });
    } catch (error) {
      console.error("Error generating chart:", error);
      return new Response(
        `Error: ${error instanceof Error ? error.message : "Unknown error"}`,
        {
          status: 500,
          headers: { "Content-Type": "text/plain" },
        }
      );
    }
  },
};
