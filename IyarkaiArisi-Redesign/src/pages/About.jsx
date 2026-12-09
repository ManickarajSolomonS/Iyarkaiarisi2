import PageHero from "../components/PageHero";
import { useLanguage } from "../i18n/LanguageContext";
import { ScrollReveal } from "../components/ScrollReveal";
import { Link } from "react-router-dom";
import { ArrowUpRight, Leaf } from "lucide-react";

export default function About() {
  const { t } = useLanguage();
  return <>
    <PageHero eyebrow={t.about.eyebrow} title={t.about.title} intro={t.about.intro} image="https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?auto=format&fit=crop&w=2200&q=85"/>
    <section className="about-content section-pad">
      <ScrollReveal><span className="eyebrow eyebrow-dark">OUR PHILOSOPHY</span><h2>{t.about.heading}</h2><p>{t.about.text}</p><Link className="text-link" to="/products">{t.common.explore} <ArrowUpRight size={16}/></Link></ScrollReveal>
      <div className="about-photo"><img src="https://images.unsplash.com/photo-1523742810755-7a10e8c9f1c4?auto=format&fit=crop&w=1200&q=85" alt="Green agricultural field" loading="lazy"/><span><Leaf/> ROOTED IN NATURE</span></div>
    </section>
  </>;
}
