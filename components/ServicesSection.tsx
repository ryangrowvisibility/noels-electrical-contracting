"use client";

import { useEffect, useRef } from "react";

const services = [
  { title: "Panel Upgrades & Service Changes", desc: "Full electrical service upgrades from outdated panels to modern breaker boxes." },
  { title: "Electrical Inspection", desc: "Comprehensive residential and commercial inspections to find hazards and code violations before they become problems." },
  { title: "Solar System Installation", desc: "Design and installation of residential and commercial solar PV systems." },
  { title: "LED Lighting Upgrades", desc: "Replacement of fluorescent and incandescent fixtures with energy-saving LED — residential and commercial." },
  { title: "Electrical Repair", desc: "Diagnosis and repair of circuits, outlets, switches, fixtures, and wiring problems. Done once, done right." },
  { title: "Agricultural Pump Stations", desc: "Wiring for agricultural pump stations, irrigation controls, and variable frequency drive (VFD) installations." },
  { title: "Spa Disconnects", desc: "Properly sized spa and hot tub disconnects installed per NEC requirements." },
  { title: "Add to Existing Systems", desc: "Circuits, outlets, sub-panels, and service upgrades for growing homes and businesses." },
];

function ServiceRow({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateX(-12px)";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            el.style.transition = "opacity 450ms cubic-bezier(0.23, 1, 0.32, 1), transform 450ms cubic-bezier(0.23, 1, 0.32, 1)";
            el.style.opacity = "1";
            el.style.transform = "translateX(0)";
          }, index * 50);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={ref}
      style={{
        display: "flex",
        gap: "16px",
        alignItems: "flex-start",
        padding: "18px 0",
        borderBottom: index < services.length - 1 ? "1px solid oklch(0.88 0.014 85)" : "none",
      }}
    >
      <div style={{
        width: "28px",
        height: "28px",
        borderRadius: "50%",
        backgroundColor: "oklch(0.92 0.036 72)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        marginTop: "1px",
      }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="oklch(0.38 0.090 55)" strokeWidth="2.5" aria-hidden="true">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div>
        <div style={{ fontFamily: "'Petrona', serif", fontWeight: 700, fontSize: "16px", color: "oklch(0.22 0.050 237)", marginBottom: "4px" }}>
          {service.title}
        </div>
        <div style={{ fontSize: "14px", lineHeight: 1.6, color: "oklch(0.44 0.030 237)" }}>
          {service.desc}
        </div>
      </div>
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section
      id="services"
      style={{
        padding: "80px 0",
        backgroundColor: "oklch(0.98 0.006 85)",
        fontFamily: "'Nunito Sans', sans-serif",
      }}
      aria-labelledby="services-heading"
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "56px" }} className="lg:grid-cols-[320px_1fr]">

          {/* Left: heading sticky */}
          <div style={{ position: "sticky", top: "96px", alignSelf: "start" }} className="hidden lg:block">
            <div style={{
              fontSize: "12px",
              fontFamily: "'Nunito Sans', sans-serif",
              fontWeight: 700,
              letterSpacing: "0.10em",
              textTransform: "uppercase",
              color: "oklch(0.62 0.130 55)",
              marginBottom: "12px",
            }}>
              What We Do
            </div>
            <h2
              id="services-heading"
              style={{
                fontFamily: "'Petrona', serif",
                fontSize: "36px",
                fontWeight: 800,
                color: "oklch(0.22 0.050 237)",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                marginBottom: "18px",
              }}
            >
              Full-Service Electrical
            </h2>
            <p style={{ fontSize: "15px", lineHeight: 1.7, color: "oklch(0.44 0.030 237)", marginBottom: "24px" }}>
              From a simple outlet repair to a complete solar installation or agricultural pump station — Noel&rsquo;s team handles it with the same care and attention to detail on every job.
            </p>
            <a
              href="tel:2092361030"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                backgroundColor: "oklch(0.24 0.050 237)",
                color: "oklch(0.98 0.006 85)",
                padding: "12px 20px",
                borderRadius: "6px",
                textDecoration: "none",
                fontSize: "14px",
                fontFamily: "'Nunito Sans', sans-serif",
                fontWeight: 700,
                transition: "all 160ms ease-out",
              }}
              onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
              onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              Get a Quote
            </a>
          </div>

          {/* Mobile heading */}
          <div className="lg:hidden">
            <div style={{
              fontSize: "12px",
              fontFamily: "'Nunito Sans', sans-serif",
              fontWeight: 700,
              letterSpacing: "0.10em",
              textTransform: "uppercase",
              color: "oklch(0.62 0.130 55)",
              marginBottom: "10px",
            }}>
              What We Do
            </div>
            <h2
              id="services-heading-mobile"
              style={{
                fontFamily: "'Petrona', serif",
                fontSize: "clamp(26px, 4vw, 36px)",
                fontWeight: 800,
                color: "oklch(0.22 0.050 237)",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
              }}
            >
              Full-Service Electrical
            </h2>
          </div>

          {/* Right: service list */}
          <div>
            {services.map((service, i) => (
              <ServiceRow key={service.title} service={service} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
