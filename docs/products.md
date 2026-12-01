# Site JBX Tecnologia Digital

## Posicionamento e público

A página apresenta a JBX Tecnologia Digital como parceira de implantação e suporte de plataformas de atendimento, CRM e automação. O objetivo principal é ajudar empresas que atendem pelo WhatsApp a reconhecer qual opção combina com a necessidade da operação e iniciar uma conversa pelo WhatsApp empresarial.

O guia de soluções recomenda um caminho conforme o desafio selecionado; é uma interação local do site, não um agente de IA conectado. A demonstração do Cortex é ilustrativa e não se conecta aos canais nem aos dados dos visitantes. A página usa a identidade JBX; logos de clientes e terceiros ficam fora da comunicação até haver autorização confirmada.

## Portfólio Intelligence

Os produtos são definidos em `src/data/products.ts` e renderizados por `ProductsSection`. Cada entrada usa `id`, `name`, `category`, `tagline`, `description`, `audience`, `features`, `channels` e `cta`.

- **Intelligence Starter:** atendimento instalado na infraestrutura da própria empresa, com foco em controle e governança dos dados. A adequação à LGPD depende também dos processos e das configurações adotadas.
- **Intelligence Pro:** CRM e relacionamento com clientes para organizar histórico, oportunidades, responsáveis e follow-up.
- **Intelligence Cortex:** plataforma de agentes para campanhas, YouTube, cobranças e documentação, em canais como WhatsApp e site. Pode usar IA local ou um provedor escolhido. O agente Detect analisa como IA e atendentes estão atuando no WhatsApp.

As descrições acima refletem o escopo informado pelo proprietário. Não inserir preços, métricas ou garantias de desempenho sem confirmação. A comunicação pública deve explicar capacidades e resultados para o cliente sem afirmar que a plataforma-base foi desenvolvida integralmente pela JBX.

## Contato e eventos

`src/lib/contact.ts` centraliza o WhatsApp empresarial e prepara mensagens de contato com contexto do site e do produto. A primeira dobra convida quem veio de um evento a informar isso na conversa. O visitante é quem envia a mensagem no WhatsApp; o site não registra o formulário em um CRM.

## Identidade e execução

A identidade visual usa o logo JBX como referência, com azul-marinho quase preto, azul elétrico, ciano e superfícies claras. O hero usa uma mensagem comercial direta, CTA azul sólido com texto branco e a projeção 3D mantida à direita, com rede Three.js animada pelo GSAP. O guia de solução e a demonstração ilustrativa do Cortex explicam casos de uso. `DESIGN.md` descreve as decisões duráveis; `src/styles.css` contém os tokens semânticos e `src/styles/brand-blue.css` aplica a identidade à landing page.

O título e a descrição da página ficam em `src/routes/index.tsx` e `src/routes/__root.tsx`. O ícone fica em `public/favicon.svg`. As logos e suas fontes estão em `public/brands/SOURCES.md`.

Desenvolvimento local: `npm install` e `npm run dev`.
