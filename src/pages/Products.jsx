import PageHero from "../components/PageHero";
import { useLanguage } from "../i18n/LanguageContext";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const { t } = useLanguage();
  return <>
    <PageHero eyebrow={t.products.eyebrow} title={t.products.title} intro={t.products.intro} image="https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=2200&q=85"/>
    <section className="catalogue section-pad"><div className="product-grid">{products.map((p,i)=><ProductCard key={p.slug} product={p} index={i}/>)}</div><p className="catalogue-note">{t.products.note}</p></section>
  </>;
}
