import { Link } from "react-router-dom";
import { ArrowUpRight, ShieldCheck, HeartHandshake, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../services/api";
import { store } from "../config";
import ProductCard from "../components/ProductCard";
import ProductArt from "../components/ProductArt";

const defaultCategories = ["Staples", "Oils", "Spices", "Beverages"];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(defaultCategories);
  useEffect(() => { api.get("/products?featured=true").then(r => setProducts(r.data.products.slice(0,3))).catch(() => {}); }, []);
  useEffect(() => { api.get("/products/categories").then(r => { if (r.data.categories?.length) setCategories(r.data.categories); }).catch(() => {}); }, []);
  return <>
    <section className="hero"><div className="container hero-grid"><div className="hero-copy">
      <span className="eyebrow"><i/> YOUR NEIGHBOURHOOD GROCERY STORE</span>
      <h1>Good food.<br/><em>Good days.</em><br/>Everyday.</h1>
      <p>Grains, oils, spices, namkeen and household essentials, thoughtfully brought together for your family.</p>
      <div className="hero-actions"><Link className="button button-primary" to="/products">Explore products <ArrowUpRight size={17}/></Link>
        {store.whatsapp ? <a className="button button-outline" href={`https://wa.me/${store.whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Order on WhatsApp</a> : <Link className="text-link" to="/about">Discover our story ↗</Link>}</div>
      <div className="hero-trust"><span><ShieldCheck size={17}/> Everyday essentials</span><span><HeartHandshake size={17}/> Neighbourhood care</span></div>
    </div><div className="hero-art"><div className="hero-tiles"><ProductArt type="oil" name="Cooking oil"/><ProductArt type="grain" name="Grains and atta"/><ProductArt type="snack" name="Namkeen"/><ProductArt type="home" name="Household essentials"/></div><div className="hero-stamp">GOOD<br/>THINGS<br/>LIVE HERE</div></div></div></section>
    <section className="section"><div className="container"><div className="section-heading"><div><span className="eyebrow">SHOP BY CATEGORY</span><h2>Everything for<br/><em>the kitchen shelf.</em></h2></div><Link className="text-link" to="/products">View all products ↗</Link></div>
      <div className="cat-grid">{categories.map(c => <Link key={c} className="cat-tile" to={`/products?category=${encodeURIComponent(c)}`}><ProductArt category={c} name={c}/><span>{c}</span></Link>)}</div></div></section>
    <section className="section section-soft"><div className="container"><div className="section-heading"><div><span className="eyebrow">OUR SELECTION</span><h2>Everyday favourites.</h2></div><Link className="text-link" to="/products">View all products ↗</Link></div>{products.length ? <div className="product-grid">{products.map(p => <ProductCard key={p._id} product={p}/>)}</div> : <div className="empty-products">Our product collection is being updated. Visit us for your daily essentials.</div>}</div></section>
    <section className="section"><div className="container"><div className="section-heading"><div><span className="eyebrow">A LITTLE ABOUT US</span><h2>Everyday shopping,<br/><em>made thoughtful.</em></h2></div><p>We believe the little things that keep a home running should be easy to find and a pleasure to shop for.</p></div><div className="value-grid"><div><span>01</span><h3>Daily essentials</h3><p>Staples and household needs for your everyday routine.</p></div><div><span>02</span><h3>Value you appreciate</h3><p>Useful offers and practical choices for the family.</p></div><div><span>03</span><h3>Local care</h3><p>A friendly neighbourhood store that puts customers first.</p></div></div></div></section>
    <section className="cta-band"><div className="container cta-inner"><div><span className="eyebrow">WE'RE HERE TO HELP</span><h2>Your everyday list<br/>starts here.</h2></div><Link className="button button-light" to="/contact">Contact our store <ArrowUpRight size={17}/></Link></div></section>
  </>;
}
