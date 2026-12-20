import { galeria } from '../data/site.js';

export default function Galeria() {
  return (
    <section className="galeria" id="galeria">
      <div className="wrap">
        <p className="eyebrow">Galeria</p>
        <h2 className="titulo">Postais que você vai pisar</h2>
        <div className="fotos">
          {galeria.map((g) => (
            <figure className={g.larga ? 'larga' : ''} key={g.src + g.legenda}>
              <img src={g.src} alt={g.alt} loading="lazy" />
              <figcaption>{g.legenda}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
