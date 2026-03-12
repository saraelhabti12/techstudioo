import { useState } from "react";

/**
 * StudioCard
 * ─ Individual studio card with hover effects and availability state.
 * Props:
 *   studio       Studio object
 *   status       "available" | "reserved" | null
 *   price        number (may differ from base if API returns override)
 *   onBook       (studio) → void
 *   onDetail     (studio) → void
 *   delay        number  animation stagger delay (ms)
 */
export default function StudioCard({ studio, status, price, onBook, onDetail, delay = 0 }) {
  const [hovered, setHovered] = useState(false);

  const isAvailable = !status || status === "available";
  const displayPrice = price || studio.price_per_hour;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#fff",
        borderRadius: 20,
        overflow: "hidden",
        border: `1.5px solid ${hovered && isAvailable ? studio.color + "55" : "#fdeef3"}`,
        boxShadow: hovered && isAvailable
          ? `0 18px 52px ${studio.color}28`
          : "0 3px 14px rgba(180,100,200,0.07)",
        transform: hovered && isAvailable ? "translateY(-5px)" : "none",
        transition: "all 0.28s cubic-bezier(.4,0,.2,1)",
        cursor: "pointer",
        animation: `fadeUp 0.5s cubic-bezier(.4,0,.2,1) ${delay}ms both`,
        opacity: !isAvailable ? 0.65 : 1,
        position: "relative",
      }}
      onClick={() => onDetail?.(studio)}
    >
      {/* ── Image ── */}
      <div style={{ position: "relative", height: 186, overflow: "hidden" }}>
        <img
          src={studio.image} alt={studio.name}
          style={{
            width: "100%", height: "100%", objectFit: "cover",
            transition: "transform 0.55s ease",
            transform: hovered ? "scale(1.06)" : "scale(1)",
          }}
        />
        {/* Gradient overlay */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.30) 0%, transparent 58%)",
        }} />

        {/* Studio badge */}
        <div style={{
          position: "absolute", top: 12, left: 12,
          background: "rgba(255,255,255,0.92)", backdropFilter: "blur(8px)",
          borderRadius: 50, padding: "0.18rem 0.65rem",
          fontSize: "0.62rem", letterSpacing: "0.1em", fontWeight: 500,
          color: studio.color, border: `1px solid ${studio.color}35`,
        }}>
          {studio.badge}
        </div>

        {/* Availability badge */}
        <div style={{
          position: "absolute", top: 12, right: 12,
          display: "flex", alignItems: "center", gap: "0.28rem",
          padding: "0.18rem 0.6rem", borderRadius: 50,
          fontSize: "0.62rem", fontWeight: 500,
          background: isAvailable ? "rgba(237,251,244,0.92)" : "rgba(255,240,240,0.92)",
          color:      isAvailable ? "#22c07a" : "#e05252",
          border:     `1px solid ${isAvailable ? "#a8f0ce" : "#ffc8c8"}`,
          backdropFilter: "blur(6px)",
        }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: isAvailable ? "#22c07a" : "#e05252" }} />
          {isAvailable ? "Available" : "Reserved"}
        </div>
      </div>

      {/* ── Body ── */}
      <div style={{ padding: "1.1rem" }}>
        <h3 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "1.1rem", fontWeight: 400, marginBottom: "0.2rem", color: "#1c1828",
        }}>
          {studio.name}
        </h3>
        <p style={{ fontSize: "0.72rem", color: "#b87aff", marginBottom: "0.6rem", fontStyle: "italic" }}>
          {studio.tagline}
        </p>
        <p style={{
          fontSize: "0.76rem", color: "#a09ab0", lineHeight: 1.62,
          marginBottom: "0.8rem",
          display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
        }}>
          {studio.description}
        </p>

        {/* Features */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.28rem", marginBottom: "0.9rem" }}>
          {studio.features.slice(0, 3).map(f => (
            <span key={f} style={{
              fontSize: "0.62rem", background: "#f5f2ff", color: "#7c4fe0",
              borderRadius: 50, padding: "0.15rem 0.55rem", border: "1px solid #d6ccfc",
            }}>{f}</span>
          ))}
          {studio.features.length > 3 && (
            <span style={{
              fontSize: "0.62rem", background: "#fef7f9", color: "#e2508e",
              borderRadius: 50, padding: "0.15rem 0.55rem", border: "1px solid #fad5e4",
            }}>+{studio.features.length - 3} more</span>
          )}
        </div>

        {/* Price row + CTA */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          borderTop: "1px solid #fdeef3", paddingTop: "0.85rem",
        }}>
          <div>
            <span style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.45rem", color: studio.color,
            }}>${displayPrice}</span>
            <span style={{ fontSize: "0.68rem", color: "#ccc5d6" }}> /hr</span>
            <div style={{ fontSize: "0.65rem", color: "#b8a6f8" }}>Min {studio.min_hours}h</div>
          </div>

          <div style={{ display: "flex", gap: "0.45rem" }}>
            <button
              className="btn btn-outline btn-sm"
              onClick={e => { e.stopPropagation(); onDetail?.(studio); }}
              style={{ fontSize: "0.72rem", padding: "0.42rem 0.85rem" }}
            >
              Details
            </button>
            <button
              className="btn btn-primary btn-sm"
              disabled={!isAvailable}
              onClick={e => { e.stopPropagation(); onBook?.(studio); }}
              style={{ fontSize: "0.72rem", padding: "0.42rem 0.85rem" }}
            >
              Book
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
