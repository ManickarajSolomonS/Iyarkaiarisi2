import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Leaf, Sprout, Wheat, PackageCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import { ScrollReveal } from "../components/ScrollReveal";
import { buildWhatsAppLink } from "../utils/whatsapp";

const heroImage = "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2200&q=90";
export default function Home() {
  const { t } = useLanguage();
  const wa = buildWhatsAppLink("Hello Iyarkai Arisi, I would like to know more about your rice varieties.");
  return (
    <>
      <section className="hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(9,27,18,.82), rgba(9,27,18,.12)), linear-gradient(0deg, rgba(9,27,18,.45), transparent 45%), url("${heroImage}")` }}>
        <div className="hero-grain" />
        <motion.div className="hero-content" initial={{ opacity: 0, y: 48 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: [.2,.7,.2,1] }}>
          <span className="eyebrow">{t.home.eyebrow}</span>
          <h1>{t.home.titleA}<br/><em>{t.home.titleB}</em></h1>
          <p>{t.home.intro}</p>
          <div className="hero-actions"><Link className="button button-gold" to="/products">{t.common.explore} <ArrowUpRight size={17}/></Link><Link className="button button-outline" to="/about">{t.common.story}</Link></div>
        </motion.div>
        <div className="hero-bottom"><span>01 / 05</span><span className="scroll-cue">{t.common.scroll} <ArrowDown size={14}/></span><span>EST. IN TRADITION</span></div>
      </section>

      <section className="intro-section section-pad">
        <div className="intro-left"><span className="eyebrow eyebrow-dark">{t.home.heritageEyebrow}</span><h2>{t.home.heritageTitle}</h2></div>
        <ScrollReveal className="intro-right"><p>{t.home.heritageText}</p><Link className="text-link" to="/about">{t.common.learn} <ArrowUpRight size={16}/></Link></ScrollReveal>
        <div className="intro-stamp"><Leaf size={26}/><span>NATURE<br/> & TRADITION</span></div>
      </section>

      <section className="image-story">
        <div className="image-story-photo" />
        <div className="image-story-copy"><span className="eyebrow">THE BEAUTY OF THE EVERYDAY</span><h2>Good food begins<br/><em>with good roots.</em></h2><p>From the land to the kitchen, every grain is part of a larger story — one shaped by seasons, skill and care.</p><Link className="text-link text-link-light" to="/process">{t.nav.process} <ArrowUpRight size={16}/></Link></div>
      </section>

      <section className="products-section section-pad">
        <div className="section-heading"><div><span className="eyebrow eyebrow-dark">{t.home.productsEyebrow}</span><h2>{t.home.productsTitle}</h2></div><Link className="text-link" to="/products">{t.common.viewAll} <ArrowUpRight size={16}/></Link></div>
        <div className="product-grid">{products.map((product, i) => <ProductCard key={product.slug} product={product} index={i}/>)}</div>
      </section>

      <section className="process-band">
        <div className="process-band-image" />
        <div className="process-band-content"><span className="eyebrow">{t.home.processEyebrow}</span><h2>{t.home.processTitle}</h2><p>{t.home.processText}</p>
          <div className="process-icons"><span><Sprout/> <small>Selection</small></span><span><Wheat/><small>Cleaning</small></span><span><Leaf/><small>Processing</small></span><span><PackageCheck/><small>Packing</small></span></div>
          <Link className="button button-gold" to="/process">{t.common.learn} <ArrowUpRight size={17}/></Link>
        </div>
      </section>

      <section className="cta-section section-pad">
        <div className="cta-leaf"><Leaf size={44}/></div>
        <span className="eyebrow eyebrow-dark">A PLACE AT YOUR TABLE</span><h2>{t.home.ctaTitle}</h2><p>{t.home.ctaText}</p>
        <div className="cta-actions"><Link to="/contact" className="button button-green">{t.nav.contact} <ArrowUpRight size={17}/></Link>{wa ? <a className="text-link" href={wa} target="_blank" rel="noreferrer">{t.common.enquire} <ArrowUpRight size={16}/></a> : <span className="config-hint">WhatsApp number to be configured</span>}</div>
      </section>
    </>
  );
}
