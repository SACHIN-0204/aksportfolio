import { createContext, useContext, useEffect, useMemo, useState } from "react";

const BasketContext = createContext(null);
const KEY = "ak_basket";

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
}

export function BasketProvider({ children }) {
  const [items, setItems] = useState(load);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* storage unavailable */ } }, [items]);

  const value = useMemo(() => ({
    items,
    count: items.reduce((n, i) => n + i.qty, 0),
    total: items.reduce((n, i) => n + (i.price != null ? i.price * i.qty : 0), 0),
    hasUnpriced: items.some(i => i.price == null),
    add: p => setItems(list => list.some(i => i.id === p._id)
      ? list.map(i => i.id === p._id ? { ...i, qty: i.qty + 1 } : i)
      : [...list, { id: p._id, name: p.name, category: p.category, unit: p.unit || "", price: p.price ?? null, qty: 1 }]),
    setQty: (id, qty) => setItems(list => qty < 1 ? list.filter(i => i.id !== id) : list.map(i => i.id === id ? { ...i, qty } : i)),
    clear: () => setItems([])
  }), [items]);

  return <BasketContext.Provider value={value}>{children}</BasketContext.Provider>;
}

export function useBasket() { return useContext(BasketContext); }
