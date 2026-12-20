import { roteiros, wa } from '../data/site.js';

export default function Roteiros() {
  return (
    <section className="roteiros" id="roteiros">
      <div className="wrap">
        <p className="eyebrow">Roteiros</p>
        <h2 className="titulo">Os caminhos dos Lençóis</h2>
        <p className="lead">Seis jeitos de entrar no parque e no rio — do passeio de meio dia à travessia completa. Valores e disponibilidade a gente confirma no WhatsApp, conforme data e tamanho do grupo.</p>
        <div className="cards">
          {roteiros.map((r) => (
            <article className="card" key={r.nome}>
              <img src={r.img} alt={r.alt} loading="lazy" />
              <div className="corpo">
                <div className="meta">
                  {r.meta.map((m, i) => <span className={`chip${i ? ' dourado' : ''}`} key={m}>{m}</span>)}
                </div>
                <h3>{r.nome}</h3>
                <p>{r.desc}</p>
                <a className="consultar-btn" href={wa(`Olá! Quero saber mais sobre o roteiro ${r.nome} da Areia Serena Viagens.`)} target="_blank" rel="noreferrer">Consultar datas →</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
