import { useEffect, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import portfolioCss from "@/styles/portfolio.css?url";

export const Route = createFileRoute("/portifolio")({
  component: PortfolioPage,
  head: () => ({
    meta: [
      { title: "Júlio Botaccio | Portfólio" },
      { name: "description", content: "Projetos desenvolvidos por Júlio Botaccio em inteligência artificial, automação e integração de sistemas. Cases com a identidade dos clientes preservada." },
      { property: "og:title", content: "Júlio Botaccio | Portfólio" },
      { property: "og:description", content: "Uma seleção de projetos em IA, automação e integração de sistemas." },
    ],
    links: [{ rel: "stylesheet", href: portfolioCss }],
  }),
});

const cases = [
  { area: "IA · VENDAS", title: "Atendimento e vendas com IA", description: "Desenvolvi um agente que identifica o interesse do lead, faz a triagem comercial e envia o link de checkout durante a conversa.", result: "+ R$ 500 mil", detail: "em vendas por meio da IA", tags: ["Qualificação de leads", "Checkout"] },
  { area: "AUTOMAÇÃO · EVENTOS", title: "Notificações e recepção de um evento", description: "Integrei notificações no WhatsApp a uma IA para receber os leads de um evento e automatizar a comunicação com os participantes.", result: "8 mil pessoas", detail: "no evento atendido pela automação", tags: ["WhatsApp", "Recepção com IA"] },
  { area: "SOFTWARE · INTEGRAÇÕES", title: "Dashboard com cobranças automáticas", description: "Desenvolvi dashboards integrados aos sistemas da empresa, com acompanhamento de protocolos, solicitações e cobranças automáticas.", result: "Sistemas conectados", detail: "acompanhamento e ação no mesmo fluxo", tags: ["Dashboards", "Cobranças automáticas"] },
  { area: "IA · ATENDIMENTO", title: "Atendimento 24h para uma comunidade", description: "Implementei uma IA de atendimento para manter o canal de uma instituição religiosa disponível à comunidade ao longo do dia.", result: "24 horas", detail: "de disponibilidade no atendimento", tags: ["IA conversacional", "Atendimento contínuo"] },
  { area: "IA · CRM · ESTOQUE", title: "Agente com fotos e consulta de estoque", description: "Conectei agentes ao estoque para consultar veículos e equipamentos, enviar fotos e organizar os contatos com CRM, etiquetas e follow-ups.", result: "Estoque + CRM", detail: "produtos e relacionamento conectados", tags: ["Fotos de produtos", "Follow-up"] },
];

function PortfolioPage() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let revert = () => {};
    let observer: IntersectionObserver | undefined;
    import("gsap").then(({ gsap }) => {
      if (cancelled) return;
      const context = gsap.context(() => {
        gsap.from(".folio-word", { yPercent: 110, rotate: 3, duration: .85, stagger: .11, ease: "power3.out", clearProps: "all" });
        gsap.from(".folio-intro-text", { y: 12, opacity: 0, duration: .65, delay: .25, clearProps: "all" });
        observer = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            gsap.fromTo(entry.target, { y: 25, opacity: .2 }, { y: 0, opacity: 1, duration: .65, ease: "power3.out", clearProps: "all" });
            observer?.unobserve(entry.target);
          });
        }, { threshold: .08 });
        element.querySelectorAll(".folio-case").forEach(card => observer?.observe(card));
      }, element);
      revert = () => context.revert();
    });
    return () => { cancelled = true; observer?.disconnect(); revert(); };
  }, []);

  return <div className="portfolio-page" ref={root}>
    <a className="folio-skip" href="#folio-main">Ir para o conteúdo</a>
    <div className="folio-shell">
      <div className="folio-top"><span className="folio-monogram" aria-hidden="true">jb.</span><nav className="folio-social" aria-label="Perfis profissionais"><a href="https://github.com/jwlioo" target="_blank" rel="noopener noreferrer"><Github size={15} aria-hidden="true" />GitHub<ArrowUpRight size={12} aria-hidden="true" /></a><a href="https://www.linkedin.com/in/julio-cesar-botaccio/" target="_blank" rel="noopener noreferrer"><Linkedin size={15} aria-hidden="true" />LinkedIn<ArrowUpRight size={12} aria-hidden="true" /></a></nav></div>
      <main id="folio-main" className="folio-main">
        <div className="folio-intro"><p className="folio-role">DESENVOLVIMENTO DE SOFTWARE · IA & AUTOMAÇÃO</p><h1><span className="folio-word-mask"><span className="folio-word">Júlio</span></span>{" "}<span className="folio-word-mask"><span className="folio-word folio-surname">Botaccio.</span></span></h1><p className="folio-intro-text">Estudo no SENAI e sou fundador da JBX, minha startup de tecnologia. Desenvolvo agentes de IA, automações e integrações entre sistemas.<br className="folio-desktop-break" /> Estes são alguns trabalhos que desenvolvi ou dos quais participei para a HGTX (HighTechX).</p></div>
        <section className="folio-cases" aria-labelledby="folio-cases-title"><div className="folio-section-label"><h2 id="folio-cases-title">Trabalhos selecionados <span>05</span></h2><p>Participação em projetos para a HGTX</p></div><div className="folio-case-list">{cases.map((item, index) => <article className="folio-case" key={item.title}>
          <div className="folio-case-heading"><span className="folio-case-number" aria-label={`Case ${index + 1}`}>0{index + 1}</span><p className="folio-area">{item.area}</p></div>
          <div className="folio-case-body"><h3>{item.title}</h3><span className="folio-contribution-label">O QUE DESENVOLVI</span><p className="folio-description">{item.description}</p></div>
          <div className="folio-outcome"><span className="folio-outcome-label">{[0, 1, 3].includes(index) ? "RESULTADO" : "ENTREGA"}</span><strong>{item.result}</strong><span>{item.detail}</span></div>
        </article>)}</div><p className="folio-note">Por confidencialidade com os clientes da HGTX, não posso divulgar seus nomes, os projetos completos, códigos ou dados internos. Os cases acima são resumos anônimos da minha participação nesses trabalhos. Os resultados apresentados foram informados por mim.</p></section>
      </main>
      <div className="folio-bottom"><span>Júlio Botaccio</span><span>Portfólio pessoal</span></div>
    </div>
  </div>;
}
