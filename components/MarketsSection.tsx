"use client";

import { useEffect, useRef } from "react";

const markets = [
  {
    title: "Residential",
    desc: "Panel upgrades, outlets, solar, LED lighting, spa disconnects, and complete home electrical. Serving homeowners in Modesto and Stanislaus County since 2005.",
    icon: "home",
    accent: "oklch(0.62 0.130 55)",
    bg: "oklch(0.92 0.036 72)",
  },
  {
    title: "Commercial",
    desc: "Office and commercial building electrical — inspections, code compliance, service upgrades, and new construction wiring for businesses throughout the region.",
    icon: "building",
    accent: "oklch(0.44 0.080 237)",
    bg: "oklch(0.93 0.016 237)",
  },
  {
    title: "Agricultural",
    desc: "Wiring for agricultural pump stations, variable frequency drives (VFDs), and irrigation system controls. One of the few electrical contractors with real ag experience.",
    icon: "field",
    accent: "oklch(0.45 0.120 148)",
    bg: "oklch(0.92 0.040 148)",
  },
];

const marketIcons: Record<string, React.ReactNode> = {
  home: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="M9 22V12h6v10" />
    </svg>
  ),
  building: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="2" width="16" height="20" rx="1" />
      <path d="M9 22v-4h6v4M8 7h.01M12 7h.01M16 7h.01M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01" />
    </svg>
  ),
  field: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22V12M2 12c0-5.52 4.48-10 10-10s10 4.48 10 10" />
      <path d="M12 12c-2 0-4-1.5-4-4 0 2.5 1.5 5.5 4 5.5S16 10.5 16 8c0 2.5-2 4-4 4z" />
      <path d="M6 22h12" />
    </svg>
  ),
};

export default function MarketsSection() {
  const refs = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)];

  useEffect(() => {
    refs.forEach((ref, i) => {
      const el = ref.current;
      if (!el) return;
      el.style.opacity = "0";
      el.style.transform = "translateY(20px)";
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              el.style.transition = "opacity 500ms cubic-bezier(0.23, 1, 0.32, 1), transform 500ms cubic-bezier(0.23, 1, 0.32, 1)";
              el.style.opacity = "1";
              el.style.transform = "translateY(0)";
            }, i * 80);
            observer.disconnect();
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section
      style={{
        padding: "72px 0",
        backgroundColor: "oklch(0.94 0.010 85)",
        fontFamily: "'Nunito Sans', sans-serif",
      }}
      aria-labelledby="markets-heading"
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ marginBottom: "44px" }}>
          <div style={{
            fontSize: "12px",
            fontFamily: "'Nunito Sans', sans-serif",
            fontWeight: 700,
            letterSpacing: "0.10em",
            textTransform: "uppercase",
            color: "oklch(0.62 0.130 55)",
            marginBottom: "10px",
          }}>
            Who We Serve
          </div>
          <h2
            id="markets-heading"
            style={{
              fontFamily: "'Petrona', serif",
              fontSize: "clamp(26px, 3.5vw, 38px)",
              fontWeight: 700,
              color: "oklch(0.22 0.050 237)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            Residential. Commercial. Agricultural.
          </h2>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
        }}>
          {markets.map((market, i) => (
            <div
              key={market.title}
              ref={refs[i]}
              style={{
                backgroundColor: "oklch(0.995 0.002 85)",
                border: "1px solid oklch(0.88 0.014 85)",
                borderRadius: "12px",
                padding: "32px",
              }}
            >
              <div style={{
                width: "52px",
                height: "52px",
                backgroundColor: market.bg,
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: market.accent,
                marginBottom: "18px",
              }}>
                {marketIcons[market.icon]}
              </div>
              <h3 style={{
                fontFamily: "'Petrona', serif",
                fontSize: "20px",
                fontWeight: 700,
                color: "oklch(0.22 0.050 237)",
                marginBottom: "10px",
              }}>
                {market.title}
              </h3>
              <p style={{
                fontSize: "15px",
                lineHeight: 1.7,
                color: "oklch(0.44 0.030 237)",
                margin: 0,
              }}>
                {market.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
