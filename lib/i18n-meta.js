// Per-language <title> and meta description for server-rendered heads.
// Keep in sync with the TITLES/DESCRIPTIONS in public/v360-i18n.js
// (server-side here so crawlers and social previews see the right language
// without running the page's JavaScript).

const META = {
  en: {
    title: 'VectorAI360 · AI trading, explained in a free call',
    description:
      'Curious what an AI trading assistant would actually do? Request a free, no-obligation call and a specialist will walk you through it, costs and risks included. Trading involves risk.',
    locale: 'en_GB',
  },
  nl: {
    title: 'VectorAI360 · AI-handelen, uitgelegd in een gratis gesprek',
    description:
      'Benieuwd wat een AI-handelsassistent echt doet? Vraag een gratis, vrijblijvend gesprek aan en een specialist legt u alles uit, inclusief kosten en risico’s. Handelen brengt risico met zich mee.',
    locale: 'nl_NL',
  },
  fr: {
    title: 'VectorAI360 · Le trading par IA, expliqué lors d’un appel gratuit',
    description:
      'Curieux de savoir ce qu’un assistant de trading par IA ferait vraiment ? Demandez un appel gratuit et sans engagement : un spécialiste vous explique tout, coûts et risques compris. Le trading comporte des risques.',
    locale: 'fr_FR',
  },
  es: {
    title: 'VectorAI360 · El trading con IA, explicado en una llamada gratuita',
    description:
      '¿Siente curiosidad por lo que haría realmente un asistente de trading con IA? Solicite una llamada gratuita y sin compromiso: un especialista se lo explica todo, costes y riesgos incluidos. Operar conlleva riesgo.',
    locale: 'es_ES',
  },
  it: {
    title: 'VectorAI360 · Il trading con IA, spiegato in una chiamata gratuita',
    description:
      'Curioso di sapere cosa farebbe davvero un assistente di trading con IA? Richiedi una chiamata gratuita e senza impegno: uno specialista ti spiega tutto, costi e rischi inclusi. Il trading comporta dei rischi.',
    locale: 'it_IT',
  },
  ja: {
    title: 'VectorAI360 · 無料通話でわかるAIトレード',
    description:
      'AIトレードアシスタントが実際に何をするのか知りたいですか？無料・無義務の通話を申し込めば、スペシャリストが費用とリスクを含めてすべて説明します。取引にはリスクが伴います。',
    locale: 'ja_JP',
  },
  pt: {
    title: 'VectorAI360 · Trading com IA, explicado numa chamada gratuita',
    description:
      'Curioso sobre o que um assistente de trading com IA faria realmente? Peça uma chamada gratuita e sem compromisso: um especialista explica tudo, incluindo custos e riscos. Negociar envolve risco.',
    locale: 'pt_PT',
  },
};

export function metaForLang(lang) {
  return META[lang] || META.en;
}
