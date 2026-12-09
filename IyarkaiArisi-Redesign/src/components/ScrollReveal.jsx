import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ScrollReveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.fromTo(node,
      { y: 42, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, delay, ease: "power3.out",
        scrollTrigger: { trigger: node, start: "top 88%", once: true } }
    );
    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, [delay]);
  return <div ref={ref} className={className}>{children}</div>;
}
