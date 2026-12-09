import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import "./Navbar.scss";

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const links = [
    ["/", t.nav.home], ["/about", t.nav.about], ["/products", t.nav.products],
    ["/process", t.nav.process], ["/contact", t.nav.contact],
  ];
  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">இ</span>
          <span><strong>IYARKAI ARISI</strong><small>இயற்கை அரிசி</small></span>
        </Link>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "nav-links is-open" : "nav-links"}>
          {links.map(([path, label]) => (
            <NavLink key={path} to={path} end={path === "/"} onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
          <button className="language-toggle" onClick={() => setLanguage(language === "en" ? "ta" : "en")} aria-label="Change language">
            {language === "en" ? "தமிழ்" : "EN"}
          </button>
          <Link className="nav-cta" to="/contact" onClick={() => setOpen(false)}>Let's talk <ArrowUpRight size={15} /></Link>
        </nav>
      </div>
    </header>
  );
}
