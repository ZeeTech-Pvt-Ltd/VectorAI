import { readFile } from "node:fs/promises";
import path from "node:path";

// Main homepage: serves content/v3-landing.html byte-for-byte at / (the
// VectorAI360 v3 page). Kept as a raw route so the inline CSS/JS and design
// stay exactly as authored.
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
