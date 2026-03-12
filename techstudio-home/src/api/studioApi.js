/**
 * TechStudio API Service
 * ─────────────────────────────────────────────────────────────────────
 * Base URL pulled from REACT_APP_API_URL in .env
 * Example .env:  REACT_APP_API_URL=http://localhost:8000/api
 *
 * Laravel API endpoints expected:
 *  GET  /api/studios                              → all studios
 *  GET  /api/studios/:id                          → single studio
 *  GET  /api/studios/availability?date=YYYY-MM-DD → availability for all studios
 *  POST /api/reservations                         → create reservation
 *  GET  /api/offers                               → active special offers
 */

const BASE = process.env.REACT_APP_API_URL || "/api";

// ── Low-level helper ─────────────────────────────────────────
async function req(path, opts = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      Accept:         "application/json",
      ...(opts.headers || {}),
    },
    ...opts,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({ message: `HTTP ${res.status}` }));
    throw new Error(body.message || `HTTP ${res.status}`);
  }
  return res.json();
}

// ── Studios ──────────────────────────────────────────────────
/**
 * GET /api/studios
 * @returns { data: Studio[] }
 */
export const getStudios = () => req("/studios");

/**
 * GET /api/studios/:id
 * @returns { data: Studio }
 */
export const getStudio = (id) => req(`/studios/${id}`);

/**
 * GET /api/studios/availability?date=YYYY-MM-DD
 * @returns { data: { studio_id, date, status, price }[] }
 */
export const getAvailability = (date) =>
  req(`/studios/availability?date=${date}`);

// ── Reservations ─────────────────────────────────────────────
/**
 * POST /api/reservations
 * body: { studio_id, date, time_slot, hours, name, email, phone }
 * @returns { data: { id, ...reservation } }
 */
export const createReservation = (data) =>
  req("/reservations", { method: "POST", body: JSON.stringify(data) });

// ── Offers ───────────────────────────────────────────────────
/**
 * GET /api/offers
 * @returns { data: Offer[] }
 */
export const getOffers = () => req("/offers");

// ── Mock data (fallback when backend unavailable) ─────────────

export const STUDIOS = [
  {
    id: 1, name: "Full Access Studio", badge: "Premium",
    tagline: "The complete professional experience",
    description:
      "Our flagship space — complete professional setup for large-scale productions, music videos, and full-day creative sessions with every piece of gear you could need.",
    features: ["Full 4K lighting rig", "4K cinema camera", "Pro sound system", "White & green cyc walls", "Wardrobe & makeup room", "Tethered shooting station"],
    price_per_hour: 90, min_hours: 2, color: "#b87aff",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&q=75",
    gallery: [
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&q=75",
      "https://images.unsplash.com/photo-1581092160562-40aa08e12e2c?w=700&q=70",
    ],
  },
  {
    id: 2, name: "White Screen Studio", badge: "Popular",
    tagline: "Infinity white for flawless shots",
    description:
      "Seamless white cyclorama studio designed for product photography, fashion editorials, and any shoot that demands a clean, infinite white background.",
    features: ["Seamless white cyc", "Studio strobes ×6", "Reflector & diffuser set", "Product display table", "Tethering station", "Prop rolling rack"],
    price_per_hour: 60, min_hours: 2, color: "#f472b6",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=75",
    gallery: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=75",
      "https://images.unsplash.com/photo-1526816137703-14f7509b9dc6?w=700&q=70",
    ],
  },
  {
    id: 3, name: "Girly Space", badge: "Trending",
    tagline: "Instagrammable at every angle",
    description:
      "Aesthetic pink-toned studio crafted for beauty creators, fashion influencers, and lifestyle shoots. Every corner is a perfect backdrop.",
    features: ["Curated pastel backdrops", "Ring light collection ×4", "Full vanity mirror wall", "Neon sign set", "Floral prop corner", "Cozy lounge nook"],
    price_per_hour: 50, min_hours: 1, color: "#ff7096",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=75",
    gallery: [
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=75",
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=700&q=70",
    ],
  },
  {
    id: 4, name: "Podcast Space", badge: "Creator",
    tagline: "Broadcast-grade audio & video",
    description:
      "Acoustically engineered studio for podcasts, interviews, and live-streaming content — fully wired and ready to go the moment you walk in.",
    features: ["Acoustic foam panels", "4-seat podcast desk", "Shure SM7B ×4", "SSL mixer & interface", "Multi-camera streaming", "Soundproofed booth"],
    price_per_hour: 45, min_hours: 2, color: "#6e8eff",
    image: "https://images.unsplash.com/photo-1589903308904-1010c2294adc?w=800&q=75",
    gallery: [
      "https://images.unsplash.com/photo-1589903308904-1010c2294adc?w=800&q=75",
      "https://images.unsplash.com/photo-1478737270197-c47e2e2d7f5d?w=700&q=70",
    ],
  },
  {
    id: 5, name: "Content Space", badge: "Versatile",
    tagline: "One booking, five setups",
    description:
      "Multi-set studio designed for social media creators — five switchable backdrops and full creator gear included in every booking.",
    features: ["5 switchable backdrops", "LED panel array", "Teleprompter system", "Gimbal & tripod set", "Full props wardrobe", "On-site edit workstation"],
    price_per_hour: 55, min_hours: 1, color: "#a38bff",
    image: "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=800&q=75",
    gallery: [
      "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=800&q=75",
      "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=700&q=70",
    ],
  },
];

export const OFFERS = [
  {
    id: 1, icon: "🎟️", label: "Most Popular",
    title: "Creator Monthly Pass",
    tagline: "Unlimited creativity, one flat price",
    description: "Book any combination of Content Space & Podcast Space sessions throughout the month with zero per-session fees.",
    discount: 30, promo: "CREATOR30", price: 890,
    expires: "2026-04-30",
  },
  {
    id: 2, icon: "📅", label: "Weekend Deal",
    title: "Weekend Bundle",
    tagline: "Shoot more, pay less on weekends",
    description: "Reserve any studio Saturday + Sunday in the same booking and receive 20% off the combined total automatically.",
    discount: 20, promo: "WKND20", price: null,
    expires: "2026-12-31",
  },
  {
    id: 3, icon: "✨", label: "First Time",
    title: "First Shoot Deal",
    tagline: "Welcome to TechStudio",
    description: "New to TechStudio? Your first single-day booking in any studio comes with 15% off — no conditions.",
    discount: 15, promo: "FIRST15", price: null,
    expires: "2026-12-31",
  },
];

/** Generate mock availability per date */
export function mockAvailability(date, studios = STUDIOS) {
  const seed = new Date(date).getDate() + new Date(date).getMonth();
  return studios.map((s) => ({
    studio_id: s.id,
    date,
    status: (s.id + seed) % 3 === 0 ? "reserved" : "available",
    price: s.price_per_hour,
  }));
}
