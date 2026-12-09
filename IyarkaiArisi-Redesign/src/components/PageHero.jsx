export default function PageHero({ eyebrow, title, intro, image }) {
  return (
    <section className="page-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(12,31,21,.84), rgba(12,31,21,.25)), url("${image}")` }}>
      <div className="page-hero-inner"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{intro && <p>{intro}</p>}</div>
    </section>
  );
}
