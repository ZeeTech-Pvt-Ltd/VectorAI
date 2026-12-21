import { readFile } from "node:fs/promises";
import path from "node:path";
import { abVariantSetCookie } from "../lib/ab-assign";
import { countryFromRequest, getCountryConfig } from "../lib/country-config";

// Main homepage: serves content/v3-landing.html byte-for-byte at / (the
// VectorAI360 v3 page). New visitors are assigned an A/B variant by
// strict alternation (server-side counter + 90-day cookie). Country-based
// hero content (GB / AU / default) is injected per request: headline,
// text, hero images and optional color overrides, with no rebuild needed.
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
  // Expose the country to the page (used for country-wise offer names).
  out = out.replace(
    /<html lang="en">/,
    `<html lang="en" data-country="${country}">`
  );
  // Headline (keeps the accent <span> when the config provides one).
  out = out.replace(
    /(<h1 class="hero-title" data-copy="h1">)[\s\S]*?(<\/h1>)/,
    (m, open, close) => open + conf.headline + close
  );
  // Main hero text.
  out = out.replace(
    /(<p class="hero-sub" data-copy="sub">)[\s\S]*?(<\/p>)/,
    (m, open, close) => open + conf.text + close
  );
  // Hero images per A/B variant.
  out = out.replace(
    /src="\/vectorai360-img02-v2\.png"/,
    `src="${conf.imageA}"`
  );
  out = out.replace(
    /src="\/vectorai360-img03-v1\.png"/,
    `src="${conf.imageB}"`
  );
  // Optional country color overrides (injected after the page CSS so the
  // same selectors win the cascade without touching the page's styles).
  if (conf.colors && typeof conf.colors.css === "string" && conf.colors.css.trim()) {
    out = out.replace(
      "</head>",
      `<style id="country-colors">${conf.colors.css}</style></head>`
    );
  }

  return new Response(out, { headers });
}
