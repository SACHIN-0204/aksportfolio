import { Link } from "react-router-dom";
import { Phone, MessageCircle, ShoppingBasket } from "lucide-react";
import { store } from "../config";
import { useBasket } from "../context/BasketContext";
import { useLang } from "../context/LangContext";

/* Sticky Call / WhatsApp / Basket bar. Shown on phones only (CSS), where most customers browse. */
export default function BottomBar() {
  const { count } = useBasket();
  const { t } = useLang();
  return <nav className="bottom-bar" aria-label="Quick actions">
    {store.phone
      ? <a href={`tel:${store.phone}`}><Phone size={22}/><span>{t("bar.call")}</span></a>
      : <Link to="/contact"><Phone size={22}/><span>{t("bar.call")}</span></Link>}
    {store.whatsapp
      ? <a className="wa" href={`https://wa.me/${store.whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle size={22}/><span>{t("bar.whatsapp")}</span></a>
      : <Link className="wa" to="/contact"><MessageCircle size={22}/><span>{t("bar.whatsapp")}</span></Link>}
    <Link to="/basket" className="bb-basket"><span className="bb-icon"><ShoppingBasket size={22}/>{count > 0 && <b>{count}</b>}</span><span>{t("bar.basket")}</span></Link>
  </nav>;
}
