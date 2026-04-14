"use client";

import { useEffect, useRef } from "react";

export default function ContactSection() {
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
    el.style.transform = "translateY(20px)";
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hours = [
    { day: "Monday", hours: "7:00 AM – 4:00 PM" },
    { day: "Tuesday", hours: "7:00 AM – 4:00 PM" },
    { day: "Wednesday", hours: "7:00 AM – 4:00 PM" },
    { day: "Thursday", hours: "7:00 AM – 4:00 PM" },
    { day: "Friday", hours: "7:00 AM – 4:00 PM" },
    { day: "Saturday", hours: "Closed" },
    { day: "Sunday", hours: "Closed" },
  ];

  return (
    <section
      ref={ref}
      id="contact"
      style={{
        padding: "80px 0",
        backgroundColor: "oklch(0.98 0.006 85)",
        fontFamily: "'Nunito Sans', sans-serif",
      }}
      aria-labelledby="contact-heading"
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
            Get In Touch
          </div>
          <h2
            id="contact-heading"
            style={{
              fontFamily: "'Petrona', serif",
              fontSize: "clamp(26px, 3.5vw, 38px)",
              fontWeight: 700,
              color: "oklch(0.22 0.050 237)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            Contact Noel&rsquo;s Electrical
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "24px" }} className="lg:grid-cols-2">

          {/* Contact card */}
          <div style={{
            backgroundColor: "oklch(0.24 0.050 237)",
            borderRadius: "14px",
            padding: "36px",
            color: "oklch(0.88 0.010 85)",
          }}>
            <h3 style={{ fontFamily: "'Petrona', serif", fontWeight: 700, fontSize: "20px", marginBottom: "28px", color: "oklch(0.98 0.006 85)" }}>
              Reach Us
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "22px", marginBottom: "32px" }}>
              <a
                href="tel:2092361030"
                style={{ display: "flex", gap: "14px", alignItems: "center", textDecoration: "none", color: "oklch(0.88 0.010 85)", transition: "color 160ms ease" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "oklch(0.62 0.130 55)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(0.88 0.010 85)")}
              >
                <div style={{
                  width: "42px",
                  height: "42px",
                  backgroundColor: "oklch(0.32 0.048 237)",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="oklch(0.62 0.130 55)" strokeWidth="2.5" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.14 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.05 2.69h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L7.09 10.1a16 16 0 0 0 6.29 6.29l1.41-1.41a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <div style={{ fontSize: "11px", fontFamily: "'Nunito Sans', sans-serif", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "oklch(0.62 0.130 55)", marginBottom: "2px" }}>Phone</div>
                  <div style={{ fontFamily: "'Petrona', serif", fontWeight: 700, fontSize: "20px" }}>(209) 236-1030</div>
                </div>
              </a>

              <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                <div style={{
                  width: "42px",
                  height: "42px",
                  backgroundColor: "oklch(0.32 0.048 237)",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="oklch(0.62 0.130 55)" strokeWidth="2.5" aria-hidden="true">
                    <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0z" />
                    <path d="M15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
                  </svg>
                </div>
                <div>
                  <div style={{ fontSize: "11px", fontFamily: "'Nunito Sans', sans-serif", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "oklch(0.62 0.130 55)", marginBottom: "2px" }}>Location</div>
                  <div style={{ fontSize: "15px", lineHeight: 1.5 }}>7624 Kemper Rd<br />Modesto, CA 95357</div>
                </div>
              </div>

              <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                <div style={{
                  width: "42px",
                  height: "42px",
                  backgroundColor: "oklch(0.32 0.048 237)",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="oklch(0.62 0.130 55)" strokeWidth="2.5" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 8v4l3 3" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <div style={{ fontSize: "11px", fontFamily: "'Nunito Sans', sans-serif", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "oklch(0.62 0.130 55)", marginBottom: "2px" }}>Service Area</div>
                  <div style={{ fontSize: "15px", lineHeight: 1.5 }}>Modesto &amp; Stanislaus County</div>
                </div>
              </div>
            </div>

            <a
              href="tel:2092361030"
              style={{
                display: "block",
                textAlign: "center",
                backgroundColor: "oklch(0.62 0.130 55)",
                color: "oklch(0.98 0.006 85)",
                padding: "14px",
                borderRadius: "8px",
                textDecoration: "none",
                fontFamily: "'Nunito Sans', sans-serif",
                fontWeight: 700,
                fontSize: "16px",
                transition: "all 160ms ease-out",
              }}
              onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
              onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              Call (209) 236-1030
            </a>
          </div>

          {/* Hours */}
          <div style={{
            backgroundColor: "oklch(0.995 0.002 85)",
            border: "1px solid oklch(0.88 0.014 85)",
            borderRadius: "14px",
            padding: "36px",
          }}>
            <h3 style={{ fontFamily: "'Petrona', serif", fontWeight: 700, fontSize: "20px", marginBottom: "24px", color: "oklch(0.22 0.050 237)" }}>
              Business Hours
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              {hours.map((row) => {
                const isClosed = row.hours === "Closed";
                return (
                  <div key={row.day} style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "10px 14px",
                    borderRadius: "6px",
                    backgroundColor: isClosed ? "transparent" : "oklch(0.94 0.010 85)",
                  }}>
                    <span style={{
                      fontSize: "14px",
                      fontFamily: "'Petrona', serif",
                      fontWeight: 600,
                      color: isClosed ? "oklch(0.65 0.020 237)" : "oklch(0.22 0.050 237)",
                    }}>
                      {row.day}
                    </span>
                    <span style={{
                      fontSize: "14px",
                      color: isClosed ? "oklch(0.65 0.020 237)" : "oklch(0.44 0.030 237)",
                    }}>
                      {row.hours}
                    </span>
                  </div>
                );
              })}
            </div>

            <div style={{
              marginTop: "20px",
              padding: "16px 18px",
              backgroundColor: "oklch(0.94 0.010 85)",
              borderRadius: "8px",
            }}>
              <div style={{ fontSize: "11px", fontFamily: "'Nunito Sans', sans-serif", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "oklch(0.62 0.130 55)", marginBottom: "6px" }}>License Verification</div>
              <div style={{ fontFamily: "'Petrona', serif", fontWeight: 700, fontSize: "15px", color: "oklch(0.22 0.050 237)" }}>CSLB #862873</div>
              <div style={{ fontSize: "12px", color: "oklch(0.44 0.030 237)", marginTop: "2px" }}>Licensed Electrical Contractor · California</div>
            </div>

            <div style={{ marginTop: "12px", padding: "16px 18px", backgroundColor: "oklch(0.92 0.036 72)", borderRadius: "8px" }}>
              <div style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="oklch(0.38 0.090 55)" strokeWidth="2.5" style={{ flexShrink: 0, marginTop: "1px" }} aria-hidden="true">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <p style={{ fontSize: "13px", color: "oklch(0.35 0.070 58)", lineHeight: 1.6, margin: 0 }}>
                  Noel&rsquo;s team is known for responding quickly and offering same-day service when emergencies arise — even in difficult situations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
