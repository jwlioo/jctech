export type Product = {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  audience: string;
  features: { title: string; description: string }[];
  channels: string[];
  cta: string;
};

export const products: Product[] = [
  {
    id: "starter",
    name: "Intelligence Starter",
    category: "ATENDIMENTO NA SUA INFRAESTRUTURA",
    tagline: "Mais controle sobre onde sua operação acontece.",
    description:
      "Centralize o atendimento da equipe com uma instalação no ambiente da própria empresa, pensada para organizações que priorizam controle e governança dos dados.",
    audience: "Para empresas que precisam manter a solução dentro da própria infraestrutura.",
    features: [
      { title: "Instalação local", description: "Implantação planejada para o ambiente da sua empresa." },
      { title: "Atendimento organizado", description: "Concentre conversas e acompanhe o trabalho da equipe." },
      { title: "Privacidade no projeto", description: "Requisitos de dados e acesso entram no planejamento." },
    ],
    channels: ["Ambiente próprio", "Atendimento", "Governança"],
    cta: "Conhecer o Starter",
  },
  {
    id: "pro",
    name: "Intelligence Pro",
    category: "CRM E RELACIONAMENTO COM CLIENTES",
    tagline: "Conversas conectadas ao processo comercial.",
    description:
      "Organize contatos, oportunidades e próximos passos em uma operação de CRM que aproxima atendimento e vendas.",
    audience: "Para equipes que precisam acompanhar clientes e oportunidades com mais contexto.",
    features: [
      { title: "Visão do cliente", description: "Histórico e conversas reunidos para sua equipe." },
      { title: "Oportunidades em andamento", description: "Organize etapas, responsáveis e follow-ups." },
      { title: "Rotina conectada", description: "Configure automações e integrações para o seu processo." },
    ],
    channels: ["CRM", "Atendimento", "Vendas"],
    cta: "Conhecer o Pro",
  },
  {
    id: "cortex",
    name: "Intelligence Cortex",
    category: "AGENTES DE IA PARA A SUA OPERAÇÃO",
    tagline: "Agentes especializados, trabalhando em conjunto.",
    description:
      "Crie agentes para tarefas específicas e disponibilize-os no WhatsApp ou no site. Use IA local ou conecte o provedor que fizer sentido para o projeto.",
    audience: "Para empresas que querem automatizar tarefas sem perder a visão da operação.",
    features: [
      { title: "Agentes por tarefa", description: "Campanhas, YouTube, cobranças e documentação." },
      { title: "No WhatsApp ou no site", description: "Mais de um agente pode atuar nos canais da empresa." },
      { title: "Detect", description: "Analisa como a IA e a equipe atendem pelo WhatsApp." },
    ],
    channels: ["IA local", "Seu provedor", "WhatsApp e site"],
    cta: "Conhecer o Cortex",
  },
];
