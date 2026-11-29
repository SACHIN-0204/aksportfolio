const s = { fill: "none", strokeLinejoin: "round", strokeWidth: 2 };

export function artType(category = "", name = "") {
  const t = `${category} ${name}`.toLowerCase();
  if (/oil|ghee|butter/.test(t)) return "oil";
  if (/namkeen|snack|chips|biscuit|sev|bhujia|chocolate/.test(t)) return "snack";
  if (/household|clean|soap|detergent|wash|brush|home/.test(t)) return "home";
  if (/spice|masala|powder|haldi|mirch|salt/.test(t)) return "spice";
  if (/tea|coffee|beverage|drink|juice/.test(t)) return "tea";
  return "grain";
}

const drawings = {
  grain: <><path d="M22 20Q40 12 58 20L64 66Q40 74 16 66Z" fill="#E8C98A" stroke="#8A6A2F" {...s}/><path d="M26 22Q40 29 54 22" stroke="#8A6A2F" {...s}/><rect x="28" y="38" width="24" height="14" rx="3" fill="#FBF6EA"/></>,
  oil: <><path d="M34 8h12v10l8 9v41a4 4 0 0 1-4 4H30a4 4 0 0 1-4-4V27l8-9z" fill="#F2B01E" stroke="#9A6B00" {...s}/><rect x="33" y="5" width="14" height="6" rx="2" fill="#6b2a20"/><rect x="30" y="38" width="20" height="18" rx="3" fill="#FBF6EA"/></>,
  snack: <><path d="M16 12l5 3 5-3 5 3 5-3 5 3 5-3 5 3 5-3 3 56H13z" fill="#C8402A" stroke="#7A1F10" {...s}/><circle cx="40" cy="40" r="13" fill="#F2B01E"/><path d="M34 40h12M40 34v12" stroke="#7A1F10" strokeWidth="3"/></>,
  home: <><rect x="18" y="14" width="44" height="56" rx="5" fill="#2F7FBF" stroke="#174A75" {...s}/><rect x="18" y="14" width="44" height="12" fill="#174A75"/><rect x="26" y="34" width="28" height="20" rx="3" fill="#FBF6EA"/></>,
  spice: <><rect x="22" y="12" width="36" height="10" rx="3" fill="#6b2a20"/><path d="M24 22h32l3 12v30a5 5 0 0 1-5 5H26a5 5 0 0 1-5-5V34z" fill="#D9822B" stroke="#7A4310" {...s}/><rect x="28" y="38" width="24" height="16" rx="3" fill="#FBF6EA"/></>,
  tea: <><rect x="20" y="16" width="40" height="54" rx="4" fill="#4E8A5B" stroke="#255232" {...s}/><rect x="20" y="16" width="40" height="10" fill="#255232"/><path d="M30 48c0-8 6-12 10-12 0 8-4 12-10 12z" fill="#FBF6EA"/></>
};

export default function ProductArt({ category, name, type }) {
  const t = type || artType(category, name);
  return <div className={`art art-${t}`} role="img" aria-label={name || category || "Grocery product"}>
    <svg viewBox="0 0 80 80" aria-hidden="true">{drawings[t]}</svg>
  </div>;
}
