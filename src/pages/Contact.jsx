import { useState } from "react";
import { MapPin, Phone, Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import PageHero from "../components/PageHero";
import { useLanguage } from "../i18n/LanguageContext";
import { siteConfig } from "../config/site";
import { buildWhatsAppLink } from "../utils/whatsapp";

export default function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [error, setError] = useState("");
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const send = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) { setError("Please enter your name and message."); return; }
    const url = buildWhatsAppLink(`Hello Iyarkai Arisi,\nName: ${form.name}\nPhone: ${form.phone}\nEnquiry: ${form.message}`);
    if (!url) { setError("Please configure the WhatsApp number in src/config/site.js before using the enquiry form."); return; }
    setError("");
    window.open(url, "_blank", "noopener,noreferrer");
  };
  const direct = buildWhatsAppLink("Hello Iyarkai Arisi, I would like to make an enquiry.");
  return <>
    <PageHero eyebrow={t.contact.eyebrow} title={t.contact.title} intro={t.contact.intro} image="https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?auto=format&fit=crop&w=2200&q=85"/>
    <section className="contact-layout section-pad">
      <div className="contact-info"><span className="eyebrow eyebrow-dark">WE'RE HERE TO HELP</span><h2>Let's start a conversation.</h2><p>Tell us what you are looking for and we will get back to you.</p>
        {siteConfig.address && <div><MapPin/><span>{siteConfig.address}</span></div>}
        {siteConfig.phone && <div><Phone/><a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a></div>}
        {siteConfig.email && <div><Mail/><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></div>}
        {direct && <a className="button button-green" href={direct} target="_blank" rel="noreferrer"><MessageCircle/> {t.contact.whatsapp} <ArrowUpRight/></a>}
      </div>
      <form className="contact-form" onSubmit={send}>
        <label>{t.contact.name}<input name="name" value={form.name} onChange={update} placeholder=" " required/></label>
        <label>{t.contact.phone}<input name="phone" value={form.phone} onChange={update} placeholder=" " inputMode="tel"/></label>
        <label>{t.contact.message}<textarea name="message" value={form.message} onChange={update} rows="5" required/></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button button-green" type="submit">{t.contact.send} <ArrowUpRight/></button>
        <small>{t.contact.formNote}</small>
      </form>
    </section>
  </>;
}
