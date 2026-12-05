import { Link } from "react-router-dom";
import { store } from "../config";
import Logo from "./Logo";
import { useLang } from "../context/LangContext";
export default function Footer() {
  const { t } = useLang();
  return <footer className="footer"><div className="container footer-grid">
    <div><div className="footer-brand"><Logo tone="light" size={44}/><span>Abhishek Kirana<small>STORE</small></span></div><p>{t("f.tag")}</p></div>
    <div><b>{t("f.explore")}</b><Link to="/about">{t("nav.about")}</Link><Link to="/products">{t("nav.products")}</Link><Link to="/offers">{t("nav.offers")}</Link><Link to="/feedback">{t("fb.nav")}</Link></div>
    <div><b>{t("f.connect")}</b><Link to="/contact">{t("nav.contact")}</Link>{store.phone && <a href={`tel:${store.phone}`}>{store.phone}</a>}<a href={store.mapUrl} target="_blank" rel="noreferrer">{store.address}</a><span>{store.hours}</span><Link to="/admin/login">Admin login</Link></div>
  </div><div className="container copyright">© {new Date().getFullYear()} Abhishek Kirana Store. {t("f.rights")}</div></footer>;
}
