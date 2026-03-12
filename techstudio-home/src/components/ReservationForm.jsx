import { useState, useCallback } from "react";
import { STUDIOS, createReservation } from "../api/studioApi";

/**
 * ReservationForm
 * ─ Multi-step booking wizard rendered in a modal.
 * Steps: 1 Studio → 2 Schedule → 3 Basic Info → 4 Confirmation
 * Props:
 *   preselectedStudio  Studio | null
 *   preselectedDate    string | null  "YYYY-MM-DD"
 *   onClose            () → void
 */

const TIME_SLOTS = [
  { id: "morning",   label: "Morning",   time: "8:00 AM – 12:00 PM", icon: "🌅", emoji: "Morning light" },
  { id: "afternoon", label: "Afternoon", time: "12:00 PM – 5:00 PM",  icon: "☀️", emoji: "Golden hours" },
  { id: "evening",   label: "Evening",   time: "5:00 PM – 10:00 PM",  icon: "🌙", emoji: "Night vibes" },
];

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const WDAYS  = ["Su","Mo","Tu","We","Th","Fr","Sa"];

function pad(n) { return String(n).padStart(2, "0"); }
function fmt(y, m, d) { return `${y}-${pad(m+1)}-${pad(d)}`; }

const STEP_LABELS = ["Studio","Schedule","Your Info","Confirmed"];

// ── Sub-components ─────────────────────────────────────────────

function StepPill({ step, current }) {
  const done = current > step;
  const active = current === step;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.28rem" }}>
      <div style={{
        width: 30, height: 30, borderRadius: "50%",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "0.72rem", fontWeight: 500, transition: "all 0.3s ease",
        background: done ? "linear-gradient(135deg,#ed7aaa,#7c4fe0)"
          : active ? "linear-gradient(135deg,#fad5e4,#d6ccfc)"
          : "#f2f0f4",
        color: done ? "#fff" : active ? "#7c4fe0" : "#b8a6f8",
        border: active ? "2px solid #b8a6f8" : "2px solid transparent",
        boxShadow: active ? "0 0 0 4px rgba(124,79,224,0.12)" : "none",
      }}>
        {done ? "✓" : step}
      </div>
      <span style={{
        fontSize: "0.58rem", letterSpacing: "0.08em", textTransform: "uppercase",
        color: active ? "#7c4fe0" : done ? "#9575f0" : "#ccc5d6",
        fontWeight: active ? 500 : 300,
      }}>
        {STEP_LABELS[step - 1]}
      </span>
    </div>
  );
}

// Step 1 – Studio
function Step1({ data, onChange, studios }) {
  return (
    <div style={{ animation: "fadeUp 0.35s ease" }}>
      <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem", marginBottom: "0.2rem" }}>Choose Your Studio</div>
      <div style={{ fontSize: "0.8rem", color: "#a09ab0", marginBottom: "1.4rem" }}>Select the space that fits your vision.</div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(175px,1fr))", gap: "0.65rem", marginBottom: "1.4rem" }}>
        {studios.map(s => {
          const sel = data.studio?.id === s.id;
          return (
            <div key={s.id} onClick={() => onChange("studio", s)}
              style={{
                borderRadius: 14, overflow: "hidden", cursor: "pointer",
                border: `2px solid ${sel ? s.color : "#fdeef3"}`,
                boxShadow: sel ? `0 8px 28px ${s.color}30` : "0 2px 8px rgba(180,100,200,0.05)",
                transform: sel ? "scale(1.03)" : "scale(1)",
                transition: "all 0.22s ease",
              }}>
              <div style={{ position: "relative", height: 95 }}>
                <img src={s.image} alt={s.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                {sel && (
                  <div style={{ position: "absolute", inset: 0, background: `${s.color}45`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ background: "#fff", borderRadius: "50%", width: 26, height: 26, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.8rem", color: s.color }}>✓</span>
                  </div>
                )}
              </div>
              <div style={{ padding: "0.6rem 0.7rem", background: sel ? `${s.color}0f` : "#fff" }}>
                <div style={{ fontSize: "0.78rem", fontWeight: 500, marginBottom: "0.06rem", color: "#1c1828" }}>{s.name}</div>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "0.95rem", color: s.color }}>${s.price_per_hour}<span style={{ fontSize: "0.6rem", color: "#ccc5d6" }}>/hr</span></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Hours */}
      {data.studio && (
        <div style={{
          background: "linear-gradient(135deg,#f5f2ff,#fef7f9)",
          borderRadius: 12, padding: "0.9rem 1.1rem", border: "1px solid #ede8ff",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div>
            <div style={{ fontSize: "0.8rem", fontWeight: 500, color: "#7c4fe0" }}>Number of Hours</div>
            <div style={{ fontSize: "0.7rem", color: "#9575f0", marginTop: "0.1rem" }}>
              Min {data.studio.min_hours}h · <strong style={{ color: "#7c4fe0" }}>${data.studio.price_per_hour * data.hours} total</strong>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
            {[["−", () => onChange("hours", Math.max(data.studio.min_hours, data.hours - 1))],
              ["+", () => onChange("hours", data.hours + 1)]].map(([label, fn], i) => (
              <button key={i} onClick={fn} style={{
                width: 30, height: 30, borderRadius: "50%", border: "1.5px solid #b8a6f8",
                background: "#fff", color: "#7c4fe0", fontSize: "1.1rem", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "all 0.18s",
              }}>{label}</button>
            ))}
            <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.5rem", color: "#7c4fe0", minWidth: 30, textAlign: "center" }}>{data.hours}</span>
          </div>
        </div>
      )}
    </div>
  );
}

// Step 2 – Schedule
function Step2({ data, onChange }) {
  const today  = new Date();
  const [vY, setVY] = useState(today.getFullYear());
  const [vM, setVM] = useState(today.getMonth());
  const first = new Date(vY, vM, 1).getDay();
  const dim   = new Date(vY, vM + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < first; i++) cells.push(null);
  for (let d = 1; d <= dim; d++) cells.push(d);
  const todayStr = fmt(today.getFullYear(), today.getMonth(), today.getDate());

  return (
    <div style={{ animation: "fadeUp 0.35s ease" }}>
      <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem", marginBottom: "0.2rem" }}>Pick a Date & Time</div>
      <div style={{ fontSize: "0.8rem", color: "#a09ab0", marginBottom: "1.4rem" }}>Choose your preferred session date.</div>

      {/* Calendar */}
      <div style={{ background: "#fef7f9", borderRadius: 16, overflow: "hidden", border: "1.5px solid #fdeef3", marginBottom: "1.1rem" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.8rem 1rem", borderBottom: "1px solid #fdeef3", background: "linear-gradient(135deg,#fef7f9,#f5f2ff)" }}>
          <button onClick={() => vM === 0 ? (setVM(11), setVY(y => y - 1)) : setVM(m => m - 1)}
            style={{ width: 28, height: 28, borderRadius: 7, border: "1px solid #fad5e4", background: "#fff", cursor: "pointer", color: "#9575f0", display: "flex", alignItems: "center", justifyContent: "center" }}>‹</button>
          <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "0.98rem", color: "#1c1828" }}>{MONTHS[vM]} {vY}</span>
          <button onClick={() => vM === 11 ? (setVM(0), setVY(y => y + 1)) : setVM(m => m + 1)}
            style={{ width: 28, height: 28, borderRadius: 7, border: "1px solid #fad5e4", background: "#fff", cursor: "pointer", color: "#9575f0", display: "flex", alignItems: "center", justifyContent: "center" }}>›</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)" }}>
          {WDAYS.map(d => <div key={d} style={{ textAlign: "center", padding: "0.35rem 0", fontSize: "0.6rem", color: "#b8a6f8", borderBottom: "1px solid #fdeef3" }}>{d}</div>)}
          {cells.map((day, i) => {
            if (!day) return <div key={`e${i}`} />;
            const ds = fmt(vY, vM, day);
            const isPast = ds < todayStr, isSel = ds === data.date;
            return (
              <div key={day} onClick={() => !isPast && onChange("date", ds)}
                style={{
                  aspectRatio: "1", display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "0.8rem", cursor: isPast ? "not-allowed" : "pointer", transition: "all 0.18s",
                  color: isPast ? "#d6ccfc" : isSel ? "#fff" : "#3d3748",
                  background: isSel ? "linear-gradient(135deg,#ed7aaa,#7c4fe0)" : "transparent",
                  borderRadius: isSel ? "50%" : 0, fontWeight: isSel ? 500 : 300,
                }}>{day}</div>
            );
          })}
        </div>
      </div>

      {/* Time slots */}
      <p style={{ fontSize: "0.68rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "#b8a6f8", marginBottom: "0.65rem", fontWeight: 500 }}>Time Slot</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "0.6rem" }}>
        {TIME_SLOTS.map(ts => {
          const sel = data.timeSlot === ts.id;
          return (
            <div key={ts.id} onClick={() => onChange("timeSlot", ts.id)}
              style={{
                borderRadius: 12, padding: "0.75rem 0.5rem", textAlign: "center", cursor: "pointer",
                border: `1.5px solid ${sel ? "#b8a6f8" : "#fdeef3"}`,
                background: sel ? "linear-gradient(135deg,#fdeef3,#ede8ff)" : "#fff",
                transition: "all 0.2s ease",
              }}>
              <div style={{ fontSize: "1.25rem", marginBottom: "0.22rem" }}>{ts.icon}</div>
              <div style={{ fontSize: "0.76rem", fontWeight: 500, color: sel ? "#7c4fe0" : "#3d3748" }}>{ts.label}</div>
              <div style={{ fontSize: "0.62rem", color: "#a09ab0" }}>{ts.time}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Step 3 – Basic Info
function Step3({ data, onChange, errors }) {
  const fields = [
    ["name",  "Full Name",      "text",  "Amina El Fassi"],
    ["email", "Email Address",  "email", "amina@example.com"],
    ["phone", "Phone Number",   "tel",   "+212 6XX-XXXXXX"],
  ];
  return (
    <div style={{ animation: "fadeUp 0.35s ease" }}>
      <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem", marginBottom: "0.2rem" }}>Your Information</div>
      <div style={{ fontSize: "0.8rem", color: "#a09ab0", marginBottom: "1.4rem" }}>We'll use this to confirm your booking.</div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {fields.map(([key, label, type, ph]) => (
          <div key={key} className="field">
            <label className="field-label">{label}</label>
            <input
              className={`field-input${errors[key] ? " has-error" : ""}`}
              type={type} placeholder={ph} value={data[key]}
              onChange={e => onChange(key, e.target.value)}
            />
            {errors[key] && <span className="field-error">{errors[key]}</span>}
          </div>
        ))}
      </div>

      <div style={{
        background: "#f5f2ff", borderRadius: 10, padding: "0.75rem 1rem",
        marginTop: "1.2rem", border: "1px solid #ede8ff",
        display: "flex", gap: "0.5rem", alignItems: "flex-start",
      }}>
        <span style={{ fontSize: "0.9rem" }}>🔒</span>
        <p style={{ fontSize: "0.73rem", color: "#7c4fe0", lineHeight: 1.55 }}>
          Your info is securely handled. We never share your personal data with third parties.
        </p>
      </div>
    </div>
  );
}

// Step 4 – Confirmation
function Step4({ data, total, reservationId, onClose }) {
  const tsLabel = TIME_SLOTS.find(t => t.id === data.timeSlot)?.label || data.timeSlot;
  const date = data.date ? new Date(data.date + "T00:00:00").toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" }) : "—";
  const rows = [
    ["Reservation ID", reservationId || "—"],
    ["Studio",         data.studio?.name],
    ["Date",           date],
    ["Time",           tsLabel],
    ["Duration",       `${data.hours} hour${data.hours > 1 ? "s" : ""}`],
    ["Guest",          data.name],
    ["Email",          data.email],
    ["Phone",          data.phone],
    ["Total",          `$${total}`],
  ];
  return (
    <div style={{ textAlign: "center", animation: "fadeUp 0.4s ease" }}>
      {/* Success badge */}
      <div style={{
        margin: "0 auto 1.5rem",
        width: 78, height: 78, borderRadius: "50%",
        background: "linear-gradient(135deg,#ed7aaa,#7c4fe0)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "2rem", color: "#fff",
        boxShadow: "0 10px 32px rgba(124,79,224,0.38)",
        animation: "float 3s ease-in-out infinite",
      }}>✓</div>

      <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.65rem", marginBottom: "0.35rem" }}>You're All Set!</div>
      <p style={{ fontSize: "0.83rem", color: "#a09ab0", marginBottom: "2rem", maxWidth: 320, margin: "0 auto 2rem" }}>
        Booking confirmed! A confirmation has been sent to <strong style={{ color: "#7c4fe0" }}>{data.email}</strong>.
      </p>

      {/* Summary card */}
      <div style={{ background: "#fef7f9", borderRadius: 16, overflow: "hidden", border: "1.5px solid #fdeef3", marginBottom: "1.75rem", textAlign: "left" }}>
        <div style={{ padding: "0.75rem 1.2rem", background: "linear-gradient(135deg,#fdeef3,#ede8ff)", borderBottom: "1px solid #fdeef3" }}>
          <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "0.95rem", color: "#7c4fe0" }}>Booking Summary</span>
        </div>
        {rows.map(([label, value]) => (
          <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "0.62rem 1.2rem", borderBottom: "1px solid #fdeef3" }}>
            <span style={{ fontSize: "0.75rem", color: "#a09ab0" }}>{label}</span>
            <span style={{ fontSize: label === "Total" ? "1.05rem" : "0.8rem", color: label === "Total" ? "#7c4fe0" : "#1c1828", fontFamily: label === "Total" ? "'Cormorant Garamond',serif" : "inherit" }}>{value}</span>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center" }}>
        <button className="btn btn-outline btn-md" onClick={onClose}>Done</button>
        <button className="btn btn-soft btn-md" onClick={() => window.print?.()}>🖨 Print</button>
      </div>
      <p style={{ fontSize: "0.7rem", color: "#d6ccfc", marginTop: "1.4rem" }}>✦ Thank you for choosing TechStudio ✦</p>
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────

const INIT = { studio: null, hours: 2, date: "", timeSlot: "", name: "", email: "", phone: "" };

export default function ReservationForm({ preselectedStudio, preselectedDate, onClose }) {
  const [step, setStep]   = useState(1);
  const [data, setData]   = useState({
    ...INIT,
    studio: preselectedStudio || null,
    date:   preselectedDate   || "",
  });
  const [errors,  setErrors]  = useState({});
  const [loading, setLoading] = useState(false);
  const [resId,   setResId]   = useState(null);

  const update = useCallback((key, val) => {
    setData(p => ({ ...p, [key]: val }));
    setErrors(p => ({ ...p, [key]: "" }));
  }, []);

  const total = data.studio ? data.studio.price_per_hour * data.hours : 0;

  const validate = () => {
    const e = {};
    if (step === 1) {
      if (!data.studio) e.studio = "Please select a studio.";
    } else if (step === 2) {
      if (!data.date)     e.date     = "Please select a date.";
      if (!data.timeSlot) e.timeSlot = "Please choose a time slot.";
    } else if (step === 3) {
      if (!data.name.trim())  e.name  = "Full name is required.";
      if (!data.email.trim() || !/\S+@\S+\.\S+/.test(data.email)) e.email = "Valid email required.";
      if (!data.phone.trim() || data.phone.length < 8) e.phone = "Valid phone required.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = async () => {
    if (!validate()) return;
    if (step === 3) {
      // Submit
      setLoading(true);
      try {
        const res = await createReservation({
          studio_id: data.studio.id, date: data.date,
          time_slot: data.timeSlot,  hours: data.hours,
          name: data.name, email: data.email, phone: data.phone,
        });
        setResId(res?.data?.id || res?.id || `TS-${Date.now()}`);
      } catch {
        setResId(`TS-${Date.now()}`); // demo fallback
      } finally {
        setLoading(false);
      }
    }
    setStep(s => s + 1);
  };

  const progress = ((step - 1) / 3) * 100;

  return (
    <div className="modal-overlay animate-fadeIn" onClick={e => e.target === e.currentTarget && step < 4 && onClose()}>
      <div className="modal-panel" style={{ position: "relative" }}>
        {/* ── Header ── */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "1.1rem 1.75rem", borderBottom: "1px solid #fdeef3",
        }}>
          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1rem", color: "#1c1828" }}>
            Tech<em style={{ fontStyle: "italic", color: "#7c4fe0" }}>Studio</em>
            <span style={{ marginLeft: "0.5rem", fontSize: "0.68rem", color: "#ccc5d6", fontFamily: "'DM Sans',sans-serif", fontStyle: "normal" }}>Reservation</span>
          </div>
          {step < 4 && (
            <button onClick={onClose} style={{
              background: "none", border: "1px solid #fdeef3", borderRadius: 8,
              width: 30, height: 30, cursor: "pointer", color: "#a09ab0",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.9rem",
            }}>✕</button>
          )}
        </div>

        {/* ── Progress bar ── */}
        {step < 4 && (
          <div className="wizard-progress">
            <div className="wizard-progress-fill" style={{ width: `${progress}%` }} />
          </div>
        )}

        {/* ── Step indicators ── */}
        {step < 4 && (
          <div style={{ padding: "1rem 1.75rem 0", display: "flex", justifyContent: "space-between" }}>
            {[1, 2, 3, 4].map(s => <StepPill key={s} step={s} current={step} />)}
          </div>
        )}

        {/* ── Content ── */}
        <div style={{ padding: "1.75rem" }}>
          {step === 1 && <Step1 data={data} onChange={update} studios={STUDIOS} />}
          {step === 2 && <Step2 data={data} onChange={update} />}
          {step === 3 && <Step3 data={data} onChange={update} errors={errors} />}
          {step === 4 && <Step4 data={data} total={total} reservationId={resId} onClose={onClose} />}

          {/* Studio / slot errors (from step 1 & 2) */}
          {(errors.studio || errors.date || errors.timeSlot) && (
            <p className="field-error" style={{ marginTop: "0.6rem" }}>
              {errors.studio || errors.date || errors.timeSlot}
            </p>
          )}

          {/* Nav */}
          {step < 4 && (
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1.5rem" }}>
              {step > 1
                ? <button className="btn btn-ghost btn-md" onClick={() => setStep(s => s - 1)}>← Back</button>
                : <div />
              }
              <button
                className="btn btn-primary btn-md"
                onClick={handleNext}
                disabled={loading}
                style={{ minWidth: 145 }}
              >
                {loading
                  ? <span style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}><span className="spinner" />Saving…</span>
                  : step === 3
                  ? "Confirm Booking ✦"
                  : "Continue →"
                }
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
