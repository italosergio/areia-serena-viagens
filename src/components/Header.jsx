import { useEffect, useState } from 'react';
import { WA_GERAL } from '../data/site.js';

export default function Header() {
  const [solido, setSolido] = useState(false);
  useEffect(() => {
    const aoRolar = () => setSolido(window.scrollY > 40);
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);
  return (
    <header className={`topo${solido ? ' solido' : ''}`}>
      <div className="wrap">
        <a className="marca" href="#inicio" aria-label="Areia Serena Viagens — início">
          <span className="selo" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M2 17c3.5-5.5 7-8 10-8s6.5 2.5 10 8" stroke="#083a3f" strokeWidth="1.8" strokeLinecap="round" /><path d="M2 20.5c3-2.4 6.5-3.6 10-3.6s7 1.2 10 3.6" stroke="#083a3f" strokeWidth="1.8" strokeLinecap="round" /><circle cx="17.5" cy="5.5" r="2.4" fill="#083a3f" /></svg>
          </span>
          <span><b>Areia Serena</b><small>Viagens · Lençóis</small></span>
        </a>
        <nav className="menu" aria-label="Navegação principal">
          <a href="#sobre">Sobre</a>
          <a href="#roteiros">Roteiros</a>
          <a href="#monte">Monte o seu</a>
          <a href="#galeria">Galeria</a>
          <a href="#faq">Dúvidas</a>
          <a className="cta" href={WA_GERAL} target="_blank" rel="noreferrer">Reservar</a>
        </nav>
      </div>
    </header>
  );
}
