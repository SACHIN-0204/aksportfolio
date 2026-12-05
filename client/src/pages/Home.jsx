import { Link } from "react-router-dom";
import { ArrowUpRight, ShieldCheck, HeartHandshake, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../services/api";
import { store } from "../config";
import ProductCard from "../components/ProductCard";
import ProductArt from "../components/ProductArt";
import StoreInfo from "../components/StoreInfo";
import { useLang } from "../context/LangContext";

const defaultCategories = ["Staples", "Oils", "Spices", "Beverages"];

export default function Home() {
  const { t } = useLang();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(defaultCategories);
  useEffect(() => { api.get("/products?featured=true").then(r => setProducts(r.data.products.slice(0, 3))).catch(() => {}); }, []);
  useEffect(() => { api.get("/products/categories").then(r => { if (r.data.categories?.length) setCategories(r.data.categories); }).catch(() => {}); }, []);
  return <>
    <section className="hero"><div className="container hero-grid"><div className="hero-copy">
      <span className="eyebrow"><i/> {t("hero.eyebrow")}</span>
      <h1>{t("hero.l1")}<br/><em>{t("hero.l2")}</em><br/>{t("hero.l3")}</h1>
      <p>{t("hero.text")}</p>
      <div className="hero-actions"><Link className="button button-primary" to="/products">{t("hero.shop")} <ArrowUpRight size={17}/></Link>
        {store.whatsapp && <a className="button button-wa" href={`https://wa.me/${store.whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle size={17}/> {t("hero.order")}</a>}</div>
      <div className="hero-trust"><span><ShieldCheck size={17}/> {t("hero.t1")}</span><span><HeartHandshake size={17}/> {t("hero.t2")}</span></div>
    </div><div className="hero-art"><div className="hero-tiles"><ProductArt type="oil" name="Cooking oil"/><ProductArt type="grain" name="Grains and atta"/><ProductArt type="snack" name="Namkeen"/><ProductArt type="home" name="Household essentials"/></div></div></div></section>

    <StoreInfo/>

    <section className="section"><div className="container"><div className="section-heading"><div><span className="eyebrow">{t("home.catEyebrow")}</span><h2>{t("home.catTitle1")}<br/><em>{t("home.catTitle2")}</em></h2></div><Link className="text-link" to="/products">{t("home.viewAll")}</Link></div>
      <div className="cat-grid">{categories.map(c => <Link key={c} className="cat-tile" to={`/products?category=${encodeURIComponent(c)}`}><ProductArt category={c} name={c}/><span>{c}</span></Link>)}</div></div></section>

    <section className="section section-soft"><div className="container"><div className="section-heading"><div><span className="eyebrow">{t("home.selEyebrow")}</span><h2>{t("home.selTitle")}</h2></div><Link className="text-link" to="/products">{t("home.viewAll")}</Link></div>{products.length ? <div className="product-grid">{products.map(p => <ProductCard key={p._id} product={p}/>)}</div> : <div className="empty-products">{t("home.updating")}</div>}</div></section>

    <section className="section"><div className="container"><div className="section-heading"><div><h2>{t("how.title")}</h2></div></div>
      <div className="value-grid"><div><span>01</span><h3>{t("how.1")}</h3><p>{t("how.1d")}</p></div><div><span>02</span><h3>{t("how.2")}</h3><p>{t("how.2d")}</p></div><div><span>03</span><h3>{t("how.3")}</h3><p>{t("how.3d")}</p></div></div></div></section>

    <section className="cta-band"><div className="container cta-inner"><div><h2>{t("home.cta1")}<br/>{t("home.cta2")}</h2></div><Link className="button button-light" to="/contact">{t("home.ctaBtn")} <ArrowUpRight size={17}/></Link></div></section>
  </>;
}
