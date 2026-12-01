import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ProductsSection } from "@/components/ProductsSection";
import { CortexDemo } from "@/components/CortexDemo";
import { AboutSection } from "@/components/AboutSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "JBX Tecnologia Digital | Atendimento e vendas organizados" },
      { name: "description", content: "Organize o atendimento, as conversas e as oportunidades da sua empresa. Conheça plataformas de CRM, atendimento e agentes com implantação JBX." },
      { property: "og:title", content: "JBX Tecnologia Digital | Atendimento e vendas organizados" },
      { property: "og:description", content: "A JBX ajuda empresas a organizar o atendimento e as vendas com plataformas, automações e implantação acompanhada." },
      { property: "og:type", content: "website" },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <HeroSection />
        <ProductsSection />
        <CortexDemo />
        <ProcessSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
