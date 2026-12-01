import { useEffect, useRef, useState } from "react";
import { animate, stagger } from "animejs";
import { AnimatedPhone } from "@/components/AnimatedPhone";

const rotatingPhrases = ["sua empresa", "seu atendimento", "seu time"];

export function HeroSection() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const phraseRef = useRef<HTMLSpanElement>(null);
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const headline = headlineRef.current;
    if (!headline || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const copy = headline.closest(".hero-copy");
    const phone = headline.closest(".hero-layout")?.querySelector(".hero-visual");
    if (copy) animate(copy, { opacity: [0, 1], translateX: [-34, 0], duration: 850, ease: "out(4)" });
    if (phone) animate(phone, { opacity: [0, 1], translateY: [38, 0], scale: [.96, 1], delay: 160, duration: 1050, ease: "out(4)" });
    animate(headline.querySelectorAll(".hero-title-letter"), {
      opacity: [0, 1],
      translateY: [".42em", "0em"],
      rotateX: ["-45deg", "0deg"],
      delay: stagger(48),
      duration: 680,
      ease: "out(4)",
    });
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let active = true;
    let timer = 0;
    const showNext = () => {
      timer = window.setTimeout(() => {
        const current = phraseRef.current;
        if (!current) return;
        animate(current, {
          opacity: [1, 0], translateY: [0, -9], duration: 220, ease: "in(2)",
          onComplete: () => {
            if (!active) return;
            setPhraseIndex((index) => (index + 1) % rotatingPhrases.length);
            requestAnimationFrame(() => {
              if (!active || !phraseRef.current) return;
              animate(phraseRef.current, {
                opacity: [0, 1], translateY: [10, 0], duration: 420, ease: "out(3)", onComplete: showNext,
              });
            });
          },
        });
      }, 2500);
    };
    showNext();
    return () => { active = false; window.clearTimeout(timer); };
  }, []);

  return (
    <section className="hero-section hero-section--blue" aria-labelledby="hero-title">
      <div className="hero-layout hero-layout--blue">
        <div className="hero-copy">
          <h1 id="hero-title" ref={headlineRef} aria-label="Acelere.">
            {Array.from("Acelere.").map((letter, index) => (
              <span className="hero-title-letter" aria-hidden="true" key={`${letter}-${index}`}>{letter}</span>
            ))}
          </h1>
          <p className="hero-rotating-line" aria-label="Sua empresa, seu atendimento ou seu time">
            <span ref={phraseRef} aria-hidden="true"><span className="hero-rotating-word" key={phraseIndex}>{rotatingPhrases[phraseIndex]}</span></span>
          </p>
          <div className="hero-intro">
            <p>Atendimento e vendas no ritmo do seu negócio. Conecte conversas, oportunidades e automações em uma operação que acompanha a sua equipe.</p>
          </div>
        </div>
        <aside className="hero-visual" aria-label="Demonstração interativa do atendimento no celular">
          <div className="hero-phone"><AnimatedPhone title="Intelligence" /></div>
        </aside>
      </div>
    </section>
  );
}
