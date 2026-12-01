import { Headphones, Search, Settings2 } from "lucide-react";

const steps = [
  { num: "01", icon: Search, title: "Entendemos o cenário", desc: "Mapeamos canais, equipe e tarefas para encontrar onde a mudança pode ajudar mais." },
  { num: "02", icon: Settings2, title: "Desenhamos a solução", desc: "Escolhemos a plataforma, integrações e agentes de acordo com os objetivos do projeto." },
  { num: "03", icon: Headphones, title: "Colocamos em operação", desc: "Apoiamos a implantação, a preparação da equipe e os ajustes do fluxo." },
];

export function ProcessSection() {
  return (
    <section id="processo" className="process-section">
      <div className="process-container">
        <div className="process-heading">
          <span className="eyebrow">DA CONVERSA À ROTINA</span>
          <h2>Da necessidade à solução <em>em operação.</em></h2>
        </div>
        <div className="process-steps">
          {steps.map(({ icon: Icon, ...step }) => (
            <article className="process-step" key={step.num}>
              <span className="process-step-number">{step.num}</span>
              <span className="process-step-icon"><Icon size={21} aria-hidden="true" /></span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
