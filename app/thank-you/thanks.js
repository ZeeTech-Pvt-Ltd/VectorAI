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
          font-family: "Inter", "Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif;
        }
        .thanks-btn { transition: background .15s; }
        .thanks-btn:hover { background: #2fb862 !important; }
      `}</style>
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 20px",
          textAlign: "center",
        }}
      >
        <a
          href="/"
          aria-label="VectorAI360 home"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            textDecoration: "none",
            marginBottom: "28px",
          }}
        >
          <span
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "9px",
              background: "#41d375",
              display: "grid",
              placeItems: "center",
            }}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M3 17l6-6 4 4 8-8"
                stroke="#06132b"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span style={{ fontWeight: 800, fontSize: "19px", color: "#0a1e3f" }}>
            VectorAI360
          </span>
        </a>

        <div
          style={{
            background: "#fff",
            border: "1px solid #e2e9f1",
            borderRadius: "26px",
            padding: "44px 40px",
            maxWidth: "560px",
            width: "100%",
            boxShadow: "0 20px 50px rgba(6,19,43,.16)",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "50%",
              background: "rgba(65,211,117,.14)",
              display: "grid",
              placeItems: "center",
              margin: "0 auto 18px",
            }}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M5 12.5l4 4 10-10"
                stroke="#2fb862"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h1
            style={{
              margin: "0 0 10px",
              fontSize: "30px",
              fontWeight: 800,
              letterSpacing: "-.02em",
              color: "#12203a",
            }}
          >
            {t.title}
          </h1>
          <p
            style={{
              margin: "0 0 26px",
              fontSize: "16.5px",
              lineHeight: 1.6,
              color: "#3b4a5f",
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
              fontSize: "16px",
              textDecoration: "none",
              borderRadius: "12px",
              padding: "15px 40px",
              boxShadow: "0 10px 24px -10px rgba(65,211,117,.8)",
            }}
          >
            {t.back}
          </a>
        </div>

        <p
          style={{
            margin: "22px 0 0",
            fontSize: "12.5px",
            color: "#6b7c93",
            maxWidth: "560px",
          }}
        >
          Trading involves risk. You can lose some or all of the money you put in.
        </p>
      </div>
    </>
  );
}
