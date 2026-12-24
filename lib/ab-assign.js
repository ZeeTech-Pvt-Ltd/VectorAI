// Server-side strict-alternation assignment for the A/B/C/D test.
//
// New visitors (no ab_variant cookie) get 'a', 'b', 'c' or 'd' in strict
// alternation (1st = a, 2nd = b, 3rd = c, 4th = d, 5th = a, ...) driven by
// an atomic counter in Vercel KV (Upstash-compatible REST:
// POST {KV_REST_API_URL}/incr/{key}). That is a 25/25/25/25 split.
// Returning visitors keep their 90-day cookie, so the counter is only
// touched when no cookie is present. Bots/crawlers are skipped so they do
// not consume slots, and any counter failure falls back to the page's own
// client-side 25/25/25/25 random split without breaking the site.

const COOKIE_RE = /(?:^|;\s*)ab_variant=([abcd])(?:;|$)/;
const BOT_RE =
  /bot|crawler|spider|slurp|preview|monitor|scan|headless|python|curl|wget|fetch/i;

const VARIANTS = ["a", "b", "c", "d"];

// Returns the Set-Cookie header value to assign, or null when no assignment
// is needed (returning visitor, bot, or counter unavailable).
export async function abVariantSetCookie(request) {
  const cookieHeader = request.headers.get("cookie") || "";
  if (COOKIE_RE.test(cookieHeader)) return null;

  const ua = request.headers.get("user-agent") || "";
  if (BOT_RE.test(ua)) return null;

  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;

  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 3000);
    const res = await fetch(`${url.replace(/\/+$/, "")}/incr/v360_ab_counter`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      signal: ctrl.signal,
    });
    clearTimeout(timer);
    const data = await res.json().catch(() => null);
    const n = Number(data && data.result);
    if (Number.isFinite(n) && n > 0) {
      const variant = VARIANTS[(n - 1) % VARIANTS.length];
      return `ab_variant=${variant}; max-age=7776000; path=/; samesite=lax`;
    }
  } catch {
    /* counter unavailable — the page's client-side fallback assigns instead */
  }
  return null;
}
