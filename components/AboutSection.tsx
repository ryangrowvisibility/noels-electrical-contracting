"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.transition = "opacity 600ms cubic-bezier(0.23, 1, 0.32, 1), transform 600ms cubic-bezier(0.23, 1, 0.32, 1)";
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="about"
      style={{
        padding: "80px 0",
        backgroundColor: "oklch(0.94 0.010 85)",
        fontFamily: "'Nunito Sans', sans-serif",
      }}
      aria-labelledby="about-heading"
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "56px", alignItems: "center" }} className="lg:grid-cols-2">

          {/* Copy */}
          <div>
            <div style={{
              fontSize: "12px",
              fontFamily: "'Nunito Sans', sans-serif",
              fontWeight: 700,
              letterSpacing: "0.10em",
              textTransform: "uppercase",
              color: "oklch(0.62 0.130 55)",
              marginBottom: "12px",
            }}>
              About
            </div>
            <h2
              id="about-heading"
              style={{
                fontFamily: "'Petrona', serif",
                fontSize: "clamp(26px, 3.5vw, 40px)",
                fontWeight: 800,
                color: "oklch(0.22 0.050 237)",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                marginBottom: "20px",
              }}
            >
              Noel &amp; Chris.<br />Detail-Oriented. Honest.
            </h2>
            <p style={{ fontSize: "16px", lineHeight: 1.75, color: "oklch(0.44 0.030 237)", marginBottom: "16px" }}>
              Noel St John Christy founded Noel&rsquo;s Electrical Contracting in 2005. Over 21 years, he and his team member Chris have built a reputation for something simple but rare in the trades: they do it right the first time.
            </p>
            <p style={{ fontSize: "16px", lineHeight: 1.75, color: "oklch(0.44 0.030 237)", marginBottom: "28px" }}>
              Customers describe them as detail-oriented, honest, and meticulous — the kind of team that tracks down a rare fuse in winter rather than leaving you without power, and that shows up on a clean jobsite every time.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "28px" }}>
              {[
                { label: "Founded", value: "2005 — 21 Years" },
                { label: "License", value: "CSLB #862873" },
                { label: "Markets", value: "Residential · Commercial · Agricultural" },
                { label: "Hours", value: "Mon–Fri 7am–4pm" },
              ].map((item) => (
                <div key={item.label} style={{
                  padding: "14px 16px",
                  backgroundColor: "oklch(0.98 0.006 85)",
                  borderRadius: "8px",
                  border: "1px solid oklch(0.88 0.014 85)",
                }}>
                  <div style={{ fontSize: "11px", fontFamily: "'Nunito Sans', sans-serif", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "oklch(0.62 0.130 55)", marginBottom: "4px" }}>{item.label}</div>
                  <div style={{ fontSize: "13px", color: "oklch(0.30 0.045 237)", fontFamily: "'Petrona', serif", fontWeight: 600, lineHeight: 1.4 }}>{item.value}</div>
                </div>
              ))}
            </div>

            <div style={{
              padding: "18px 22px",
              backgroundColor: "oklch(0.24 0.050 237)",
              borderRadius: "10px",
              display: "flex",
              gap: "14px",
              alignItems: "flex-start",
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="oklch(0.62 0.130 55)" strokeWidth="2.5" style={{ flexShrink: 0, marginTop: "1px" }} aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4M12 16h.01" strokeLinecap="round" />
              </svg>
              <p style={{ fontSize: "14px", color: "oklch(0.80 0.015 85)", lineHeight: 1.6, margin: 0, fontStyle: "italic" }}>
                &ldquo;Noel and Chris are literally the best. Detail-oriented, clean jobsite, and they never skip steps no matter how many projects they&rsquo;re juggling.&rdquo;
              </p>
            </div>
          </div>

          {/* Photos grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            {[
              "https://s3-media0.fl.yelpcdn.com/bphoto/lr-OCfgRYH9YlWzeefI91A/l.jpg",
              "https://s3-media0.fl.yelpcdn.com/bphoto/ak1hXjlTuKAllzfKzahBZA/l.jpg",
              "https://s3-media0.fl.yelpcdn.com/bphoto/QfszjFTKs7WN-UJ2fjdgYQ/l.jpg",
              "https://s3-media0.fl.yelpcdn.com/bphoto/97DVi8zevnnG7AjhumO8QA/l.jpg",
            ].map((src, i) => (
              <div
                key={i}
                style={{
                  borderRadius: "8px",
                  overflow: "hidden",
                  aspectRatio: "4/3",
                  position: "relative",
                  backgroundColor: "oklch(0.88 0.014 85)",
                  ...(i === 0 ? { gridColumn: "span 2", aspectRatio: "16/7" } : {}),
                }}
              >
                <Image
                  src={src}
                  alt={`Noel's Electrical Contracting work sample ${i + 1}`}
                  fill
                  style={{ objectFit: "cover" }}
                  loading={i === 0 ? "eager" : "lazy"}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
