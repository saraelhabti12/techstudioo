import { useState, useEffect, useCallback } from "react";
import { getAvailability, mockAvailability, STUDIOS } from "../api/studioApi";

/**
 * Calendar
 * ─ Interactive monthly calendar with real-time availability from API.
 * Props:
 *   selectedDate  string | null   "YYYY-MM-DD"
 *   onSelectDate  (dateStr) → void
 *   availability  {studio_id, status}[]  passed down after fetch
 */

const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];
const WDAYS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

function pad(n) { return String(n).padStart(2, "0"); }
function fmt(y, m, d) { return `${y}-${pad(m + 1)}-${pad(d)}`; }

export default function Calendar({ selectedDate, onSelectDate, onAvailabilityLoad }) {
  const today  = new Date();
  const [viewY, setViewY] = useState(today.getFullYear());
  const [viewM, setViewM] = useState(today.getMonth());
  const [loading, setLoading] = useState(false);
  const [availMap, setAvailMap] = useState({}); // date → availability[]

  // Fetch or mock availability whenever a date is selected
  const fetchAvail = useCallback(async (dateStr) => {
    if (availMap[dateStr]) {
      onAvailabilityLoad?.(availMap[dateStr]);
      return;
    }
    setLoading(true);
    try {
      const res = await getAvailability(dateStr);
      const data = res?.data || res || mockAvailability(dateStr, STUDIOS);
      setAvailMap(prev => ({ ...prev, [dateStr]: data }));
      onAvailabilityLoad?.(data);
    } catch {
      const data = mockAvailability(dateStr, STUDIOS);
      setAvailMap(prev => ({ ...prev, [dateStr]: data }));
      onAvailabilityLoad?.(data);
    } finally {
      setLoading(false);
    }
  }, [availMap, onAvailabilityLoad]);

  useEffect(() => {
    if (selectedDate) fetchAvail(selectedDate);
  }, [selectedDate]); // eslint-disable-line

  const handleDayClick = (dateStr) => {
    onSelectDate(dateStr);
  };

  // Build calendar grid
  const firstDay     = new Date(viewY, viewM, 1).getDay();
  const daysInMonth  = new Date(viewY, viewM + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const prevMonth = () => {
    if (viewM === 0) { setViewM(11); setViewY(y => y - 1); }
    else setViewM(m => m - 1);
  };
  const nextMonth = () => {
    if (viewM === 11) { setViewM(0); setViewY(y => y + 1); }
    else setViewM(m => m + 1);
  };

  // Determine per-day dot color
  const getDayMeta = (day) => {
    const ds = fmt(viewY, viewM, day);
    const avail = availMap[ds];
    if (!avail) return { hasData: false };
    const anyAvail    = avail.some(a => a.status === "available");
    const allReserved = avail.every(a => a.status === "reserved");
    return { hasData: true, anyAvail, allReserved, ds };
  };

  const todayStr = fmt(today.getFullYear(), today.getMonth(), today.getDate());

  return (
    <div style={{
      background: "#fff",
      border: "1.5px solid #fdeef3",
      borderRadius: 20,
      overflow: "hidden",
      boxShadow: "0 4px 24px rgba(200,120,190,0.08)",
    }}>
      {/* ── Header ── */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "1rem 1.25rem",
        background: "linear-gradient(135deg,#fef7f9,#f5f2ff)",
        borderBottom: "1px solid #fdeef3",
      }}>
        <button
          onClick={prevMonth}
          style={{
            width: 32, height: 32, borderRadius: 8, border: "1px solid #fad5e4",
            background: "#fff", cursor: "pointer", display: "flex",
            alignItems: "center", justifyContent: "center",
            color: "#9575f0", fontSize: "1rem",
            transition: "all 0.18s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background="#f5f2ff"; e.currentTarget.style.borderColor="#b8a6f8"; }}
          onMouseLeave={e => { e.currentTarget.style.background="#fff";    e.currentTarget.style.borderColor="#fad5e4"; }}
        >‹</button>

        <div style={{ textAlign: "center" }}>
          <div style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.12rem", fontWeight: 400, color: "#1c1828",
          }}>
            {MONTHS[viewM]} {viewY}
          </div>
          {loading && (
            <div style={{ fontSize: "0.62rem", color: "#9575f0", marginTop: "0.1rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.3rem" }}>
              <span style={{ width: 8, height: 8, border: "1.5px solid #d6ccfc", borderTopColor: "#7c4fe0", borderRadius: "50%", animation: "spinAnim 0.7s linear infinite", display: "inline-block" }} />
              loading availability…
            </div>
          )}
        </div>

        <button
          onClick={nextMonth}
          style={{
            width: 32, height: 32, borderRadius: 8, border: "1px solid #fad5e4",
            background: "#fff", cursor: "pointer", display: "flex",
            alignItems: "center", justifyContent: "center",
            color: "#9575f0", fontSize: "1rem",
            transition: "all 0.18s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background="#f5f2ff"; e.currentTarget.style.borderColor="#b8a6f8"; }}
          onMouseLeave={e => { e.currentTarget.style.background="#fff";    e.currentTarget.style.borderColor="#fad5e4"; }}
        >›</button>
      </div>

      {/* ── Weekday labels ── */}
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(7,1fr)",
        borderBottom: "1px solid #fdeef3",
      }}>
        {WDAYS.map(d => (
          <div key={d} style={{
            textAlign: "center", padding: "0.45rem 0",
            fontSize: "0.62rem", letterSpacing: "0.1em",
            color: "#b8a6f8", fontWeight: 500,
            textTransform: "uppercase",
          }}>{d}</div>
        ))}
      </div>

      {/* ── Day cells ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)" }}>
        {cells.map((day, idx) => {
          if (!day) return <div key={`e${idx}`} />;
          const ds     = fmt(viewY, viewM, day);
          const isPast = ds < todayStr;
          const isToday= ds === todayStr;
          const isSel  = ds === selectedDate;
          const meta   = getDayMeta(day);

          return (
            <div
              key={day}
              onClick={() => !isPast && handleDayClick(ds)}
              title={ds}
              style={{
                aspectRatio: "1",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexDirection: "column", gap: "3px",
                cursor: isPast ? "not-allowed" : "pointer",
                fontSize: "0.82rem",
                position: "relative",
                transition: "all 0.18s",
                background: isSel
                  ? "linear-gradient(135deg,#ed7aaa,#7c4fe0)"
                  : "transparent",
                borderRadius: isSel ? "50%" : undefined,
                color: isPast ? "#d6ccfc"
                  : isSel   ? "#fff"
                  : isToday ? "#7c4fe0"
                  : "#3d3748",
                fontWeight: isToday || isSel ? 500 : 300,
              }}
              onMouseEnter={e => { if (!isPast && !isSel) e.currentTarget.style.background = "#f5f2ff"; }}
              onMouseLeave={e => { if (!isPast && !isSel) e.currentTarget.style.background = "transparent"; }}
            >
              {day}
              {/* Availability dot */}
              {meta.hasData && !isPast && !isSel && (
                <span style={{
                  width: 5, height: 5, borderRadius: "50%",
                  background: meta.anyAvail ? "#22c07a" : "#e05252",
                  flexShrink: 0,
                }} />
              )}
              {/* Today ring */}
              {isToday && !isSel && (
                <span style={{
                  position: "absolute", inset: "4px", borderRadius: "50%",
                  border: "1.5px solid #b8a6f8", pointerEvents: "none",
                }} />
              )}
            </div>
          );
        })}
      </div>

      {/* ── Legend ── */}
      <div style={{
        padding: "0.7rem 1rem",
        borderTop: "1px solid #fdeef3",
        display: "flex", gap: "1.2rem", justifyContent: "center",
        background: "#fef7f9",
      }}>
        {[
          { color: "#22c07a", label: "Available" },
          { color: "#e05252", label: "Reserved" },
        ].map(({ color, label }) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: color, flexShrink: 0 }} />
            <span style={{ fontSize: "0.65rem", color: "#a09ab0" }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
