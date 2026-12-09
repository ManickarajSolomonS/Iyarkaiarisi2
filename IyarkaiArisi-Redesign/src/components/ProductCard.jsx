import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";

export default function ProductCard({ product, index = 0 }) {
  const { language } = useLanguage();
  return (
    <motion.article className="product-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .65, delay: index * .08 }}>
      <Link to={`/products/${product.slug}`} className="product-image">
        <img src={product.image} alt={product.alt} loading="lazy" />
        <span className="product-arrow"><ArrowUpRight /></span>
      </Link>
      <div className="product-meta"><span>{product.category[language]}</span><span>0{index + 1}</span></div>
      <h3><Link to={`/products/${product.slug}`}>{product.name[language]}</Link></h3>
      <p>{product.description[language]}</p>
    </motion.article>
  );
}
