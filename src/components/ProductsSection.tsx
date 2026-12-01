import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";
import { ArrowUpRight, Bot, Database, MessageSquareText, ShieldCheck } from "lucide-react";
import { products } from "@/data/products";
import { eventMessage, whatsappLink } from "@/lib/contact";

const productIcons = {
  starter: ShieldCheck,
  pro: Database,
  cortex: Bot,
};

export function ProductsSection() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = cardsRef.current;
    const cards = container?.querySelectorAll<HTMLElement>(".product-card");
    if (!container || !cards?.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      animate(cards, { opacity: [0, 1], translateY: [26, 0], delay: stagger(110), duration: 620, ease: "out(3)" });
      observer.disconnect();
    }, { threshold: 0.15 });
    observer.observe(container);
    return () => observer.disconnect();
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
            const Icon = productIcons[product.id as keyof typeof productIcons] ?? MessageSquareText;
            return (
              <article className={`product-card product-card--${product.id}`} id={`product-${product.id}`} aria-labelledby={`product-title-${product.id}`} key={product.id}>
                <div className="product-card-top">
                  <span className="product-card-icon"><Icon size={22} aria-hidden="true" /></span>
                  <span className="product-card-category">{product.category}</span>
                </div>
                <h3 id={`product-title-${product.id}`}>{product.name}</h3>
                <p className="product-card-tagline">{product.tagline}</p>
                <p className="product-card-description">{product.description}</p>
                <div className="product-card-audience"><strong>Ideal para</strong><span>{product.audience}</span></div>
                <ul className="product-card-features">
                  {product.features.map((feature) => (
                    <li key={feature.title}><strong>{feature.title}</strong><span>{feature.description}</span></li>
                  ))}
                </ul>
                <div className="product-tags" aria-label="Principais capacidades">
                  {product.channels.map((channel) => <span key={channel}>{channel}</span>)}
                </div>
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
