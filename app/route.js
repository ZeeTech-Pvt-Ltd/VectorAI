import { readFile } from "node:fs/promises";
import path from "node:path";
import { abVariantSetCookie } from "../lib/ab-assign";
import {
  countryFromRequest,
  getCountryVersions,
  versionPayload,
  versionCss,
} from "../lib/country-config";

// Main homepage: serves content/v3-landing.html byte-for-byte at / (the
// VectorAI360 v3 page). New visitors are assigned an A/B/C/D variant by
// strict alternation (server-side counter + 90-day cookie, 25/25/25/25).
// The page renders version A content server-side; the client swaps in the
// visitor's version (headline, text, buttons, form titles and colours)
// from the injected V360_VERSIONS map once the variant is known.
export const dynamic = "force-dynamic";

export async function GET(request) {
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
  // Expose the country to the page (used for country-wise offer names).
  out = out.replace(
    /<html lang="en">/,
    `<html lang="en" data-country="${country}">`
  );
  // Server-rendered copy stays version A (the control); the client applies
  // the visitor's version after the variant is known.
  out = out.replace(
    /(<h1 class="hero-title" data-copy="h1">)[\s\S]*?(<\/h1>)/,
    (m, open, close) => open + versions.a.headline + close
  );
  out = out.replace(
    /(<p class="hero-sub" data-copy="sub">)[\s\S]*?(<\/p>)/,
    (m, open, close) => open + versions.a.text + close
  );
  // Per-version content map + colour overrides, injected after the page CSS
  // so the same selectors win the cascade.
  out = out.replace(
    "</head>",
    `<script>window.V360_VERSIONS=${payload};</script>${
      css ? `<style id="v360-version-css">${css}</style>` : ""
    }</head>`
  );

  return new Response(out, { headers });
}
