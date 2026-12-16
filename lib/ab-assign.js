// Server-side strict-alternation assignment for the A/B test.
//
// New visitors (no ab_variant cookie) get 'a' or 'b' in strict alternation
// (1st = a, 2nd = b, 3rd = a, ...) driven by an atomic counter in Vercel KV
// (Upstash-compatible REST: POST {KV_REST_API_URL}/incr/{key}).
// Returning visitors keep their 90-day cookie, so the counter is only
// touched when no cookie is present. Bots/crawlers are skipped so they do
// not consume slots, and any counter failure falls back to the page's own
// client-side random split without breaking the site.

const COOKIE_RE = /(?:^|;\s*)ab_variant=([ab])(?:;|$)/;
const BOT_RE =
  /bot|crawler|spider|slurp|preview|monitor|scan|headless|python|curl|wget|fetch/i;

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
      const variant = n % 2 === 1 ? "a" : "b";
      return `ab_variant=${variant}; max-age=7776000; path=/; samesite=lax`;
    }
  } catch {
    /* counter unavailable — the page's client-side fallback assigns instead */
  }
  return null;
}
