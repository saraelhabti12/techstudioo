import { useState, useEffect } from "react";

/**
 * Navbar
 * ─ Sticky, blur-on-scroll header.
 * Props:
 *   onBook  () → void   open the reservation wizard
 */
export default function Navbar({ onBook }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, []);

  const links = [
    { href: "#booking",    label: "Book" },
    { href: "#studios",    label: "Studios" },
    { href: "#offers",     label: "Offers" },
    { href: "#about",      label: "About" },
  ];

  return (
    <>
      <header
        style={{
          position: "sticky", top: 0, zIndex: 200,
          background: scrolled ? "rgba(255,255,255,0.94)" : "rgba(255,255,255,0.80)",
          backdropFilter: "blur(22px) saturate(1.8)",
          borderBottom: `1px solid ${scrolled ? "#fad5e4" : "transparent"}`,
          boxShadow: scrolled ? "0 2px 20px rgba(180,100,200,0.08)" : "none",
          transition: "all 0.35s cubic-bezier(.4,0,.2,1)",
        }}
      >
        <div
          className="container"
          style={{
            height: 60, display: "flex",
            alignItems: "center", justifyContent: "space-between",
          }}
        >
          {/* Brand */}
          <a href="#" style={{ display: "flex", alignItems: "center", gap: "0.42rem" }}>
            <span style={{
              width: 26, height: 26, borderRadius: "50%",
              background: "linear-gradient(135deg,#ed7aaa,#7c4fe0)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "0.7rem", color: "#fff", flexShrink: 0,
            }}>✦</span>
            <span style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.22rem", fontWeight: 400, letterSpacing: "0.02em", color: "#1c1828",
            }}>
              Tech<em style={{ fontStyle: "italic", color: "#7c4fe0" }}>Studio</em>
            </span>
          </a>

          {/* Desktop nav */}
          <nav style={{ display: "flex", alignItems: "center", gap: "2rem" }}
               className="nav-desktop">
            {links.map(({ href, label }) => (
              <a
                key={href} href={href}
                style={{
                  fontSize: "0.8rem", color: "#706880", letterSpacing: "0.04em",
                  transition: "color 0.18s", padding: "0.2rem 0",
                  borderBottom: "1.5px solid transparent",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = "#7c4fe0";
                  e.currentTarget.style.borderBottomColor = "#b8a6f8";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = "#706880";
                  e.currentTarget.style.borderBottomColor = "transparent";
                }}
              >
                {label}
              </a>
            ))}
          </nav>

          {/* CTA + Burger */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <button
              className="btn btn-primary btn-sm nav-desktop"
              onClick={onBook}
            >
              Reserve Now
            </button>

            {/* Mobile burger */}
            <button
              className="nav-mobile"
              onClick={() => setMenuOpen(o => !o)}
              style={{
                background: "none", border: "1px solid #ede8ff",
                borderRadius: 8, padding: "0.45rem",
                display: "flex", flexDirection: "column",
                gap: 5, cursor: "pointer",
              }}
              aria-label="Toggle menu"
            >
              {[0, 1, 2].map(i => (
                <span key={i} style={{
                  display: "block", width: 22, height: 1.5,
                  background: menuOpen ? "#7c4fe0" : "#706880",
                  borderRadius: 2, transition: "all 0.2s",
                  transform: menuOpen
                    ? i === 0 ? "rotate(45deg) translate(5px,5px)"
                    : i === 2 ? "rotate(-45deg) translate(5px,-5px)"
                    : "scaleX(0)"
                    : "none",
                }} />
              ))}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div style={{
            background: "#fff", borderTop: "1px solid #fad5e4",
            padding: "1rem 1.5rem 1.25rem",
            display: "flex", flexDirection: "column", gap: "0.75rem",
          }}
               className="nav-mobile">
            {links.map(({ href, label }) => (
              <a key={href} href={href}
                style={{ fontSize: "0.9rem", color: "#706880", padding: "0.3rem 0" }}
                onClick={() => setMenuOpen(false)}
              >{label}</a>
            ))}
            <button
              className="btn btn-primary btn-md"
              style={{ marginTop: "0.5rem" }}
              onClick={() => { setMenuOpen(false); onBook(); }}
            >
              Reserve Now
            </button>
          </div>
        )}
      </header>

      <style>{`
        @media (min-width: 768px) { .nav-mobile { display: none !important; } }
        @media (max-width: 767px) { .nav-desktop { display: none !important; } }
      `}</style>
    </>
  );
}
