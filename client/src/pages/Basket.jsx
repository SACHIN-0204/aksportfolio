import { useState } from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, MessageCircle, Trash2, RotateCcw, Store, Truck } from "lucide-react";
import { useBasket } from "../context/BasketContext";
import { useLang } from "../context/LangContext";
import { useFeatures } from "../context/FeaturesContext";
import NewDot from "../components/NewDot";
import { store } from "../config";
import ProductArt from "../components/ProductArt";

export default function Basket() {
  const { items, total, hasUnpriced, setQty, clear, lastOrder, repeatLastOrder, saveLastOrder, profile, setProfile } = useBasket();
  const { t } = useLang();
  const { markSeen } = useFeatures();
  const [mode, setMode] = useState("pickup");
  const [pay, setPay] = useState("cash");
  const [form, setForm] = useState(profile);
  const [error, setError] = useState("");
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const lines = items.map(i => `• ${i.qty} x ${i.name}${i.unit ? ` (${i.unit})` : ""}${i.price != null ? ` - ₹${i.price * i.qty}` : ""}`).join("\n");
  const details = [
    form.name && `Name: ${form.name}`,
    form.phone && `Mobile: ${form.phone}`,
    mode === "delivery" ? `Home delivery: ${form.address || "-"}` : "Pick up from store",
    `Payment: ${pay === "upi" ? "UPI" : "Cash"}`
  ].filter(Boolean).join("\n");
  const message = `Hello ${store.name}, I would like to order:\n${lines}${total ? `\nApprox. total: ₹${total}` : ""}\n\n${details}`;
  const waLink = `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(message)}`;

  function send(e) {
    if (!form.name.trim()) { e.preventDefault(); setError(t("b.needName")); return; }
    if (mode === "delivery" && !form.address.trim()) { e.preventDefault(); setError(t("b.needAddr")); return; }
    setError(""); setProfile(form); saveLastOrder();
  }

  return <main className="page-section container">
    <span className="eyebrow">{t("b.eyebrow")}</span>
    <h1 className="page-title">{t("b.title1")} <em>{t("b.title2")}</em></h1>
    {!items.length ? <div className="empty-products">{t("b.empty")} <Link className="text-link" to="/products">{t("b.browse")}</Link>
      {lastOrder.length > 0 && <div><button className="button button-primary repeat-btn has-dot" onClick={() => { markSeen("repeatOrder"); repeatLastOrder(); }}><RotateCcw size={16}/> {t("b.repeat")} ({lastOrder.length} {t("b.repeatHint")})<NewDot id="repeatOrder"/></button></div>}
    </div> :
    <div className="basket-layout">
      <div>{items.map(i => <div className="basket-row" key={i.id}>
        <ProductArt category={i.category} name={i.name}/>
        <div className="basket-info"><b>{i.name}</b><small>{i.unit || i.category}</small>{i.price != null && <div>₹{i.price * i.qty}</div>}</div>
        <div className="qty"><button aria-label={`- ${i.name}`} onClick={() => setQty(i.id, i.qty - 1)}><Minus size={16}/></button><b>{i.qty}</b><button className="plus" aria-label={`+ ${i.name}`} onClick={() => setQty(i.id, i.qty + 1)}><Plus size={16}/></button></div>
      </div>)}</div>
      <aside className="basket-summary">
        <div className="sum-row sum-total"><span>{t("b.total")}</span><span>₹{total}</span></div>
        {hasUnpriced && <small>{t("b.unpriced")}</small>}

        <fieldset className="choice"><legend>{t("b.how")}</legend>
          <label className={mode === "pickup" ? "on" : ""}><input type="radio" name="mode" checked={mode === "pickup"} onChange={() => setMode("pickup")}/><Store size={16}/> {t("b.pickup")}</label>
          <label className={mode === "delivery" ? "on" : ""}><input type="radio" name="mode" checked={mode === "delivery"} onChange={() => setMode("delivery")}/><Truck size={16}/> {t("b.home")}</label>
        </fieldset>

        <label className="field">{t("b.name")}<input name="name" value={form.name} onChange={change} autoComplete="name" maxLength="80"/></label>
        <label className="field">{t("b.phone")}<input name="phone" type="tel" inputMode="tel" value={form.phone} onChange={change} autoComplete="tel" maxLength="20"/></label>
        {mode === "delivery" && <label className="field">{t("b.addr")}<textarea name="address" rows="2" value={form.address} onChange={change} autoComplete="street-address" maxLength="250"/></label>}

        <fieldset className="choice"><legend>{t("b.pay")}</legend>
          <label className={pay === "cash" ? "on" : ""}><input type="radio" name="pay" checked={pay === "cash"} onChange={() => setPay("cash")}/> {t("b.cash")}</label>
          <label className={pay === "upi" ? "on" : ""}><input type="radio" name="pay" checked={pay === "upi"} onChange={() => setPay("upi")}/> {t("b.upi")}</label>
        </fieldset>
        {pay === "upi" && store.upi && <small>{t("b.upiTo")}: <b>{store.upi}</b></small>}

        {error && <p className="form-status error" role="alert">{error}</p>}
        {store.whatsapp
          ? <a className="button button-wa" href={waLink} target="_blank" rel="noreferrer" onClick={send}><MessageCircle size={17}/> {t("b.send")}</a>
          : <Link className="button button-primary" to="/contact">{t("b.contact")}</Link>}
        <small>{t("b.note")}</small>
        <div className="sum-pickup"><b>{store.name}</b><span>{store.address}</span><span>{store.hours}</span></div>
        <button className="button button-outline" onClick={clear}><Trash2 size={16}/> {t("b.clear")}</button>
      </aside>
    </div>}
  </main>;
}
