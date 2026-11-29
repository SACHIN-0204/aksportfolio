import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ShoppingCart, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { useBasket } from "../context/BasketContext";

const links = [["/", "Home"], ["/about", "About"], ["/products", "Products"], ["/offers", "Offers"], ["/contact", "Contact"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { count } = useBasket();
  useEffect(() => { setOpen(false); }, [pathname]);
  return <header className="site-header"><div className="container nav-wrap">
    <Link to="/" className="brand" aria-label="Abhishek Kirana Store home"><Logo tone="color" size={40}/><span className="brand-text">Abhishek Kirana<small>STORE · EVERYDAY ESSENTIALS</small></span></Link>
    <nav className="desktop-nav">{links.map(([to, label]) => <NavLink key={to} to={to} end={to === "/"}>{label}</NavLink>)}</nav>
    <Link to="/basket" className="basket-link" aria-label={`Basket, ${count} items`}><ShoppingCart size={22}/>{count > 0 && <span className="basket-count">{count}</span>}</Link>
    <Link className="nav-cta" to="/contact">Get in touch <span>↗</span></Link>
    <button className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(o => !o)}>{open ? <X size={24}/> : <Menu size={24}/>}</button>
  </div>
  {open && <nav className="mobile-nav">{links.map(([to, label]) => <NavLink key={to} to={to} end={to === "/"}>{label}</NavLink>)}</nav>}
  </header>;
}
