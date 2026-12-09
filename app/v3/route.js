import { readFile } from "node:fs/promises";
import path from "node:path";

// Serves content/v3-landing.html byte-for-byte at /v3 (VectorAI360 v3 page:
// free-call lead form, A/B/C variants, rotating-name copy). Kept as a raw
// route so the inline CSS/JS and design stay exactly as authored.
export const dynamic = "force-dynamic";

export async function GET() {
  const html = await readFile(
    path.join(process.cwd(), "content", "v3-landing.html"),
    "utf8"
  );
  return new Response(html, {
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}
