import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { animate } from "animejs";
import { AnimatedPhone } from "@/components/AnimatedPhone";

const rotatingPhrases = ["sua empresa", "seu atendimento", "seu time"];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const cubeRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const [rotatorActive, setRotatorActive] = useState(true);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mobile = matchMedia("(max-width: 900px)").matches;
    const animations: ReturnType<typeof animate>[] = [];
    const copy = section.querySelector(".hero-copy");
    if (copy) animations.push(animate(copy, { opacity: [0, 1], translateY: [mobile ? 12 : 20, 0], duration: 600, ease: "out(3)" }));
    const visual = section.querySelector(".hero-visual");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        animations.push(animate(entry.target, { opacity: [0, 1], translateY: [16, 0], duration: 650, ease: "out(3)" }));
        observer.unobserve(entry.target);
      });
    }, { threshold: .15 });
    if (visual) observer.observe(visual);
    return () => { observer.disconnect(); animations.forEach(animation => animation.pause()); };
  }, []);

  useEffect(() => {
    const phrase = sectionRef.current?.querySelector(".hero-rotating-line");
    if (!phrase) return;
    let onScreen = true;
    const updateVisibility = () => setRotatorActive(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; updateVisibility(); });
    observer.observe(phrase);
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", updateVisibility); };
  }, []);

  useLayoutEffect(() => {
    const cube = cubeRef.current;
    const progress = progressRef.current;
    if (!cube || !progress) return;
    cube.style.transform = "translateZ(-.675em) rotateX(0deg)";
    cube.dataset.turning = "false";
    progress.style.transform = "scaleX(0)";
    if (!rotatorActive) return;
    const next = () => setPhraseIndex(index => (index + 1) % rotatingPhrases.length);
    let cancelled = false;
    let turn: ReturnType<typeof animate> | undefined;
    const fill = animate(progress, {
      scaleX: [0, 1], duration: 2200, ease: "linear",
      onComplete: () => {
        if (cancelled) return;
        cube.dataset.turning = "true";
        turn = animate(cube, { rotateX: [0, 90], duration: 1000, ease: "inOut(3)", onComplete: () => { if (!cancelled) next(); } });
      },
    });
    return () => { cancelled = true; fill.pause(); turn?.pause(); };
  }, [phraseIndex, rotatorActive]);

  return (
    <section ref={sectionRef} className="hero-section hero-section--blue" aria-labelledby="hero-title">
      <div className="hero-layout hero-layout--blue">
        <div className="hero-copy">
          <h1 id="hero-title">Acelere.</h1>
          <p className="hero-rotating-line" aria-label="Sua empresa, seu atendimento ou seu time">
            <span className="hero-phrase-stage" aria-hidden="true">
              <span className="hero-phrase-size">seu atendimento</span>
              <span ref={cubeRef} className="hero-phrase-cube">
                <span className="hero-phrase-face hero-phrase-front">{rotatingPhrases[phraseIndex]}</span>
                <span className="hero-phrase-face hero-phrase-next">{rotatingPhrases[(phraseIndex + 1) % rotatingPhrases.length]}</span>
              </span>
              <span ref={progressRef} className="hero-phrase-progress" />
            </span>
          </p>
          <div className="hero-intro"><p>Atendimento e vendas no ritmo do seu negócio. Conecte conversas, oportunidades e automações em uma operação que acompanha a sua equipe.</p></div>
        </div>
        <aside className="hero-visual" aria-label="Demonstração do atendimento no celular"><div className="hero-phone"><AnimatedPhone title="Intelligence" /></div></aside>
      </div>
    </section>
  );
}
