import { ArrowUpRight, MessageCircle } from "lucide-react";
import { businessWhatsApp, eventMessage, whatsappLink } from "@/lib/contact";

export function ContactSection() {
  return (
    <section id="contato" className="contact-invitation contact-invitation--blue" aria-labelledby="contact-title">
      <div className="contact-main">
        <span className="eyebrow">O PRÓXIMO PASSO COMEÇA COM UMA CONVERSA</span>
        <h2 id="contact-title">Vamos encontrar a solução <em>certa para você.</em></h2>
        <p>Conte o que sua equipe precisa melhorar. A gente ajuda a escolher por onde começar.</p>
      </div>
      <div className="contact-actions">
        <a className="contact-whatsapp" href={whatsappLink(eventMessage())} target="_blank" rel="noopener noreferrer">
          <MessageCircle size={18} aria-hidden="true" /> Conversar pelo WhatsApp <ArrowUpRight size={17} aria-hidden="true" />
        </a>
        <a className="contact-number" href={`https://wa.me/${businessWhatsApp}`} target="_blank" rel="noopener noreferrer">+55 15 93618-2763</a>
      </div>
    </section>
  );
}
