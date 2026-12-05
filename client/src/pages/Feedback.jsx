import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Star, ExternalLink } from "lucide-react";
import api from "../services/api";
import { store } from "../config";
import { useLang } from "../context/LangContext";
import { useFeatures } from "../context/FeaturesContext";

export default function Feedback() {
  const { t } = useLang();
  const { markSeen } = useFeatures();
  useEffect(() => { markSeen("feedback"); }, []); // opening the page clears its dot, even from the QR code or a shared link
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [form, setForm] = useState({ name: "", phone: "", message: "", website: "" });
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const shown = hover || rating;

  async function submit(e) {
    e.preventDefault();
    if (!rating) { setError(t("fb.needRating")); return; }
    setSending(true); setError("");
    try { await api.post("/feedback", { ...form, rating }); setDone(true); }
    catch (err) { setError(err.response?.data?.message || "Could not send your feedback. Please try again."); }
    finally { setSending(false); }
  }

  if (done) return <main className="page-section container feedback-page">
    <span className="eyebrow">{t("fb.thanks")}</span>
    <h1 className="page-title">{t("fb.thanksText")}</h1>
    <div className="hero-actions">
      {rating >= 4 && store.reviewUrl && <a className="button button-primary" href={store.reviewUrl} target="_blank" rel="noreferrer"><ExternalLink size={16}/> {t("fb.google")}</a>}
      <Link className="button button-outline" to="/products">{t("fb.shop")}</Link>
    </div>
  </main>;

  return <main className="page-section container feedback-page">
    <span className="eyebrow">{t("fb.eyebrow")}</span>
    <h1 className="page-title">{t("fb.title1")} <em>{t("fb.title2")}</em></h1>
    <p className="page-intro">{t("fb.intro")}</p>
    <form className="contact-form feedback-form" onSubmit={submit}>
      <fieldset className="star-field"><legend>{t("fb.rate")}</legend>
        <div className="stars" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map(n => <button type="button" key={n} className={n <= shown ? "star on" : "star"} aria-label={`${n} / 5 - ${t(`fb.r${n}`)}`} aria-pressed={rating === n}
            onClick={() => setRating(n)} onMouseEnter={() => setHover(n)}><Star size={34} fill={n <= shown ? "currentColor" : "none"}/></button>)}
        </div>
        <span className="star-label" aria-live="polite">{shown ? t(`fb.r${shown}`) : ""}</span>
      </fieldset>
      <label>{t("fb.name")}<input name="name" value={form.name} onChange={change} maxLength="80" autoComplete="name"/></label>
      <label>{t("fb.phone")}<input name="phone" type="tel" inputMode="tel" value={form.phone} onChange={change} maxLength="20" autoComplete="tel"/></label>
      <label>{t("fb.msg")}<textarea name="message" value={form.message} onChange={change} maxLength="1000" rows="4"/></label>
      <input className="hp-field" name="website" value={form.website} onChange={change} tabIndex="-1" autoComplete="off" aria-hidden="true"/>
      <button className="button button-primary" disabled={sending}>{sending ? t("fb.sending") : t("fb.send")}</button>
      {error && <p className="form-status error" role="alert">{error}</p>}
    </form>
  </main>;
}
