import { readFile } from "node:fs/promises";
import path from "node:path";
import { abVariantSetCookie } from "../../lib/ab-assign";
import { countryFromRequest, getCountryConfig } from "../../lib/country-config";

// Serves content/v3-landing.html byte-for-byte at /v3 (VectorAI360 v3 page).
// Same A/B strict-alternation assignment and country-based hero injection
// as the homepage route.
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
  const conf = await getCountryConfig(country);

  let out = html;
  out = out.replace(
    /<html lang="en">/,
    `<html lang="en" data-country="${country}">`
  );
  out = out.replace(
    /(<h1 class="hero-title" data-copy="h1">)[\s\S]*?(<\/h1>)/,
    (m, open, close) => open + conf.headline + close
  );
  out = out.replace(
    /(<p class="hero-sub" data-copy="sub">)[\s\S]*?(<\/p>)/,
    (m, open, close) => open + conf.text + close
  );
  out = out.replace(
    /src="\/vectorai360-img02-v2\.png"/,
    `src="${conf.imageA}"`
  );
  out = out.replace(
    /src="\/vectorai360-img03-v1\.png"/,
    `src="${conf.imageB}"`
  );
  if (conf.colors && typeof conf.colors.css === "string" && conf.colors.css.trim()) {
    out = out.replace(
      "</head>",
      `<style id="country-colors">${conf.colors.css}</style></head>`
    );
  }

  return new Response(out, { headers });
}
