import { createContext, useContext, useMemo, useState } from "react";
import { features, NEW_FOR_DAYS } from "../features";

const FeaturesContext = createContext(null);
const KEY = "ak_seen_features";

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
}

export function FeaturesProvider({ children }) {
  const [seen, setSeen] = useState(load);
  const value = useMemo(() => ({
    // A feature is "new" until the customer has used it, or until NEW_FOR_DAYS have passed
    isNew: id => {
      const f = features[id];
      if (!f || seen.includes(id)) return false;
      const ageDays = (Date.now() - new Date(f.added).getTime()) / 86400000;
      return ageDays >= 0 ? ageDays < NEW_FOR_DAYS : true;
    },
    markSeen: id => setSeen(list => {
      if (list.includes(id)) return list;
      const next = [...list, id];
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* storage unavailable */ }
      return next;
    })
  }), [seen]);
  return <FeaturesContext.Provider value={value}>{children}</FeaturesContext.Provider>;
}

export function useFeatures() { return useContext(FeaturesContext); }
