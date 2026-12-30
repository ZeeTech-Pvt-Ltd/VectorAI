import { readFile } from "node:fs/promises";
import path from "node:path";
import { abVariantSetCookie } from "./ab-assign";
import { metaForLang } from "./i18n-meta";
import {
  countryFromRequest,
  getCountryVersions,
  versionPayload,
  versionCss,
} from "./country-config";

const LANGS = ["en", "nl", "fr", "es", "it", "ja", "pt"];
const BASE = "https://vectorai360.com";

/* Canonical + hreflang block for a language folder. English lives at /,
   the other languages at /<lang>/. This tells Google each language is its
   own page, not a duplicate. */
function seoBlock(lang) {
  const canon = BASE + (lang === "en" ? "/" : `/${lang}/`);
  const lines = [`<link rel="canonical" href="${canon}">`];
  for (const l of LANGS) {
    const href = BASE + (l === "en" ? "/" : `/${l}/`);
    lines.push(`<link rel="alternate" hreflang="${l}" href="${href}">`);
  }
  lines.push(`<link rel="alternate" hreflang="x-default" href="${BASE}/">`);
  return lines.join("\n");
}

/* Assembles the v3 page for a request: language, country, A/B assignment,
   version content + CSS, and the canonical/hreflang head block. */
export async function buildPageResponse(request, { lang, canonicalLang }) {
  const html = await readFile(
    path.join(process.cwd(), "content", "v3-landing.html"),
    "utf8"
  );
  const setCookie = await abVariantSetCookie(request);
  const headers = { "content-type": "text/html; charset=utf-8" };
  if (setCookie) headers["set-cookie"] = setCookie;

  const country = countryFromRequest(request);
  const versions = await getCountryVersions(country);
  const payload = JSON.stringify(versionPayload(versions));
  const css = versionCss(versions).trim();

  let out = html;
  out = out.replace(
    /<html lang="en">/,
    `<html lang="${lang}" data-lang="${lang}" data-country="${country}">`
  );
  // Replace the page's baked-in canonical with the per-language SEO block.
  out = out.replace(
    /<link rel="canonical" href="[^"]*">/,
    seoBlock(canonicalLang)
  );
  // Server-side translated title/description + OG/Twitter tags so crawlers
  // and WhatsApp/Google previews see the language of the folder.
  const meta = metaForLang(lang);
  const ogUrl = BASE + (canonicalLang === "en" ? "/" : `/${canonicalLang}/`);
  out = out.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${meta.title}</title>`
  );
  out = out.replace(
    /<meta name="description" content="[^"]*">/,
    `<meta name="description" content="${meta.description}">`
  );
  out = out.replace(
    "</head>",
    `<meta property="og:type" content="website">
<meta property="og:site_name" content="VectorAI360">
<meta property="og:title" content="${meta.title}">
<meta property="og:description" content="${meta.description}">
<meta property="og:url" content="${ogUrl}">
<meta property="og:locale" content="${meta.locale}">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${meta.title}">
<meta name="twitter:description" content="${meta.description}">
</head>`
  );
  out = out.replace(
    /(<h1 class="hero-title" data-copy="h1">)[\s\S]*?(<\/h1>)/,
    (m, open, close) => open + versions.a.headline + close
  );
  out = out.replace(
    /(<p class="hero-sub" data-copy="sub">)[\s\S]*?(<\/p>)/,
    (m, open, close) => open + versions.a.text + close
  );
  out = out.replace(
    "</head>",
    `<script>window.V360_VERSIONS=${payload};</script>${
      css ? `<style id="v360-version-css">${css}</style>` : ""
    }</head>`
  );

  return new Response(out, { headers });
}
