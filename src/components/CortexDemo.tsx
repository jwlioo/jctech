import { useEffect, useRef, useState } from "react";
import { animate } from "animejs";
import { ArrowUpRight, Bot, Check, FileText, Megaphone, ScanSearch, Video } from "lucide-react";
import { eventMessage, whatsappLink } from "@/lib/contact";

const agents = [
  { id: "campaigns", name: "Campanhas", icon: Megaphone, title: "Agente de campanhas", copy: "Apoia tarefas de campanha de acordo com o objetivo e as orientações da sua empresa." },
  { id: "youtube", name: "YouTube", icon: Video, title: "Agente de YouTube", copy: "Ajuda a organizar tarefas ligadas ao canal e à produção de conteúdo." },
  { id: "collections", name: "Cobranças", icon: Check, title: "Agente de cobranças", copy: "Apoia comunicações e acompanhamentos de cobrança conforme o fluxo definido pela empresa." },
  { id: "docs", name: "Documentação", icon: FileText, title: "Agente de documentação", copy: "Ajuda a localizar e organizar informações a partir das fontes configuradas para o projeto." },
  { id: "detect", name: "Detect", icon: ScanSearch, title: "Detect", copy: "Analisa como os agentes de IA e os atendentes estão atuando no WhatsApp da empresa." },
];

export function CortexDemo() {
  const [selectedId, setSelectedId] = useState("detect");
  const previewRef = useRef<HTMLDivElement>(null);
  const selected = agents.find((agent) => agent.id === selectedId) ?? agents[0];
  const Icon = selected.icon;

  useEffect(() => {
    const preview = previewRef.current;
    if (!preview || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    animate(preview, { opacity: [0.72, 1], translateY: [8, 0], duration: 320, ease: "out(3)" });
  }, [selectedId]);

  return (
    <section className="cortex-demo-section" aria-labelledby="cortex-demo-title">
      <div className="cortex-demo-shell">
        <div className="cortex-demo-copy">
          <span className="eyebrow">INTELLIGENCE CORTEX</span>
          <h2 id="cortex-demo-title">Um agente para cada <em>tipo de trabalho.</em></h2>
          <p>Explore alguns exemplos de agentes que podem atuar no WhatsApp ou no site, cada um com uma função definida para a operação.</p>
          <a className="cortex-demo-cta" href={whatsappLink(eventMessage("Intelligence Cortex"))} target="_blank" rel="noopener noreferrer">
            Conversar sobre o Cortex <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="cortex-demo" aria-label="Demonstração ilustrativa dos agentes Cortex">
          <div className="cortex-demo-topbar"><span className="cortex-demo-mark"><Bot size={16} aria-hidden="true" /></span><div><strong>Central de agentes</strong><small>5 funções para explorar</small></div></div>
          <div className="agent-picker" aria-label="Explore os tipos de agente">
            {agents.map(({ id, name, icon: AgentIcon }) => (
              <button key={id} type="button" aria-pressed={selectedId === id} onClick={() => setSelectedId(id)}>
                <AgentIcon size={15} aria-hidden="true" /><span>{name}</span>
              </button>
            ))}
          </div>
          <div ref={previewRef} className="agent-preview" aria-live="polite" aria-atomic="true">
            <div className="agent-preview-icon"><Icon size={22} aria-hidden="true" /></div>
            <span className="agent-preview-label">Agente</span>
            <h3>{selected.title}</h3>
            <p>{selected.copy}</p>
            <div className="agent-preview-footer"><span>Canal de atuação</span><strong>WhatsApp ou site</strong></div>
          </div>
          <p className="cortex-demo-note">Exemplos ilustrativos. Os agentes, canais e fontes de informação dependem da configuração do projeto.</p>
        </div>
      </div>
    </section>
  );
}
