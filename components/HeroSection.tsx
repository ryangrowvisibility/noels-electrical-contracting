"use client";

import { useEffect, useRef } from "react";

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(18px)";
    const timer = setTimeout(() => {
      el.style.transition = "opacity 700ms cubic-bezier(0.23, 1, 0.32, 1), transform 700ms cubic-bezier(0.23, 1, 0.32, 1)";
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }, 80);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      ref={ref}
      style={{
        paddingTop: "120px",
        paddingBottom: "80px",
        backgroundColor: "oklch(0.98 0.006 85)",
        position: "relative",
        overflow: "hidden",
        fontFamily: "'Nunito Sans', sans-serif",
      }}
      aria-label="Hero"
    >
      {/* Background decorative year mark */}
      <div
        style={{
          position: "absolute",
          right: "-20px",
          bottom: "-40px",
          fontFamily: "'Petrona', serif",
          fontSize: "clamp(200px, 28vw, 360px)",
          fontWeight: 800,
          color: "oklch(0.22 0.050 237 / 0.04)",
          lineHeight: 1,
          pointerEvents: "none",
          userSelect: "none",
          letterSpacing: "-0.06em",
        }}
        aria-hidden="true"
      >
        21
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "52px", alignItems: "center" }} className="lg:grid-cols-[1.1fr_380px]">

          {/* Left: copy */}
          <div>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              backgroundColor: "oklch(0.92 0.036 72)",
              color: "oklch(0.38 0.090 55)",
              padding: "6px 14px",
              borderRadius: "100px",
              fontSize: "12px",
              fontFamily: "'Nunito Sans', sans-serif",
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              marginBottom: "24px",
            }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0z" />
              </svg>
              Modesto, CA · Est. 2005
            </div>

            <h1
              style={{
                fontFamily: "'Petrona', serif",
                fontSize: "clamp(38px, 5.5vw, 68px)",
                fontWeight: 800,
                lineHeight: 1.06,
                letterSpacing: "-0.025em",
                color: "oklch(0.22 0.050 237)",
                marginBottom: "18px",
              }}
            >
              21 Years.<br />
              <em style={{ fontStyle: "italic", color: "oklch(0.62 0.130 55)" }}>Every Job</em><br />
              Done Right.
            </h1>

            <p style={{
              fontSize: "18px",
              lineHeight: 1.7,
              color: "oklch(0.44 0.030 237)",
              maxWidth: "540px",
              marginBottom: "36px",
            }}>
              Noel St John Christy and his team have served Modesto and Stanislaus County since 2005 — residential, commercial, and agricultural electrical work done with meticulous attention to detail. They do it right the first time.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginBottom: "48px" }}>
              <a
                href="tel:2092361030"
                style={{
                  backgroundColor: "oklch(0.24 0.050 237)",
                  color: "oklch(0.98 0.006 85)",
                  padding: "14px 28px",
                  borderRadius: "7px",
                  textDecoration: "none",
                  fontSize: "16px",
                  fontFamily: "'Nunito Sans', sans-serif",
                  fontWeight: 700,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  transition: "all 160ms ease-out",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "oklch(0.32 0.048 237)")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "oklch(0.24 0.050 237)")}
                onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
                onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.14 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.05 2.69h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L7.09 10.1a16 16 0 0 0 6.29 6.29l1.41-1.41a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                (209) 236-1030
              </a>
              <a
                href="#services"
                style={{
                  backgroundColor: "transparent",
                  color: "oklch(0.22 0.050 237)",
                  padding: "14px 28px",
                  borderRadius: "7px",
                  textDecoration: "none",
                  fontSize: "16px",
                  fontFamily: "'Nunito Sans', sans-serif",
                  fontWeight: 600,
                  border: "2px solid oklch(0.88 0.014 85)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  transition: "all 160ms ease-out",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = "oklch(0.62 0.130 55)")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "oklch(0.88 0.014 85)")}
              >
                View Services
              </a>
            </div>

            {/* Trust bar */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
              {[
                { value: "5.0★", label: "Rating" },
                { value: "CSLB", label: "#862873" },
                { value: "Mon–Fri", label: "7am–4pm" },
                { value: "Res · Com · Ag", label: "All Markets" },
              ].map((item) => (
                <div key={item.label} style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontFamily: "'Petrona', serif", fontWeight: 700, fontSize: "15px", color: "oklch(0.22 0.050 237)" }}>{item.value}</span>
                  <span style={{ fontSize: "11px", fontFamily: "'Nunito Sans', sans-serif", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "oklch(0.62 0.130 55)" }}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: quote card */}
          <div>
            <div style={{
              backgroundColor: "oklch(0.24 0.050 237)",
              borderRadius: "14px",
              padding: "36px",
              position: "relative",
            }}>
              <svg width="32" height="24" viewBox="0 0 32 24" fill="oklch(0.62 0.130 55 / 0.5)" style={{ marginBottom: "16px" }} aria-hidden="true">
                <path d="M0 24V14.4C0 10.56 0.96 7.28 2.88 4.56 4.8 1.84 7.68 0 11.52 0v3.36c-2.24 0.48-3.92 1.52-5.04 3.12C5.36 8.08 4.8 9.92 4.8 12H9.6V24H0zm17.6 0V14.4c0-3.84 0.96-7.12 2.88-9.84C22.4 1.84 25.28 0 29.12 0v3.36c-2.24 0.48-3.92 1.52-5.04 3.12-1.12 1.6-1.68 3.44-1.68 5.52h4.8V24H17.6z" />
              </svg>

              <p style={{
                fontFamily: "'Petrona', serif",
                fontSize: "16px",
                fontStyle: "italic",
                lineHeight: 1.75,
                color: "oklch(0.88 0.010 85)",
                marginBottom: "24px",
              }}>
                After getting four different quotes, I chose Noel&rsquo;s because they were simply the most personable and honest. They showed up, did exactly what they said they would, and the work was impeccable.
              </p>

              <div style={{ display: "flex", gap: "3px", marginBottom: "16px" }}>
                {[1,2,3,4,5].map(s => (
                  <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="oklch(0.62 0.130 55)" aria-hidden="true">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              <div style={{ height: "1px", backgroundColor: "oklch(0.35 0.040 237)", marginBottom: "20px" }} />

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <div style={{ fontFamily: "'Petrona', serif", fontWeight: 800, fontSize: "32px", color: "oklch(0.62 0.130 55)", lineHeight: 1 }}>21</div>
                  <div style={{ fontSize: "12px", color: "oklch(0.65 0.020 237)", marginTop: "4px", lineHeight: 1.4 }}>Years in<br />Business</div>
                </div>
                <div>
                  <div style={{ fontFamily: "'Petrona', serif", fontWeight: 800, fontSize: "32px", color: "oklch(0.62 0.130 55)", lineHeight: 1 }}>3</div>
                  <div style={{ fontSize: "12px", color: "oklch(0.65 0.020 237)", marginTop: "4px", lineHeight: 1.4 }}>Markets<br />Served</div>
                </div>
              </div>
            </div>

            <div style={{
              marginTop: "16px",
              backgroundColor: "oklch(0.92 0.036 72)",
              borderRadius: "10px",
              padding: "18px 22px",
              display: "flex",
              gap: "12px",
              alignItems: "center",
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="oklch(0.38 0.090 55)" strokeWidth="2.5" style={{ flexShrink: 0 }} aria-hidden="true">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <div>
                <div style={{ fontFamily: "'Petrona', serif", fontWeight: 700, fontSize: "14px", color: "oklch(0.28 0.060 237)" }}>CSLB #862873</div>
                <div style={{ fontSize: "12px", color: "oklch(0.44 0.030 237)" }}>Licensed Electrical Contractor · CA</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
