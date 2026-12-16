import { readFile } from "node:fs/promises";
import path from "node:path";
import { abVariantSetCookie } from "../lib/ab-assign";

// Main homepage: serves content/v3-landing.html byte-for-byte at / (the
// VectorAI360 v3 page). Kept as a raw route so the inline CSS/JS and design
// stay exactly as authored. New visitors are assigned an A/B variant by
// strict alternation (server-side counter + 90-day cookie).
export const dynamic = "force-dynamic";

export async function GET(request) {
  const html = await readFile(
    path.join(process.cwd(), "content", "v3-landing.html"),
    "utf8"
  );
  const setCookie = await abVariantSetCookie(request);
  const headers = { "content-type": "text/html; charset=utf-8" };
  if (setCookie) headers["set-cookie"] = setCookie;
  return new Response(html, { headers });
}
