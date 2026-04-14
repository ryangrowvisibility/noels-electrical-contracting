"use client";

import { useState, useEffect } from "react";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backgroundColor: scrolled ? "oklch(0.995 0.002 85 / 0.94)" : "oklch(0.98 0.006 85 / 0.0)",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid oklch(0.88 0.014 85)" : "1px solid transparent",
        transition: "all 300ms cubic-bezier(0.23, 1, 0.32, 1)",
        fontFamily: "'Petrona', serif",
      }}
      aria-label="Main navigation"
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "66px" }}>

          {/* Logo */}
          <a href="/" style={{ textDecoration: "none" }} aria-label="Noel's Electrical Contracting home">
            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
              <span style={{
                fontFamily: "'Petrona', serif",
                fontWeight: 700,
                fontSize: "17px",
                color: "oklch(0.22 0.050 237)",
                letterSpacing: "-0.01em",
              }}>
                Noel&rsquo;s Electrical
              </span>
              <span style={{
                fontFamily: "'Nunito Sans', sans-serif",
                fontWeight: 400,
                fontSize: "11px",
                color: "oklch(0.44 0.030 237)",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                marginTop: "2px",
              }}>
                Contracting · Est. 2005
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <div style={{ display: "flex", alignItems: "center", gap: "28px" }} className="hidden md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                style={{
                  color: "oklch(0.44 0.030 237)",
                  textDecoration: "none",
                  fontSize: "14px",
                  fontFamily: "'Nunito Sans', sans-serif",
                  fontWeight: 600,
                  letterSpacing: "0.02em",
                  transition: "color 200ms ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "oklch(0.22 0.050 237)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(0.44 0.030 237)")}
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:2092361030"
              style={{
                backgroundColor: "oklch(0.24 0.050 237)",
                color: "oklch(0.98 0.006 85)",
                padding: "10px 20px",
                borderRadius: "6px",
                textDecoration: "none",
                fontSize: "14px",
                fontFamily: "'Nunito Sans', sans-serif",
                fontWeight: 700,
                transition: "all 160ms ease-out",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "oklch(0.32 0.048 237)")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "oklch(0.24 0.050 237)")}
              onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
              onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.14 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.05 2.69h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L7.09 10.1a16 16 0 0 0 6.29 6.29l1.41-1.41a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              (209) 236-1030
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
            style={{ background: "none", border: "none", cursor: "pointer", padding: "8px", color: "oklch(0.22 0.050 237)" }}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {menuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            style={{
              borderTop: "1px solid oklch(0.88 0.014 85)",
              padding: "16px 0 20px",
              display: "flex",
              flexDirection: "column",
              gap: "4px",
            }}
            className="md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  color: "oklch(0.44 0.030 237)",
                  textDecoration: "none",
                  padding: "10px 4px",
                  fontSize: "16px",
                  fontFamily: "'Nunito Sans', sans-serif",
                  fontWeight: 600,
                }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:2092361030"
              style={{
                backgroundColor: "oklch(0.24 0.050 237)",
                color: "oklch(0.98 0.006 85)",
                padding: "12px 20px",
                borderRadius: "6px",
                textDecoration: "none",
                fontSize: "16px",
                fontFamily: "'Nunito Sans', sans-serif",
                fontWeight: 700,
                marginTop: "8px",
                display: "block",
                textAlign: "center",
              }}
            >
              Call (209) 236-1030
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
