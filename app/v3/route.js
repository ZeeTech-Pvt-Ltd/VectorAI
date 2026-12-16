import { readFile } from "node:fs/promises";
import path from "node:path";
import { abVariantSetCookie } from "../../lib/ab-assign";

// Serves content/v3-landing.html byte-for-byte at /v3 (VectorAI360 v3 page).
// Same A/B strict-alternation assignment as the homepage route.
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
