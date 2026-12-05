import { useState } from "react";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import api from "../services/api";
import { store } from "../config";
import { useLang } from "../context/LangContext";

export default function Contact() {
  const { t } = useLang();
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [status, setStatus] = useState({ text: "", error: false });
  const [sending, setSending] = useState(false);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault(); setSending(true); setStatus({ text: "Sending...", error: false });
    try {
      const r = await api.post("/enquiries", form);
      setStatus({ text: r.data.message, error: false });
      setForm({ name: "", phone: "", message: "" });
    } catch (err) {
      setStatus({ text: err.response?.data?.message || "Could not send your enquiry. Please try again.", error: true });
    } finally { setSending(false); }
  }

  return <main className="page-section container">
    <span className="eyebrow">{t("c.eyebrow")}</span>
    <h1 className="page-title">{t("c.title1")} <em>{t("c.title2")}</em></h1>
    <div className="contact-grid">
      <div className="contact-details">
        <div><MapPin/><span><b>{t("c.visit")}</b><br/><a href={store.mapUrl} target="_blank" rel="noreferrer">{store.address}</a></span></div>
        <div><Phone/><span><b>{t("c.call")}</b><br/>{store.phone ? <a href={`tel:${store.phone}`}>{store.phone}</a> : t("c.soonPhone")}</span></div>
        {store.whatsapp && <div><MessageCircle/><span><b>{t("c.wa")}</b><br/><a href={`https://wa.me/${store.whatsapp}`} target="_blank" rel="noreferrer">{t("c.chat")}</a></span></div>}
        <div><Clock/><span><b>{t("info.hours")}</b><br/>{store.hours}</span></div>
      </div>
      <form className="contact-form" onSubmit={submit}>
        <label>{t("c.name")}<input name="name" value={form.name} onChange={change} required maxLength="80" autoComplete="name"/></label>
        <label>{t("c.phone")}<input name="phone" type="tel" inputMode="tel" value={form.phone} onChange={change} required maxLength="20" autoComplete="tel"/></label>
        <label>{t("c.msg")}<textarea name="message" value={form.message} onChange={change} required maxLength="1000" rows="4"/></label>
        <button className="button button-primary" disabled={sending}>{sending ? t("c.sending") : t("c.send")}</button>
        {status.text && <p className={status.error ? "form-status error" : "form-status"} role="status">{status.text}</p>}
      </form>
    </div>
  </main>;
}
