import { passos } from '../data/site.js';

export default function Reservar() {
  return (
    <section className="reservar" id="reservar">
      <div className="wrap">
        <p className="eyebrow">Como reservar</p>
        <h2 className="titulo">Três passos e pé na areia</h2>
        <div className="passos">
          {passos.map((p, i) => (
            <div className="passo" key={p.titulo}>
              <div className="num">{i + 1}</div>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
