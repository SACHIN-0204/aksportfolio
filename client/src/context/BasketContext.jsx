import { createContext, useContext, useEffect, useMemo, useState } from "react";

const BasketContext = createContext(null);
const KEY = "ak_basket";
const LAST = "ak_last_order";
const PROFILE = "ak_profile";

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
}

export function BasketProvider({ children }) {
  const [items, setItems] = useState(() => read(KEY, []));
  const [lastOrder, setLastOrder] = useState(() => read(LAST, []));
  const [profile, setProfileState] = useState(() => read(PROFILE, { name: "", phone: "", address: "" }));
  useEffect(() => { write(KEY, items); }, [items]);

  const value = useMemo(() => ({
    items,
    count: items.reduce((n, i) => n + i.qty, 0),
    total: items.reduce((n, i) => n + (i.price != null ? i.price * i.qty : 0), 0),
    hasUnpriced: items.some(i => i.price == null),
    qtyOf: id => items.find(i => i.id === id)?.qty || 0,
    add: p => setItems(list => list.some(i => i.id === p._id)
      ? list.map(i => i.id === p._id ? { ...i, qty: i.qty + 1 } : i)
      : [...list, { id: p._id, name: p.name, category: p.category, unit: p.unit || "", price: p.price ?? null, qty: 1 }]),
    setQty: (id, qty) => setItems(list => qty < 1 ? list.filter(i => i.id !== id) : list.map(i => i.id === id ? { ...i, qty } : i)),
    clear: () => setItems([]),
    // Remember the order that was sent so regular customers can repeat it with one tap
    lastOrder,
    saveLastOrder: () => { if (items.length) { setLastOrder(items); write(LAST, items); } },
    repeatLastOrder: () => setItems(lastOrder),
    profile,
    setProfile: p => { setProfileState(p); write(PROFILE, p); }
  }), [items, lastOrder, profile]);

  return <BasketContext.Provider value={value}>{children}</BasketContext.Provider>;
}

export function useBasket() { return useContext(BasketContext); }
