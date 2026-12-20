import { WA_GERAL, WHATSAPP_NUMERO } from '../data/site.js';

export default function Footer() {
  return (
    <>
      <footer>
        <div className="wrap">
          <div className="grade">
            <div>
              <h3>Areia Serena Viagens</h3>
              <p style={{ margin: 0, maxWidth: '38ch' }}>Roteiros pelos Lençóis Maranhenses a partir de Barreirinhas — lagoas, rio, vilas e travessia, no seu ritmo.</p>
            </div>
            <div>
              <h4>Navegue</h4>
              <ul>
                <li><a href="#sobre">Sobre</a></li>
                <li><a href="#roteiros">Roteiros</a></li>
                <li><a href="#monte">Monte seu roteiro</a></li>
                <li><a href="#faq">Dúvidas frequentes</a></li>
              </ul>
            </div>
            <div>
              <h4>Contato</h4>
              <ul>
                <li><a href={WA_GERAL} target="_blank" rel="noreferrer">WhatsApp {WHATSAPP_NUMERO}</a></li>
                <li><a href="#reservar">Barreirinhas · Maranhão</a></li>
              </ul>
              <p style={{ fontSize: '.85rem', margin: '10px 0 0', opacity: 0.8 }}>Número de exemplo — substitua pelo WhatsApp oficial da agência.</p>
            </div>
          </div>
          <div className="fim">
            <span>© 2026 Areia Serena Viagens · Barreirinhas/MA</span>
            <span>Site demonstrativo de agência fictícia, feito para apresentação.</span>
          </div>
        </div>
      </footer>
      <a className="wpp" href={WA_GERAL} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp (número de exemplo)">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.4.7 4.7 2 6.7L4.6 27l5.6-1.4c1.7 1 3.7 1.5 5.8 1.5 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.7c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-3.9 1 1-3.8-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.8C5.4 9.4 10.2 4.7 16 4.7S26.6 9.4 26.6 15 21.8 24.7 16 24.7zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.2 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.9-.8 2.1-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z" /></svg>
      </a>
    </>
  );
}
