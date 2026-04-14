"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: "oklch(0.22 0.050 237)",
        color: "oklch(0.72 0.022 237)",
        padding: "52px 0 32px",
        fontFamily: "'Nunito Sans', sans-serif",
      }}
      aria-label="Footer"
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "40px", marginBottom: "40px" }} className="lg:grid-cols-3">

          {/* Brand */}
          <div>
            <div style={{ marginBottom: "14px" }}>
              <div style={{ fontFamily: "'Petrona', serif", fontWeight: 800, fontSize: "18px", color: "oklch(0.98 0.006 85)", letterSpacing: "-0.01em" }}>
                Noel&rsquo;s Electrical
              </div>
              <div style={{ fontFamily: "'Nunito Sans', sans-serif", fontWeight: 400, fontSize: "11px", color: "oklch(0.62 0.130 55)", letterSpacing: "0.07em", textTransform: "uppercase", marginTop: "2px" }}>
                Contracting · Est. 2005
              </div>
            </div>
            <p style={{ fontSize: "14px", lineHeight: 1.7, maxWidth: "260px" }}>
              Licensed electrical contractor serving Modesto and Stanislaus County. Residential, commercial, and agricultural since 2005.
            </p>
            <div style={{ marginTop: "12px", fontSize: "13px", color: "oklch(0.60 0.020 237)" }}>
              CSLB #862873
            </div>
          </div>

          {/* Services */}
          <div>
            <div style={{ fontFamily: "'Nunito Sans', sans-serif", fontWeight: 700, fontSize: "13px", letterSpacing: "0.07em", textTransform: "uppercase", color: "oklch(0.62 0.130 55)", marginBottom: "16px" }}>
              Services
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
              {["Panel Upgrades", "Solar Installation", "LED Lighting", "Electrical Repair", "Ag Pump Stations", "Electrical Inspection"].map(s => (
                <li key={s}>
                  <a href="#services" style={{ color: "oklch(0.72 0.022 237)", textDecoration: "none", fontSize: "14px", transition: "color 160ms ease" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "oklch(0.98 0.006 85)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(0.72 0.022 237)")}
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontFamily: "'Nunito Sans', sans-serif", fontWeight: 700, fontSize: "13px", letterSpacing: "0.07em", textTransform: "uppercase", color: "oklch(0.62 0.130 55)", marginBottom: "16px" }}>
              Contact
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <a href="tel:2092361030" style={{ color: "oklch(0.72 0.022 237)", textDecoration: "none", fontSize: "14px", transition: "color 160ms ease" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "oklch(0.98 0.006 85)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(0.72 0.022 237)")}
              >
                (209) 236-1030
              </a>
              <span style={{ fontSize: "14px" }}>Modesto, CA 95357</span>
              <span style={{ fontSize: "14px" }}>Modesto · Stanislaus County</span>
              <div style={{ marginTop: "4px" }}>
                <a
                  href="https://www.yelp.com/biz/noels-electrical-contracting-service-modesto"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "oklch(0.60 0.020 237)", transition: "color 160ms ease", display: "inline-flex", alignItems: "center", gap: "4px", textDecoration: "none", fontSize: "13px" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "oklch(0.62 0.130 55)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(0.60 0.020 237)")}
                  aria-label="Noel's Electrical on Yelp"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
                  </svg>
                  Yelp
                </a>
              </div>
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid oklch(0.32 0.042 237)", paddingTop: "24px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
          <span style={{ fontSize: "13px" }}>© {currentYear} Noel&rsquo;s Electrical Contracting. All rights reserved.</span>
          <span style={{ fontSize: "13px" }}>Modesto, CA · CSLB #862873</span>
        </div>
      </div>
    </footer>
  );
}
