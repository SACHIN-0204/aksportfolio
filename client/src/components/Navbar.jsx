import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ShoppingCart, Menu, X, Phone } from "lucide-react";
import Logo from "./Logo";
import { useBasket } from "../context/BasketContext";
import { useLang } from "../context/LangContext";
import { useFeatures } from "../context/FeaturesContext";
import NewDot from "./NewDot";
import { store } from "../config";

const links = [["/", "nav.home"], ["/products", "nav.products"], ["/offers", "nav.offers"], ["/about", "nav.about"], ["/contact", "nav.contact"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { count } = useBasket();
  const { t, toggle } = useLang();
  const { markSeen } = useFeatures();
  useEffect(() => { setOpen(false); }, [pathname]);
  return <header className="site-header"><div className="container nav-wrap">
    <Link to="/" className="brand" aria-label="Abhishek Kirana Store home"><Logo tone="color" size={40}/><span className="brand-text">Abhishek Kirana<small>STORE · EVERYDAY ESSENTIALS</small></span></Link>
    <nav className="desktop-nav">{links.map(([to, key]) => <NavLink key={to} to={to} end={to === "/"}>{t(key)}</NavLink>)}</nav>
    <button className="lang-toggle has-dot" onClick={() => { markSeen("language"); toggle(); }} aria-label="Change language / भाषा बदलें">{t("nav.lang")}<NewDot id="language"/></button>
    <Link to="/basket" className="basket-link" aria-label={`${t("nav.basket")}, ${count}`}><ShoppingCart size={22}/>{count > 0 && <span className="basket-count">{count}</span>}</Link>
    {store.phone
      ? <a className="nav-cta" href={`tel:${store.phone}`}><Phone size={14}/> {store.phone}</a>
      : <Link className="nav-cta" to="/contact">{t("nav.contact")} <span>↗</span></Link>}
    <button className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(o => !o)}>{open ? <X size={26}/> : <Menu size={26}/>}</button>
  </div>
  {open && <nav className="mobile-nav">{links.map(([to, key]) => <NavLink key={to} to={to} end={to === "/"}>{t(key)}</NavLink>)}
    <NavLink to="/feedback" onClick={() => markSeen("feedback")}>{t("fb.nav")}<NewDot id="feedback" inline/></NavLink></nav>}
  </header>;
}
