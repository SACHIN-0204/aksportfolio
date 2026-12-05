import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, X } from "lucide-react";
import api from "../services/api";
import ProductCard from "../components/ProductCard";
import { useLang } from "../context/LangContext";

function Skeletons() {
  return <div className="product-grid" aria-hidden="true">{Array.from({ length: 6 }, (_, i) => <div className="product-card skeleton" key={i}><div className="product-image"/><div className="product-info"><i/><i/><i/></div></div>)}</div>;
}

export default function Products() {
  const { t } = useLang();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [params, setParams] = useSearchParams();
  const category = params.get("category") || "";
  const setCategory = c => setParams(c ? { category: c } : {});
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [slow, setSlow] = useState(false);
  const [error, setError] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => { api.get("/products/categories").then(r => setCategories(r.data.categories)).catch(() => {}); }, [tick]);

  useEffect(() => {
    setLoading(true); setSlow(false);
    // Free hosts sleep when idle. If the first request takes long, tell the customer instead of showing a blank page.
    const slowTimer = setTimeout(() => setSlow(true), 3500);
    const t0 = setTimeout(() => {
      api.get("/products", { params: { category: category || undefined, q: q.trim() || undefined } })
        .then(r => { setProducts(r.data.products); setError(false); })
        .catch(() => setError(true))
        .finally(() => { setLoading(false); clearTimeout(slowTimer); });
    }, 250);
    return () => { clearTimeout(t0); clearTimeout(slowTimer); };
  }, [category, q, tick]);

  const retry = useCallback(() => setTick(n => n + 1), []);

  return <main className="page-section container">
    <span className="eyebrow">{t("p.eyebrow")}</span>
    <h1 className="page-title">{t("p.title1")} <em>{t("p.title2")}</em></h1>
    <div className="filters">
      <div className="search-box"><Search size={18}/><input type="search" placeholder={t("p.search")} value={q} onChange={e => setQ(e.target.value)} aria-label={t("p.search")}/>{q && <button onClick={() => setQ("")} aria-label={t("p.clear")}><X size={16}/></button>}</div>
      <div className="chips">
        <button className={!category ? "chip active" : "chip"} onClick={() => setCategory("")}>{t("p.all")}</button>
        {categories.map(c => <button key={c} className={category === c ? "chip active" : "chip"} onClick={() => setCategory(c)}>{c}</button>)}
      </div>
    </div>
    {error && <div className="form-status error">{t("p.error")} <button className="text-link" onClick={retry}>{t("p.retry")}</button></div>}
    {loading ? <>{slow && <p className="wake-note" role="status">{t("p.wake")}</p>}<Skeletons/></>
      : !error && (products.length
        ? <><p className="result-count">{products.length} {t("p.count")}</p><div className="product-grid">{products.map(p => <ProductCard key={p._id} product={p}/>)}</div></>
        : <div className="empty-products">{q || category ? t("p.none") : t("p.soon")}</div>)}
  </main>;
}
