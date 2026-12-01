import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { eventMessage, whatsappLink } from "@/lib/contact";

const navLinks = [
  { label: "Soluções", href: "#produtos" },
  { label: "Como funciona", href: "#processo" },
  { label: "Sobre a JBX", href: "#sobre" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a className="brand-mark" href="#conteudo" aria-label="JBX Tecnologia Digital, início"><img src="/jbx-logo-transparent.png" alt="JBX Tecnologia Digital" width="1774" height="886" fetchPriority="high" /></a>
        <nav className="desktop-navigation" aria-label="Navegação principal">
          {navLinks.map((link) => <a href={link.href} key={link.href}>{link.label}</a>)}
          <a className="header-cta" href={whatsappLink(eventMessage())} target="_blank" rel="noopener noreferrer">Converse com a JBX <ArrowUpRight size={15} aria-hidden="true" /></a>
        </nav>
        <button className="mobile-menu-toggle" type="button" onClick={() => setOpen(!open)} aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="mobile-navigation">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      <div id="mobile-navigation" hidden={!open} className="mobile-navigation">
        <nav aria-label="Navegação para celular">
          {navLinks.map((link) => <a href={link.href} key={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
          <a className="mobile-navigation-cta" href={whatsappLink(eventMessage())} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Converse com a JBX <ArrowUpRight size={15} aria-hidden="true" /></a>
        </nav>
      </div>
    </header>
  );
}
