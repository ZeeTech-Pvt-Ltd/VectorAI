// Country-based hero configuration (UK / AU / default).
//
// The current live content is the default for every country. Per-country
// overrides live in Vercel KV under keys `hero_config:GB`, `hero_config:AU`.
// When a key is missing or KV is unreachable, the defaults below are served,
// so the page never breaks. Updating a KV value changes the site instantly
// with no rebuild or redeploy.
//
// The existing A/B test (strict alternation, ab_variant cookie, custom3)
// is untouched: country content and the visitor's A/B variant are applied
// independently.

const DEFAULT_HEADLINE =
  'What would an AI trading assistant <span>actually do</span> for you?';
const DEFAULT_TEXT =
  'Most people never get a straight answer. Request a free call and a specialist will show you how AI trading tools work, what they cost and where the risks are. Then you decide, in your own time.';

export const DEFAULTS = {
  headline: DEFAULT_HEADLINE,
  text: DEFAULT_TEXT,
  imageA: '/vectorai360-img02-v2.png',
  imageB: '/vectorai360-img03-v1.png',
  // Optional CSS overrides, e.g. { css: '.hero{background:#0a1e3f}' }
  colors: null,
};

const COUNTRY_GROUPS = ['GB', 'AU'];

/** Country for this request: ?country= preview override first, then Vercel's IP header. */
export function countryFromRequest(request) {
  try {
    const url = new URL(request.url);
    const override = String(url.searchParams.get('country') || '').toUpperCase();
    if (COUNTRY_GROUPS.includes(override)) return override;
  } catch {
    /* fall through to the IP header */
  }
  const ip = String(request.headers.get('x-vercel-ip-country') || '').toUpperCase();
  return COUNTRY_GROUPS.includes(ip) ? ip : 'default';
}

// Small in-memory TTL cache: KV reads are slow-ish and the config rarely changes.
const cache = new Map();

async function kvGet(key) {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;

  const hit = cache.get(key);
  if (hit && hit.expires > Date.now()) return hit.value;

  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 3000);
    const res = await fetch(`${url.replace(/\/+$/, '')}/get/${key}`, {
      headers: { Authorization: `Bearer ${token}` },
      signal: ctrl.signal,
    });
    clearTimeout(timer);
    const data = await res.json().catch(() => null);
    const raw = data && data.result;
    const value = raw ? JSON.parse(raw) : null;
    cache.set(key, { value, expires: Date.now() + 60_000 });
    return value;
  } catch {
    return null;
  }
}

/** Config for a country group, KV override merged over the defaults. */
export async function getCountryConfig(country) {
  if (country === 'default') return DEFAULTS;
  const override = await kvGet('hero_config:' + country);
  if (!override || typeof override !== 'object') return DEFAULTS;
  return {
    headline: override.headline || DEFAULTS.headline,
    text: override.text || DEFAULTS.text,
    imageA: override.imageA || DEFAULTS.imageA,
    imageB: override.imageB || DEFAULTS.imageB,
    colors: override.colors || DEFAULTS.colors,
  };
}
