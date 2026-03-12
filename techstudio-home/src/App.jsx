import { useState, useCallback } from "react";
import "./styles/globals.css";

import Navbar          from "./components/Navbar";
import Footer          from "./components/Footer";
import Calendar        from "./components/Calendar";
import StudioList      from "./components/StudioList";
import ReservationForm from "./components/ReservationForm";
import SpecialOffer    from "./components/SpecialOffer";
import AboutCompany    from "./components/AboutCompany";

// ── Toast helper ──────────────────────────────────────────────
function Toast({ message, onDone }) {
  useState(() => { const t = setTimeout(onDone, 3200); return () => clearTimeout(t); });
  return (
    <div style={{
      position: "fixed", bottom: "1.75rem", right: "1.75rem", zIndex: 900,
      background: "#fff", borderLeft: "4px solid #22c07a",
      borderRadius: 14, padding: "0.9rem 1.3rem",
      fontSize: "0.83rem", boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
      animation: "fadeUp 0.3s ease", display: "flex", alignItems: "center", gap: "0.5rem",
      maxWidth: 320,
    }}>
      <span style={{ fontSize: "1rem" }}>✓</span> {message}
    </div>
  );
}

export default function App() {
  const [selectedDate,   setSelectedDate]   = useState(null);
  const [availability,   setAvailability]   = useState(null);
  const [showReservation, setShowReservation] = useState(false);
  const [preStudio,      setPreStudio]      = useState(null);
  const [toast,          setToast]          = useState(null);

  const openBook = useCallback((studio = null) => {
    setPreStudio(studio);
    setShowReservation(true);
  }, []);

  const closeBook = useCallback(() => {
    setShowReservation(false);
    setPreStudio(null);
  }, []);

  return (
    <>
      {/* ── Navigation ── */}
      <Navbar onBook={() => openBook()} />

      {/* ── Hero ── */}
      <section style={{
        background: "linear-gradient(135deg, #fef7f9 0%, #f5f2ff 48%, #fdeef3 100%)",
        padding: "6rem 1.5rem 5rem",
        textAlign: "center",
        position: "relative", overflow: "hidden",
      }}>
        {/* Decorative blobs */}
        {[
          { top: "-90px",  left:  "-80px",  w: 380, c: "rgba(237,122,170,0.14)" },
          { bottom: "-70px", right: "-70px", w: 320, c: "rgba(124,79,224,0.13)"  },
          { top: "30%",    left:  "40%",    w: 200, c: "rgba(200,160,255,0.09)"  },
        ].map((b, i) => (
          <div key={i} style={{
            position: "absolute", borderRadius: "50%",
            width: b.w, height: b.w,
            background: b.c, filter: "blur(72px)",
            top: b.top, right: b.right, bottom: b.bottom, left: b.left,
            pointerEvents: "none",
          }} />
        ))}

        <div style={{ position: "relative", maxWidth: 640, margin: "0 auto" }}>
          <p className="eyebrow animate-fadeUp" style={{ marginBottom: "1rem" }}>
            ✦ Tangier's Creative Hub
          </p>
          <h1
            className="heading-xl animate-fadeUp delay-1"
            style={{ marginBottom: "1.25rem" }}
          >
            Your{" "}
            <em style={{
              fontStyle: "italic",
              background: "linear-gradient(135deg,#ed7aaa,#7c4fe0)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>Vision</em>{" "}
            Deserves<br />a Perfect Space
          </h1>
          <p
            className="body-md animate-fadeUp delay-2"
            style={{ maxWidth: 450, margin: "0 auto 2.5rem" }}
          >
            Five professionally designed studios for photographers, videographers,
            podcasters, and content creators in Tangier.
          </p>

          <div
            className="animate-fadeUp delay-3"
            style={{ display: "flex", gap: "0.85rem", justifyContent: "center", flexWrap: "wrap" }}
          >
            <button
              className="btn btn-primary btn-lg"
              onClick={() => openBook()}
            >
              Reserve a Studio
            </button>
            <a href="#booking">
              <button className="btn btn-outline btn-lg">
                Check Availability
              </button>
            </a>
          </div>

          {/* Trust chips */}
          <div
            className="animate-fadeUp delay-4"
            style={{ display: "flex", gap: "1.8rem", justifyContent: "center", marginTop: "2.5rem", flexWrap: "wrap" }}
          >
            {["✓ Instant Booking", "✓ Pro Equipment", "✓ Flexible Hours", "✓ 5 Studios"].map(t => (
              <span key={t} style={{ fontSize: "0.73rem", color: "#9575f0", letterSpacing: "0.03em" }}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Booking + Calendar + Studio List ── */}
      <section id="booking" className="section" style={{ background: "#fff" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p className="eyebrow">Live Availability</p>
            <h2 className="heading-lg" style={{ color: "#1c1828" }}>
              Select a Date to See{" "}
              <em style={{
                fontStyle: "italic",
                background: "linear-gradient(135deg,#ed7aaa,#7c4fe0)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              }}>Available Studios</em>
            </h2>
            <p className="body-md" style={{ maxWidth: 440, margin: "0.7rem auto 0" }}>
              Click any date on the calendar to check real-time studio availability.
            </p>
          </div>

          {/* Ornamental divider */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.6rem", marginBottom: "2.5rem" }}>
            <div style={{ height: 1, width: 52, background: "linear-gradient(to right, transparent, #f5adc8)" }} />
            <span style={{ color: "#9575f0", fontSize: "0.9rem" }}>✦</span>
            <div style={{ height: 1, width: 52, background: "linear-gradient(to left, transparent, #b8a6f8)" }} />
          </div>

          {/* Two-col: Calendar + Studios */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "320px 1fr",
            gap: "2.5rem",
            alignItems: "start",
          }}>
            {/* Calendar (sticky on desktop) */}
            <div style={{ position: "sticky", top: "76px" }}>
              <Calendar
                selectedDate={selectedDate}
                onSelectDate={setSelectedDate}
                onAvailabilityLoad={setAvailability}
              />

              {/* Prompt */}
              {!selectedDate && (
                <div style={{
                  marginTop: "1rem", padding: "0.9rem 1.1rem",
                  background: "linear-gradient(135deg,#f5f2ff,#fef7f9)",
                  borderRadius: 14, border: "1px solid #ede8ff",
                  textAlign: "center",
                }}>
                  <p style={{ fontSize: "0.8rem", color: "#9575f0", lineHeight: 1.65 }}>
                    ← Click a date to check real-time studio availability
                  </p>
                </div>
              )}
            </div>

            {/* Studio grid */}
            <StudioList
              selectedDate={selectedDate}
              availability={availability}
              onBook={openBook}
            />
          </div>
        </div>

        {/* Responsive collapse to single col */}
        <style>{`
          @media (max-width: 900px) {
            #booking .container > div:last-child {
              grid-template-columns: 1fr !important;
            }
            #booking .container > div:last-child > div:first-child {
              position: static !important;
            }
          }
        `}</style>
      </section>

      {/* ── Special Offers ── */}
      <SpecialOffer onBook={() => openBook()} />

      {/* ── About ── */}
      <AboutCompany />

      {/* ── Footer ── */}
      <Footer />

      {/* ── Reservation Modal ── */}
      {showReservation && (
        <ReservationForm
          preselectedStudio={preStudio}
          preselectedDate={selectedDate}
          onClose={closeBook}
        />
      )}

      {/* ── Toast ── */}
      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
    </>
  );
}
