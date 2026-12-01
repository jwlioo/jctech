import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { businessWhatsApp } from "@/lib/contact";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <a className="footer-brand" href="#conteudo">JBX</a>
          <p>Tecnologia digital para organizar atendimento e vendas.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <ul>
            <li><a href="#produtos">Soluções</a></li>
            <li><a href="#processo">Como funciona</a></li>
            <li><a href="#sobre">Sobre a JBX</a></li>
          </ul>
        </div>
        <div>
          <h3>Fale com a gente</h3>
          <ul>
            <li><Phone size={16} aria-hidden="true" /><a href={`tel:+${businessWhatsApp}`}>+55 15 93618-2763</a></li>
            <li><Mail size={16} aria-hidden="true" /><a href="mailto:julio.botacciohightechx@gmail.com">julio.botacciohightechx@gmail.com</a></li>
            <li><MapPin size={16} aria-hidden="true" /><span>Sorocaba · SP</span></li>
          </ul>
        </div>
        <div>
          <h3>Redes sociais</h3>
          <a className="footer-social" href="https://instagram.com/Jctech.tecnologia" target="_blank" rel="noopener noreferrer"><Instagram size={16} aria-hidden="true" /> @Jctech.tecnologia</a>
        </div>
      </div>
      <div className="footer-legal">
        <span>© {new Date().getFullYear()} JBX Tecnologia Digital. Todos os direitos reservados.</span>
        <span>CNPJ: 64.274.680/0001-14</span>
      </div>
    </footer>
  );
}
