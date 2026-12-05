import { Clock, MapPin, Truck } from "lucide-react";
import { store, isOpenNow } from "../config";
import { useLang } from "../context/LangContext";

/* Open-now badge, hours, address with directions, and delivery info, right under the hero. */
export default function StoreInfo() {
  const { t, lang } = useLang();
  const open = isOpenNow();
  const delivery = (lang === "hi" && store.deliveryHi) || store.delivery || t("info.deliveryDefault");
  return <section className="store-info"><div className="container store-info-grid">
    <div><span className={open ? "status-pill open" : "status-pill closed"}><i/>{open ? t("info.open") : t("info.closed")}</span>
      <p><Clock size={16}/> {store.hours}</p></div>
    <div><b>{t("info.address")}</b><p><MapPin size={16}/> {store.address}</p>
      <a className="text-link" href={store.mapUrl} target="_blank" rel="noreferrer">{t("info.directions")} ↗</a></div>
    <div><b>{t("info.delivery")}</b><p><Truck size={16}/> {delivery}</p></div>
  </div></section>;
}
