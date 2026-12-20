const pilares = [
  ['Guia local', 'Quem conduz conhece cada duna, cada maré e o melhor horário de cada lagoa.'],
  ['Grupos pequenos', 'Saídas enxutas para o passeio ter tempo de banho, foto e silêncio.'],
  ['Tudo combinado', 'Busca na hospedagem, roteiro do dia e retorno confirmados no WhatsApp.'],
];

export default function Sobre() {
  return (
    <section className="sobre" id="sobre">
      <div className="wrap grade">
        <div>
          <p className="eyebrow">Sobre a agência</p>
          <h2 className="titulo">Serenidade também se planeja</h2>
          <p className="lead">A Areia Serena nasceu em Barreirinhas com uma ideia simples: os Lençóis são imensos, mas a sua viagem não precisa ser corrida. A gente combina os circuitos certos para os seus dias, o seu fôlego e a época das lagoas — e cuida da logística para você só cuidar da paisagem.</p>
          <div className="pilares">
            {pilares.map(([t, d]) => (
              <div className="pilar" key={t}><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
        <figure className="foto" style={{ margin: 0 }}>
          <img src="/images/lagoa-bonita.webp" alt="Pôr do sol sobre lagoa entre dunas no circuito Lagoa Bonita" loading="lazy" />
          <figcaption>Fim de tarde no circuito Lagoa Bonita, o clássico de Barreirinhas.</figcaption>
        </figure>
      </div>
    </section>
  );
}
