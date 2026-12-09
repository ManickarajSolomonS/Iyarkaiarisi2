import { Link } from "react-router-dom";
import { ArrowUpRight, Instagram, Facebook } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { siteConfig } from "../config/site";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <span className="footer-symbol">இ</span>
          <h2>IYARKAI ARISI</h2>
          <p>{t.footer.line}</p>
        </div>
        <div><h4>{t.footer.quick}</h4><Link to="/about">{t.nav.about}</Link><Link to="/products">{t.nav.products}</Link><Link to="/process">{t.nav.process}</Link></div>
        <div><h4>{t.footer.contact}</h4><Link to="/contact">{t.nav.contact} <ArrowUpRight size={14}/></Link>{siteConfig.phone && <a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a>}{siteConfig.email && <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>}</div>
        <div className="footer-social"><h4>Follow along</h4>{siteConfig.instagramUrl && <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer"><Instagram/></a>}{siteConfig.facebookUrl && <a href={siteConfig.facebookUrl} target="_blank" rel="noreferrer"><Facebook/></a>}</div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Iyarkai Arisi. {t.footer.rights}</span><span>Made with care, rooted in nature.</span></div>
    </footer>
  );
}
