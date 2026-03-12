/**
 * Footer
 * ─ Small, clean footer with brand, links and contact info.
 */
export default function Footer() {
  const cols = [
    {
      title: "Studios",
      links: ["Full Access Studio", "White Screen Studio", "Girly Space", "Podcast Space", "Content Space"],
    },
    {
      title: "Company",
      links: ["About Us", "Careers", "Blog", "FAQ", "Press"],
    },
    {
      title: "Contact",
      links: ["📍 Tangier, Morocco", "📞 +212 6XX-XXXXXX", "✉ hello@techstudio.ma", "🕐 Daily 8am – 10pm"],
    },
  ];

  return (
    <footer id="contact" style={{
      background: "linear-gradient(180deg, #fef7f9 0%, #fff 100%)",
      borderTop: "1px solid #fdeef3",
    }}>
      {/* Main footer grid */}
      <div className="container" style={{ padding: "3rem 1.5rem 2rem" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1fr",
          gap: "2.5rem",
          marginBottom: "2.5rem",
        }}>
          {/* Brand col */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.42rem", marginBottom: "0.65rem" }}>
              <span style={{
                width: 24, height: 24, borderRadius: "50%",
                background: "linear-gradient(135deg,#ed7aaa,#7c4fe0)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "0.65rem", color: "#fff",
              }}>✦</span>
              <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.15rem", color: "#1c1828" }}>
                Tech<em style={{ fontStyle: "italic", color: "#7c4fe0" }}>Studio</em>
              </span>
            </div>
            <p style={{ fontSize: "0.8rem", color: "#a09ab0", lineHeight: 1.8, maxWidth: 230 }}>
              Tangier's premier creative studio space for photographers, videographers, podcasters & content creators.
            </p>
            {/* Socials */}
            <div style={{ display: "flex", gap: "0.55rem", marginTop: "1rem" }}>
              {["instagram", "tiktok", "youtube", "twitter"].map(s => (
                <div key={s} style={{
                  width: 30, height: 30, borderRadius: 8,
                  background: "#f5f2ff", border: "1px solid #ede8ff",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "0.7rem", color: "#9575f0", cursor: "pointer",
                  transition: "all 0.18s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = "#ede8ff"; e.currentTarget.style.color = "#7c4fe0"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "#f5f2ff"; e.currentTarget.style.color = "#9575f0"; }}
                >
                  {{instagram:"📷",tiktok:"🎵",youtube:"▶",twitter:"✗"}[s]}
                </div>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {cols.map(col => (
            <div key={col.title}>
              <p style={{
                fontSize: "0.63rem", letterSpacing: "0.18em", textTransform: "uppercase",
                color: "#b8a6f8", marginBottom: "0.8rem", fontWeight: 500,
              }}>{col.title}</p>
              <ul style={{ display: "flex", flexDirection: "column", gap: "0.48rem" }}>
                {col.links.map(l => (
                  <li key={l}>
                    <a href="#" style={{
                      fontSize: "0.8rem", color: "#a09ab0", transition: "color 0.18s",
                    }}
                      onMouseEnter={e => e.currentTarget.style.color = "#7c4fe0"}
                      onMouseLeave={e => e.currentTarget.style.color = "#a09ab0"}
                    >{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: "1px solid #fdeef3", paddingTop: "1.2rem",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          flexWrap: "wrap", gap: "0.5rem",
        }}>
          <p style={{ fontSize: "0.71rem", color: "#ccc5d6" }}>
            © 2026 TechStudio. All rights reserved.
          </p>
          <p style={{ fontSize: "0.71rem", color: "#d6ccfc" }}>
            Built for creators ✦
          </p>
        </div>
      </div>

      {/* Mobile responsive */}
      <style>{`
        @media (max-width: 768px) {
          footer .container > div:first-child {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 480px) {
          footer .container > div:first-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
