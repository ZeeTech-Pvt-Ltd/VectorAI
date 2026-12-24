import { readFile } from "node:fs/promises";
import path from "node:path";
import { abVariantSetCookie } from "../../lib/ab-assign";
import {
  countryFromRequest,
  getCountryVersions,
  versionPayload,
  versionCss,
} from "../../lib/country-config";

// Serves content/v3-landing.html byte-for-byte at /v3 (VectorAI360 v3 page).
// Same A/B/C/D strict-alternation assignment (25/25/25/25) and version
// injection as the homepage route.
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
  out = out.replace(
    /<html lang="en">/,
    `<html lang="en" data-country="${country}">`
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
