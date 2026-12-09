import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, MessageCircle } from "lucide-react";
import { products } from "../data/products";
import { useLanguage } from "../i18n/LanguageContext";
import { buildWhatsAppLink } from "../utils/whatsapp";

export default function ProductDetails() {
  const { slug } = useParams();
  const { language, t } = useLanguage();
  const product = products.find(p => p.slug === slug);
  if (!product) return <section className="not-found section-pad"><h1>Product not found</h1><Link to="/products">{t.common.back}</Link></section>;
  const wa = buildWhatsAppLink(`Hello Iyarkai Arisi, I would like to enquire about ${product.name.en}. Please share availability and pack sizes.`);
  return <section className="product-detail section-pad">
    <Link className="back-link" to="/products"><ArrowLeft size={16}/> {t.common.back}</Link>
    <div className="product-detail-grid"><div className="product-detail-image"><img src={product.image} alt={product.alt}/></div><div className="product-detail-copy"><span className="eyebrow eyebrow-dark">{product.category[language]}</span><h1>{product.name[language]}</h1><p>{product.description[language]}</p><div className="detail-note">For current availability, pack sizes and pricing, please contact our team.</div>{wa ? <a className="button button-green" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={17}/>{t.common.enquire}<ArrowUpRight size={16}/></a> : <p className="config-hint">Configure the WhatsApp number in src/config/site.js to enable enquiries.</p>}</div></div>
  </section>;
}
