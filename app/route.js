import { buildPageResponse } from "../lib/page-assemble";
import { langFromRequest } from "../lib/lang";

// Main homepage (English): serves the v3 page at / with language detection
// (?lang= > cookie > IP country) and the full canonical/hreflang set.
export const dynamic = "force-dynamic";

export async function GET(request) {
  const lang = langFromRequest(request);
  return buildPageResponse(request, { lang, canonicalLang: "en" });
}
