export default function Hero() {
  return (
    <div className="hero" id="inicio">
      <img className="fundo" src="/images/dunas-lagoas-aereo.webp" alt="Vista aérea das dunas e lagoas dos Lençóis Maranhenses ao entardecer" />
      <div className="wrap">
        <p className="eyebrow">Barreirinhas · Lençóis Maranhenses</p>
        <h1>Onde a areia encontra a <em>água calma</em></h1>
        <p>Roteiros pelos Grandes Lençóis, pelo Rio Preguiças e pelas vilas de Atins e Santo Amaro — no seu ritmo, com guia local e tudo organizado antes de você sair da pousada.</p>
        <div className="acoes">
          <a className="btn btn-dourado" href="#roteiros">Ver roteiros</a>
          <a className="btn btn-linha" href="#monte">Montar meu roteiro</a>
        </div>
        <div className="faixa">
          <span><b>6 roteiros</b>clássicos e travessia</span>
          <span><b>3 bases</b>Barreirinhas · Atins · Santo Amaro</span>
          <span><b>Jun–set</b>lagoas no auge</span>
        </div>
      </div>
    </div>
  );
}
