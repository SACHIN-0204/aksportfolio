const env = import.meta.env;

// Indian numbers: if the owner types a 10-digit number, add the country code 91 so wa.me links work.
function waNumber(raw = "") {
  const d = String(raw).replace(/\D/g, "");
  if (d.length === 10) return `91${d}`;
  if (d.length === 11 && d.startsWith("0")) return `91${d.slice(1)}`;
  return d;
}

const address = env.VITE_STORE_ADDRESS || "Ambamoliya, Indore, Madhya Pradesh";
const phone = env.VITE_STORE_PHONE || "";

export const store = {
  name: "Abhishek Kirana Store",
  phone,
  whatsapp: waNumber(env.VITE_STORE_WHATSAPP || phone),
  address,
  hours: env.VITE_STORE_HOURS || "Mon–Sun · 8:00 AM – 10:00 PM",
  // Opening/closing hour (24h clock) used for the "Open now / Closed" badge
  openHour: Number(env.VITE_STORE_OPEN_HOUR ?? 8),
  closeHour: Number(env.VITE_STORE_CLOSE_HOUR ?? 22),
  mapUrl: env.VITE_STORE_MAP_URL || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
  upi: env.VITE_STORE_UPI || "",
  reviewUrl: env.VITE_STORE_REVIEW_URL || "", // your Google review link; shown after a happy 4-5 star rating
  delivery: env.VITE_STORE_DELIVERY || "",       // e.g. "Free home delivery within 3 km above ₹300"
  deliveryHi: env.VITE_STORE_DELIVERY_HI || ""   // optional Hindi version
};

// Store hours are in India time, whatever the visitor's phone clock says.
export function isOpenNow(date = new Date()) {
  const hour = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hour12: false, timeZone: "Asia/Kolkata" }).format(date)) % 24;
  return hour >= store.openHour && hour < store.closeHour;
}
