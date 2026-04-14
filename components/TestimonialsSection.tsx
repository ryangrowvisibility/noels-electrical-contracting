"use client";

import { useEffect, useRef } from "react";

const testimonials = [
  {
    quote: "I lost power and heat in the middle of winter when a rare old-style fuse burned out. Noel tracked down the obscure component, adapted it to fit, and had the power back on the same day. That kind of resourcefulness is everything.",
    context: "Emergency power restoration",
  },
  {
    quote: "Noel and Chris are literally the best electricians I've ever worked with. Detail-oriented, meticulous on every project, clean jobsite every time. They never rush and they never cut corners.",
    context: "Multiple complex projects",
  },
  {
    quote: "I got four quotes. I chose Noel's because they were simply the most personable and honest. When the work was done, it was impeccable. I won't call anyone else.",
    context: "Residential electrical project",
  },
];

export default function TestimonialsSection() {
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
      id="reviews"
      style={{
        padding: "80px 0",
        backgroundColor: "oklch(0.98 0.006 85)",
        fontFamily: "'Nunito Sans', sans-serif",
      }}
      aria-labelledby="reviews-heading"
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ marginBottom: "48px" }}>
          <div style={{
            fontSize: "12px",
            fontFamily: "'Nunito Sans', sans-serif",
            fontWeight: 700,
            letterSpacing: "0.10em",
            textTransform: "uppercase",
            color: "oklch(0.62 0.130 55)",
            marginBottom: "10px",
          }}>
            What Customers Say
          </div>
          <h2
            id="reviews-heading"
            style={{
              fontFamily: "'Petrona', serif",
              fontSize: "clamp(26px, 3.5vw, 38px)",
              fontWeight: 700,
              color: "oklch(0.22 0.050 237)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              marginBottom: "8px",
            }}
          >
            5.0 Stars · 6 Reviews
          </h2>
          <p style={{ fontSize: "16px", color: "oklch(0.44 0.030 237)" }}>
            Every review, five stars. Here&rsquo;s what customers say about Noel and Chris.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
        }}>
          {testimonials.map((t, i) => (
            <div
              key={i}
              ref={refs[i]}
              style={{
                backgroundColor: "oklch(0.995 0.002 85)",
                border: "1px solid oklch(0.88 0.014 85)",
                borderRadius: "12px",
                padding: "30px",
              }}
            >
              <div style={{ display: "flex", gap: "2px", marginBottom: "16px" }}>
                {[1,2,3,4,5].map(s => (
                  <svg key={s} width="15" height="15" viewBox="0 0 24 24" fill="oklch(0.62 0.130 55)" aria-hidden="true">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              <p style={{
                fontFamily: "'Petrona', serif",
                fontSize: "15px",
                lineHeight: 1.75,
                fontStyle: "italic",
                color: "oklch(0.32 0.042 237)",
                marginBottom: "20px",
              }}>
                &ldquo;{t.quote}&rdquo;
              </p>

              <div style={{
                display: "inline-block",
                backgroundColor: "oklch(0.92 0.036 72)",
                color: "oklch(0.38 0.090 55)",
                padding: "4px 10px",
                borderRadius: "100px",
                fontSize: "12px",
                fontWeight: 700,
                fontFamily: "'Nunito Sans', sans-serif",
                letterSpacing: "0.02em",
              }}>
                {t.context}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: "32px", textAlign: "center" }}>
          <a
            href="https://www.yelp.com/biz/noels-electrical-contracting-service-modesto"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              color: "oklch(0.62 0.130 55)",
              textDecoration: "none",
              fontFamily: "'Nunito Sans', sans-serif",
              fontWeight: 700,
              fontSize: "15px",
              transition: "color 160ms ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "oklch(0.45 0.100 52)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(0.62 0.130 55)")}
          >
            Read All Reviews on Yelp
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
