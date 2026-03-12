import { useState, useEffect } from "react";
import StudioCard from "./StudioCard";
import { getStudios, STUDIOS } from "../api/studioApi";

/**
 * StudioList
 * ─ Renders the studio grid and an inline detail modal.
 *   Shows availability status when `availability` prop is supplied.
 * Props:
 *   selectedDate  string | null
 *   availability  {studio_id, status, price}[]
 *   onBook        (studio) → void
 */
export default function StudioList({ selectedDate, availability, onBook }) {
  const [studios, setStudios]   = useState(STUDIOS);
  const [detail,  setDetail]    = useState(null);
  const [imgIdx,  setImgIdx]    = useState(0);

  useEffect(() => {
    getStudios()
      .then(res => setStudios(res?.data || res))
      .catch(() => setStudios(STUDIOS));
  }, []);

  const avail = (studioId) => availability?.find(a => a.studio_id === studioId);

  return (
    <div id="studios">
      {/* Date banner */}
      {selectedDate && (
        <div style={{
          background: "linear-gradient(135deg,#f5f2ff,#fef7f9)",
          border: "1px solid #ede8ff",
          borderRadius: 14, padding: "0.75rem 1.25rem",
          marginBottom: "1.5rem",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: "0.5rem",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
            <span style={{ fontSize: "1rem" }}>📅</span>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem", color: "#1c1828" }}>
              Showing availability for <strong>{new Date(selectedDate + "T00:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</strong>
            </span>
          </div>
          <div style={{ display: "flex", gap: "1rem", fontSize: "0.72rem" }}>
            {availability && (
              <>
                <span style={{ display: "flex", alignItems: "center", gap: "0.3rem", color: "#22c07a" }}>
                  <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c07a" }} />
                  {availability.filter(a => a.status === "available").length} available
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "0.3rem", color: "#e05252" }}>
                  <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#e05252" }} />
                  {availability.filter(a => a.status === "reserved").length} reserved
                </span>
              </>
            )}
          </div>
        </div>
      )}

      {/* Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
        gap: "1.25rem",
      }}>
        {studios.map((s, i) => {
          const a = avail(s.id);
          return (
            <StudioCard
              key={s.id}
              studio={s}
              status={a?.status || null}
              price={a?.price || null}
              onBook={onBook}
              onDetail={studio => { setDetail(studio); setImgIdx(0); }}
              delay={i * 85}
            />
          );
        })}
      </div>

      {/* ── Detail Modal ── */}
      {detail && (
        <div
          className="modal-overlay animate-fadeIn"
          onClick={e => e.target === e.currentTarget && setDetail(null)}
        >
          <div className="modal-panel animate-scaleIn">
            {/* Hero image with gallery dots */}
            <div style={{ position: "relative", height: 300, overflow: "hidden", borderRadius: "28px 28px 0 0" }}>
              <img
                src={detail.gallery?.[imgIdx] || detail.image}
                alt={detail.name}
                style={{ width: "100%", height: "100%", objectFit: "cover", transition: "opacity 0.3s" }}
              />
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to top, rgba(0,0,0,0.42) 0%, transparent 55%)",
              }} />

              {/* Gallery dots */}
              {detail.gallery?.length > 1 && (
                <div style={{
                  position: "absolute", bottom: 14, left: "50%", transform: "translateX(-50%)",
                  display: "flex", gap: "0.4rem",
                }}>
                  {detail.gallery.map((_, i) => (
                    <button key={i} onClick={() => setImgIdx(i)} style={{
                      width: i === imgIdx ? 18 : 7, height: 7, borderRadius: 50,
                      background: i === imgIdx ? "#fff" : "rgba(255,255,255,0.5)",
                      border: "none", cursor: "pointer", transition: "all 0.25s",
                      padding: 0,
                    }} />
                  ))}
                </div>
              )}

              {/* Close */}
              <button
                onClick={() => setDetail(null)}
                style={{
                  position: "absolute", top: 14, right: 14,
                  background: "rgba(255,255,255,0.88)", backdropFilter: "blur(8px)",
                  border: "none", borderRadius: "50%",
                  width: 34, height: 34, cursor: "pointer", fontSize: "1rem",
                  display: "flex", alignItems: "center", justifyContent: "center", color: "#706880",
                }}
              >✕</button>

              {/* Name on image */}
              <div style={{ position: "absolute", bottom: 18, left: 22 }}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.7rem", color: "#fff", fontWeight: 400, lineHeight: 1.1 }}>{detail.name}</div>
                <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.75)", marginTop: "0.2rem", fontStyle: "italic" }}>{detail.tagline}</div>
              </div>
            </div>

            {/* Body */}
            <div style={{ padding: "1.5rem" }}>
              <div style={{
                display: "flex", alignItems: "baseline", justifyContent: "space-between",
                marginBottom: "1rem", flexWrap: "wrap", gap: "0.5rem",
              }}>
                <div>
                  <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", color: detail.color }}>${detail.price_per_hour}</span>
                  <span style={{ fontSize: "0.75rem", color: "#ccc5d6" }}> / hour</span>
                  <span style={{ fontSize: "0.72rem", color: "#b8a6f8", marginLeft: "0.5rem" }}>· Min {detail.min_hours}h</span>
                </div>
                <span className="tag tag-available">● Available</span>
              </div>

              <p style={{ fontSize: "0.86rem", color: "#706880", lineHeight: 1.78, marginBottom: "1.25rem" }}>
                {detail.description}
              </p>

              <p style={{ fontSize: "0.68rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#b8a6f8", marginBottom: "0.6rem", fontWeight: 500 }}>
                What's Included
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1.5rem" }}>
                {detail.features.map(f => (
                  <span key={f} style={{
                    fontSize: "0.75rem", background: "#f5f2ff", color: "#7c4fe0",
                    borderRadius: 50, padding: "0.3rem 0.8rem", border: "1px solid #d6ccfc",
                  }}>✓ {f}</span>
                ))}
              </div>

              <div style={{ display: "flex", gap: "0.75rem" }}>
                <button className="btn btn-outline btn-md" style={{ flex: 1 }} onClick={() => setDetail(null)}>Close</button>
                <button
                  className="btn btn-primary btn-md"
                  style={{ flex: 2 }}
                  onClick={() => { setDetail(null); onBook?.(detail); }}
                >
                  Book This Studio →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
