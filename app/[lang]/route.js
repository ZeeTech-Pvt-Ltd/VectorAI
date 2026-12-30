import { buildPageResponse } from "../../lib/page-assemble";

// Language folders: /nl/, /fr/, /es/, /it/, /ja/, /pt/ serve the same page
// in that language (the URL decides the language, not the visitor's IP).
export const dynamic = "force-dynamic";

const LANGS = ["en", "nl", "fr", "es", "it", "ja", "pt"];

export async function GET(request, { params }) {
  const { lang } = await params;
  if (!LANGS.includes(lang)) {
    return new Response("Not found", { status: 404 });
  }
  return buildPageResponse(request, { lang, canonicalLang: lang });
}
