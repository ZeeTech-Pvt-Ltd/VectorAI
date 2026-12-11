"use client";

import { useEffect, useState } from "react";
import { langForCountry, LANG_BY_COUNTRY, THANKS } from "../../content/i18n";

export default function Thanks({ lang: serverLang, country: serverCountry }) {
  const [state, setState] = useState({
    lang: serverLang,
    country: serverCountry,
  });

  useEffect(() => {
    document.documentElement.lang = state.lang;

    // Dev/localhost fallback: no server geo headers, so resolve the country
    // client-side unless it was forced via ?country= / ?lang=.
    if (serverCountry !== "GB") return;
    if (/[?&](country|lang)=/.test(window.location.search)) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("https://ipwho.is/");
        const data = await res.json();
        const cc = String(data?.country_code || "").toUpperCase();
        if (!cancelled && cc.length === 2 && LANG_BY_COUNTRY[cc] && cc !== "GB") {
          setState({ lang: langForCountry(cc), country: cc });
        }
      } catch {
        /* offline — keep the English default */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [serverCountry, state.lang]);

  useEffect(() => {
    // Keep the <head> in sync with the language applied to the page.
    document.documentElement.lang = state.lang;
    const t = THANKS[state.lang] || THANKS.en;
    document.title = t.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t.body);
  }, [state.lang]);

  const t = THANKS[state.lang] || THANKS.en;

  return (
    <>
      <style>{`
        body {
          background: radial-gradient(900px 500px at 90% 0, #e6f7ee, transparent 60%),
            linear-gradient(180deg, #f5f9ff, #fff);
          color: #12203a;
        }
        .thanks-btn { transition: background .15s; }
        .thanks-btn:hover { background: #2fb862 !important; }
      `}</style>
      <div
        className="container"
        style={{ maxWidth: "700px", padding: "100px 15px", textAlign: "center" }}
      >
        <h1 className="title" style={{ fontSize: "44px", marginBottom: "24px", color: "#12203a" }}>
          {t.title}
        </h1>
        <p
          style={{
            fontSize: "18px",
            lineHeight: 1.6,
            color: "#3b4a5f",
            marginBottom: "36px",
          }}
        >
          {t.body}
        </p>
        <a
          href="/"
          className="thanks-btn"
          style={{
            display: "inline-block",
            background: "#41d375",
            color: "#06132b",
            fontWeight: 700,
            fontSize: "18px",
            textTransform: "uppercase",
            textDecoration: "none",
            borderRadius: "12px",
            padding: "18px 48px",
            boxShadow: "0 10px 24px -10px rgba(65,211,117,.8)",
          }}
        >
          {t.back}
        </a>
      </div>
    </>
  );
}
