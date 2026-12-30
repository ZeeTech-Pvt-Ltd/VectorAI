import { buildPageResponse } from "../../lib/page-assemble";
import { langFromRequest } from "../../lib/lang";

// Legacy alias of the homepage: same page, canonicalised to /.
export const dynamic = "force-dynamic";

export async function GET(request) {
  const lang = langFromRequest(request);
  return buildPageResponse(request, { lang, canonicalLang: "en" });
}
