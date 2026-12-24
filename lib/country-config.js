// Country + version hero configuration (GB / AU / default).
//
// Every visitor gets one of four versions: A, B, C, D (letters a/b/c/d).
//   A = the page as it is (control), B/C/D = the client's per-country copy.
// GB and default share the UK English texts; AU has its own texts.
// The split is 25/25/25/25, driven by the strict-alternation counter in
// lib/ab-assign.js (1st = a, 2nd = b, 3rd = c, 4th = d, ...). The 90-day
// ab_variant cookie keeps the visitor's version and custom3 carries the
// letter, so every lead shows the version and the country (the country is
// already in the offerName).
//
// Vercel KV keys `hero_config:GB`, `hero_config:AU`, `hero_config:default`
// can override the per-version fields: { b: {headline, text, button, css},
// c: {...}, d: {...} }. Updating KV changes the site instantly with no
// rebuild. When a key is missing or KV is unreachable, the in-code versions
// below are served, so the page never breaks.
//
// Client texts are used exactly as provided. Images are not versioned yet:
// every version keeps the current A images until the client's images land
// (then they are dropped into the KV config with no rebuild).

const A_HEADLINE =
  'What would an AI trading assistant <span>actually do</span> for you?';
const A_TEXT =
  'Most people never get a straight answer. Request a free call and a specialist will show you how AI trading tools work, what they cost and where the risks are. Then you decide, in your own time.';

export const DEFAULTS = {
  headline: A_HEADLINE,
  text: A_TEXT,
  imageA: '/vectorai360-img02-v2.png',
  imageB: '/vectorai360-img03-v1.png',
};

/* Version A: the page as it is now. */
const A_VERSION = {
  headline: A_HEADLINE,
  text: A_TEXT,
  button: 'Request your free call',
  formTitle: 'Request your free call',
  css: null,
};

/* GB texts (UK English) — also used for the default/global version. */
const GB_B = {
  headline: 'Thinking about an AI trading tool? Get the facts first.',
  text: 'A specialist explains how the tools work, what they cost and where the risks are, on a free call.',
  button: 'Book my free call',
};
const GB_C = {
  headline: 'Before you trust an AI with your money, ask these three questions.',
  text: 'We go through them with you on a free call. No obligation.',
  button: 'Get my free call',
};
const GB_D = {
  headline: 'AI trading, explained in plain English.',
  text: 'Fees, risks and how it works, from a specialist. You decide afterwards.',
  button: 'Call me back',
};

/* AU texts. */
const AU_B = {
  headline: 'AI trading tools: what to check before you start.',
  text: 'A free call with a specialist: how it works, the costs and the risks.',
  button: 'Book my free call',
};
const AU_C = {
  headline: 'Curious about AI trading? Start with a free call.',
  text: 'Ask anything. A specialist answers in plain English, with no obligation.',
  button: 'Yes, call me',
};
const AU_D = {
  headline: 'Know the risks before you trade with AI.',
  text: 'A specialist explains fees, risks and how the tools work. Free, no obligation.',
  button: 'Get my free call',
};

/* Colour themes. GB/default B reuses the page's own [data-v="b"] block
   (white, navy, green button), so it needs no injected CSS. */

/* GB/default C — dark green and cream. */
const GB_C_CSS = `
[data-v="c"] .navbar{background:rgba(15,61,44,.96);border-bottom-color:rgba(242,234,211,.14)}
[data-v="c"] .logo{color:#f2ead3}
[data-v="c"] .nav a.link{color:#d9e2d4}
[data-v="c"] .hero{background:radial-gradient(900px 500px at 85% -10%,#1d5a41,transparent 60%),linear-gradient(180deg,#0f3d2c,#0a2f21);color:#f2ead3}
[data-v="c"] .hero-sub,[data-v="c"] .badges{color:#d9e2d4}
[data-v="c"] .hero-title span{color:#7fd6a4}
[data-v="c"] .pill{color:#7fd6a4;background:rgba(127,214,164,.14);border-color:rgba(127,214,164,.35)}
[data-v="c"] .pill b{background:#7fd6a4}
[data-v="c"] .btn-primary{background:#f2ead3;color:#0f3d2c;box-shadow:0 10px 24px -10px rgba(242,234,211,.5)}
[data-v="c"] .btn-primary:hover{background:#e6dabd}
[data-v="c"] .btn-ghost{color:#f2ead3;border-color:rgba(242,234,211,.45)}
[data-v="c"] .btn-ghost:hover{border-color:#f2ead3}
[data-v="c"] .hero-form{border:1px solid rgba(242,234,211,.22)}
[data-v="c"] .cta-band{background:linear-gradient(180deg,#0f3d2c,#0a2f21);color:#f2ead3}
[data-v="c"] .cta-band .section-sub{color:#d9e2d4}
[data-v="c"] .mock{display:block;margin-top:22px}
[data-v="c"] .mock-img-b{display:block}`;

/* GB/default D — white and bright blue. */
const GB_D_CSS = `
[data-v="d"] .navbar{background:rgba(255,255,255,.96);border-bottom-color:var(--g200)}
[data-v="d"] .logo{color:var(--n900)}
[data-v="d"] .nav a.link{color:var(--g700)}
[data-v="d"] .hero{background:radial-gradient(900px 500px at 90% 0,#dbeafe,transparent 60%),linear-gradient(180deg,#f5f9ff,#fff);color:var(--n900)}
[data-v="d"] .hero-sub,[data-v="d"] .badges{color:var(--g700)}
[data-v="d"] .hero-title span{color:#2563eb}
[data-v="d"] .pill{color:#2563eb;background:rgba(37,99,235,.1);border-color:rgba(37,99,235,.3)}
[data-v="d"] .pill b{background:#2563eb}
[data-v="d"] .btn-primary{background:#2563eb;color:#fff;box-shadow:0 10px 24px -10px rgba(37,99,235,.7)}
[data-v="d"] .btn-primary:hover{background:#1d4ed8}
[data-v="d"] .btn-ghost{color:var(--n900);border-color:var(--g300)}
[data-v="d"] .hero-form{border:1px solid var(--g200);box-shadow:var(--sh-md)}
[data-v="d"] .cta-band{background:linear-gradient(180deg,var(--n900),var(--n950));color:#fff}
[data-v="d"] .mock{display:block;margin-top:22px}
[data-v="d"] .mock-img-b{display:block}`;

/* AU B — teal and sand, orange button. */
const AU_B_CSS = `
[data-country="AU"][data-v="b"] .navbar{background:rgba(14,111,106,.96);border-bottom-color:rgba(244,230,200,.14)}
[data-country="AU"][data-v="b"] .logo{color:#f4e6c8}
[data-country="AU"][data-v="b"] .nav a.link{color:#d8e9e4}
[data-country="AU"][data-v="b"] .hero{background:radial-gradient(900px 500px at 85% -10%,#0f8f86,transparent 60%),linear-gradient(180deg,#0e6f6a,#0a5552);color:#f4e6c8}
[data-country="AU"][data-v="b"] .hero-sub,[data-country="AU"][data-v="b"] .badges{color:#d8e9e4}
[data-country="AU"][data-v="b"] .hero-title span{color:#f0782a}
[data-country="AU"][data-v="b"] .pill{color:#f4b16a;background:rgba(240,120,42,.16);border-color:rgba(240,120,42,.4)}
[data-country="AU"][data-v="b"] .pill b{background:#f0782a}
[data-country="AU"][data-v="b"] .btn-primary{background:#f0782a;color:#fff;box-shadow:0 10px 24px -10px rgba(240,120,42,.7)}
[data-country="AU"][data-v="b"] .btn-primary:hover{background:#d9641c}
[data-country="AU"][data-v="b"] .btn-ghost{color:#f4e6c8;border-color:rgba(244,230,200,.45)}
[data-country="AU"][data-v="b"] .btn-ghost:hover{border-color:#f4e6c8}
[data-country="AU"][data-v="b"] .hero-form{border:1px solid rgba(244,230,200,.25)}
[data-country="AU"][data-v="b"] .cta-band{background:linear-gradient(180deg,#0e6f6a,#0a5552);color:#f4e6c8}
[data-country="AU"][data-v="b"] .cta-band .section-sub{color:#d8e9e4}`;

/* AU C — white and deep teal. */
const AU_C_CSS = `
[data-country="AU"][data-v="c"] .navbar{background:rgba(255,255,255,.96);border-bottom-color:var(--g200)}
[data-country="AU"][data-v="c"] .logo{color:#0f5e59}
[data-country="AU"][data-v="c"] .nav a.link{color:var(--g700)}
[data-country="AU"][data-v="c"] .hero{background:radial-gradient(900px 500px at 90% 0,#ccf0ec,transparent 60%),linear-gradient(180deg,#f4fbfa,#fff);color:#0f5e59}
[data-country="AU"][data-v="c"] .hero-sub,[data-country="AU"][data-v="c"] .badges{color:#3f6f6a}
[data-country="AU"][data-v="c"] .hero-title span{color:#0f5e59}
[data-country="AU"][data-v="c"] .pill{color:#0f5e59;background:rgba(15,94,89,.1);border-color:rgba(15,94,89,.3)}
[data-country="AU"][data-v="c"] .pill b{background:#0f5e59}
[data-country="AU"][data-v="c"] .btn-primary{background:#0f5e59;color:#fff;box-shadow:0 10px 24px -10px rgba(15,94,89,.7)}
[data-country="AU"][data-v="c"] .btn-primary:hover{background:#0b4a46}
[data-country="AU"][data-v="c"] .btn-ghost{color:#0f5e59;border-color:rgba(15,94,89,.4)}
[data-country="AU"][data-v="c"] .hero-form{border:1px solid var(--g200);box-shadow:var(--sh-md)}
[data-country="AU"][data-v="c"] .cta-band{background:linear-gradient(180deg,#0f5e59,#0b4a46);color:#fff}
[data-country="AU"][data-v="c"] .cta-band .section-sub{color:#d8e9e4}
[data-country="AU"][data-v="c"] .mock{display:block;margin-top:22px}
[data-country="AU"][data-v="c"] .mock-img-b{display:block}`;

/* AU D — dark navy and gold. */
const AU_D_CSS = `
[data-country="AU"][data-v="d"] .navbar{background:rgba(10,30,63,.96)}
[data-country="AU"][data-v="d"] .logo{color:#f5e3b8}
[data-country="AU"][data-v="d"] .nav a.link{color:#c9d5e8}
[data-country="AU"][data-v="d"] .hero{background:radial-gradient(1200px 600px at 85% -10%,#1a3a6b,transparent 60%),linear-gradient(180deg,#0a1e3f,#06132b);color:#fff}
[data-country="AU"][data-v="d"] .hero-title span{color:#e9b93f}
[data-country="AU"][data-v="d"] .pill{color:#e9b93f;background:rgba(233,185,63,.14);border-color:rgba(233,185,63,.35)}
[data-country="AU"][data-v="d"] .pill b{background:#e9b93f}
[data-country="AU"][data-v="d"] .btn-primary{background:#e9b93f;color:#06132b;box-shadow:0 10px 24px -10px rgba(233,185,63,.7)}
[data-country="AU"][data-v="d"] .btn-primary:hover{background:#d9a92f}
[data-country="AU"][data-v="d"] .cta-band{background:linear-gradient(180deg,#0a1e3f,#06132b);color:#fff}
[data-country="AU"][data-v="d"] .mock{display:block;margin-top:22px}
[data-country="AU"][data-v="d"] .mock-img-b{display:block}`;

/* Version sets per country group. */
const GB_SET = {
  b: { ...GB_B, formTitle: GB_B.button, css: null },
  c: { ...GB_C, formTitle: GB_C.button, css: GB_C_CSS },
  d: { ...GB_D, formTitle: GB_D.button, css: GB_D_CSS },
};
const AU_SET = {
  b: { ...AU_B, formTitle: AU_B.button, css: AU_B_CSS },
  c: { ...AU_C, formTitle: AU_C.button, css: AU_C_CSS },
  d: { ...AU_D, formTitle: AU_D.button, css: AU_D_CSS },
};

const BUILT_IN = {
  GB: GB_SET,
  AU: AU_SET,
  default: GB_SET,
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

function cleanVersion(v) {
  if (!v || typeof v !== 'object') return null;
  const headline = typeof v.headline === 'string' && v.headline.trim() ? v.headline : null;
  const text = typeof v.text === 'string' && v.text.trim() ? v.text : null;
  const button = typeof v.button === 'string' && v.button.trim() ? v.button : null;
  const formTitle = typeof v.formTitle === 'string' && v.formTitle.trim() ? v.formTitle : button;
  const css = typeof v.css === 'string' ? v.css : null;
  return { headline, text, button, formTitle, css };
}

/** The A/B/C/D version map for a country group, KV override merged per version. */
export async function getCountryVersions(country) {
  const base = BUILT_IN[country] || BUILT_IN.default;
  const override = await kvGet('hero_config:' + country);
  const merged = {
    a: A_VERSION,
    b: { ...base.b },
    c: { ...base.c },
    d: { ...base.d },
  };
  if (override && typeof override === 'object') {
    for (const k of ['b', 'c', 'd']) {
      const ov = cleanVersion(override[k]);
      if (ov) {
        merged[k] = {
          headline: ov.headline || merged[k].headline,
          text: ov.text || merged[k].text,
          button: ov.button || merged[k].button,
          formTitle: ov.formTitle || merged[k].formTitle,
          css: ov.css !== null ? ov.css : merged[k].css,
        };
      }
    }
  }
  return merged;
}

/** JSON-safe payload for the page: a/b/c/d content without the css. */
export function versionPayload(versions) {
  const out = {};
  for (const k of ['a', 'b', 'c', 'd']) {
    const v = versions[k];
    out[k] = { headline: v.headline, text: v.text, button: v.button, formTitle: v.formTitle };
  }
  return out;
}

/** Combined colour CSS for the country's versions (injected after the page CSS). */
export function versionCss(versions) {
  const parts = ['b', 'c', 'd'].map((k) => versions[k].css).filter(Boolean);
  return parts.join('\n');
}
