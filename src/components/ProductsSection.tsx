import { useEffect, useRef } from "react";
import { animate } from "animejs";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/data/products";
import { eventMessage, whatsappLink } from "@/lib/contact";

export function ProductsSection() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = cardsRef.current;
    const cards = container?.querySelectorAll<HTMLElement>(".product-card");
    if (!container || !cards?.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animations: ReturnType<typeof animate>[] = [];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        animations.push(animate(entry.target, { opacity: [0, 1], translateY: [16, 0], duration: 500, ease: "out(3)" }));
        observer.unobserve(entry.target);
      });
    }, { threshold: .1 });
    cards.forEach(card => observer.observe(card));
    return () => { observer.disconnect(); animations.forEach(animation => animation.pause()); };
  }, []);

  if (!products.length) return null;

  return (
    <section id="produtos" className="products-section products-section--blue" aria-labelledby="products-title">
      <div className="products-container">
        <div className="products-heading products-heading--blue">
          <span className="eyebrow">PLATAFORMAS IMPLANTADAS PELA JBX</span>
          <div>
            <h2 id="products-title">Escolha pelo que sua equipe precisa <em>resolver agora.</em></h2>
            <p>Atendimento na infraestrutura da empresa, CRM para acompanhar oportunidades ou agentes para tarefas específicas. A JBX ajuda a avaliar o caminho e conduzir a implantação.</p>
          </div>
        </div>
        <div className="product-cards" ref={cardsRef}>
          {products.map((product) => {
            return (
              <article className={`product-card product-sheet product-card--${product.id}`} id={`product-${product.id}`} aria-labelledby={`product-title-${product.id}`} key={product.id}>
                <div className="product-sheet-heading">
                  <span className="product-sheet-label">INTELLIGENCE</span>
                  <h3 id={`product-title-${product.id}`}>{product.name.replace("Intelligence ", "")}</h3>
                </div>
                <p className="product-sheet-fit">{product.audience}</p>
                <ul className="product-sheet-features" aria-label="Recursos essenciais">
                  {product.features.slice(0, 3).map(feature => <li key={feature.title}>{feature.title}</li>)}
                </ul>
                <a className="product-card-cta" href={whatsappLink(eventMessage(product.name))} target="_blank" rel="noopener noreferrer">
                  {product.cta}<ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
        <p className="products-note">Funcionalidades, integrações e requisitos de infraestrutura são validados em cada projeto. A instalação local, por si só, não garante conformidade com a LGPD; isso também depende dos processos e das configurações adotadas.</p>
      </div>
    </section>
  );
}
