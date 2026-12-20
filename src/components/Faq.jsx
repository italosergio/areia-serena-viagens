import { perguntas } from '../data/site.js';

export default function Faq() {
  return (
    <section className="faq" id="faq">
      <div className="wrap">
        <p className="eyebrow">Dúvidas frequentes</p>
        <h2 className="titulo">Antes de arrumar a mochila</h2>
        <div className="lista">
          {perguntas.map((p) => (
            <details key={p.q}>
              <summary>{p.q}</summary>
              <p>{p.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
