// Visitor language for the v3 page: en, nl, fr, es, it, ja, pt.
// Order: ?lang= override, then the v360_lang cookie (set by the language
// switcher), then the visitor's country from the Vercel IP header, else en.

const LANGS = ["en", "nl", "fr", "es", "it", "ja", "pt"];

const COUNTRY_TO_LANG = {
  NL: "nl", BE: "nl", SR: "nl",
  FR: "fr", MC: "fr", LU: "fr", CI: "fr", SN: "fr", CM: "fr", MA: "fr",
  TN: "fr", DZ: "fr", BF: "fr", ML: "fr", NE: "fr", TG: "fr", BJ: "fr",
  GA: "fr", CG: "fr", CD: "fr",
  ES: "es", MX: "es", AR: "es", CO: "es", CL: "es", PE: "es", VE: "es",
  UY: "es", EC: "es", BO: "es", PY: "es", DO: "es", GT: "es", CR: "es",
  PA: "es", SV: "es", NI: "es", HN: "es", CU: "es",
  IT: "it", SM: "it", VA: "it",
  JP: "ja",
  PT: "pt", BR: "pt", AO: "pt", MZ: "pt",
};

export function langFromRequest(request) {
  try {
    const url = new URL(request.url);
    const q = String(url.searchParams.get("lang") || "").toLowerCase();
    if (LANGS.includes(q)) return q;
  } catch {
    /* fall through to cookie / IP header */
  }
  const cookie = request.headers.get("cookie") || "";
  const cm = /(?:^|;\s*)v360_lang=([a-z]{2})(?:;|$)/.exec(cookie);
  if (cm && LANGS.includes(cm[1])) return cm[1];
  const ip = String(request.headers.get("x-vercel-ip-country") || "").toUpperCase();
  return COUNTRY_TO_LANG[ip] || "en";
}
