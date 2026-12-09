import PageHero from "../components/PageHero";
import { useLanguage } from "../i18n/LanguageContext";
import { ScrollReveal } from "../components/ScrollReveal";
import { Sprout, Sparkles, Wheat, PackageCheck } from "lucide-react";

const icons = [Sprout, Sparkles, Wheat, PackageCheck];
const photos = [
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=1000&q=85"
];
export default function Process() {
  const { t } = useLanguage();
  return <>
    <PageHero eyebrow={t.process.eyebrow} title={t.process.title} intro={t.process.intro} image="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2200&q=85"/>
    <section className="process-steps section-pad">{t.process.steps.map((step,i)=>{const Icon=icons[i];return <ScrollReveal key={step} className={`process-step ${i%2 ? "reverse" : ""}`} delay={i*.04}><div className="process-step-photo"><img src={photos[i]} alt={step} loading="lazy"/><span>0{i+1}</span></div><div className="process-step-copy"><Icon/><span className="eyebrow eyebrow-dark">STEP 0{i+1}</span><h2>{step}</h2><p>{t.process.descriptions[i]}</p></div></ScrollReveal>})}</section>
  </>;
}
