import { useMemo, useState } from 'react';
import { wa } from '../data/site.js';

const DIAS = [['2', '2 dias'], ['3', '3 dias'], ['4', '4 dias'], ['5', '5+ dias']];
const RITMOS = [['tranquilo', 'Tranquilo'], ['equilibrado', 'Equilibrado'], ['aventura', 'Aventura']];
const INTERESSES = [['lagoas', 'Lagoas e dunas'], ['rio', 'Rio e vilas'], ['mar', 'Mar e kitesurf'], ['caminhada', 'Caminhada']];

function sugerir(dias, ritmo, interesses) {
  const quer = (x) => interesses.includes(x);
  let lista, nota;
  if (ritmo === 'aventura' && quer('caminhada') && dias >= 4) {
    lista = [
      ['Travessia dos Lençóis', 'expedição a pé de lagoa em lagoa, com pernoites nas comunidades do parque'],
      ['Atins para fechar', 'um dia de mar e descanso na vila depois da travessia'],
    ];
    nota = 'A travessia pede preparo e datas flexíveis — a gente avalia seu ritmo antes de fechar.';
  } else {
    lista = [['Dia 1 · Lagoa Bonita', 'chegada em Barreirinhas e o pôr do sol clássico nos Grandes Lençóis']];
    if (dias >= 2) lista.push(['Dia 2 · ' + (quer('rio') ? 'Rio Preguiças' : 'Lagoa Azul'),
      quer('rio') ? 'lancha por Vassouras, Farol de Mandacaru e Caburé' : 'manhã de banho nas lagoas turquesa e tarde livre na cidade']);
    if (dias >= 3) lista.push(['Dia 3 · ' + (quer('mar') ? 'Atins' : quer('rio') ? 'Lagoa Azul' : 'Santo Amaro'),
      quer('mar') ? 'vila pé-na-areia, lagoas e mar — kite se o vento ajudar' : quer('rio') ? 'o circuito das lagoas azuis, sem pressa' : 'as lagoas enormes e tranquilas da outra porta do parque']);
    if (dias >= 4) lista.push(['Dia 4 · ' + (quer('caminhada') ? 'Caminhada nas dunas' : 'Santo Amaro'),
      quer('caminhada') ? 'trilha guiada de lagoa em lagoa, no seu passo' : 'dia inteiro nas lagoas de Santo Amaro, com retorno no fim da tarde']);
    if (dias >= 5) lista.push(['Dia 5 · Atins com pernoite', 'dormir na vila e acordar entre o rio e o mar antes de voltar']);
    nota = ritmo === 'tranquilo'
      ? 'Ritmo tranquilo: um passeio por dia, com manhãs ou tardes livres para descansar.'
      : 'Dá para encaixar nascer do sol nas dunas e passeio de quadriciclo — conta pra gente no WhatsApp.';
  }
  return { lista, nota };
}

export default function MonteSeuRoteiro() {
  const [dias, setDias] = useState(3);
  const [ritmo, setRitmo] = useState('tranquilo');
  const [interesses, setInteresses] = useState(['lagoas']);
  const { lista, nota } = useMemo(() => sugerir(dias, ritmo, interesses), [dias, ritmo, interesses]);
  const rotuloDias = dias >= 5 ? '5+ dias' : `${dias} dias`;
  const texto = `Olá! Montei uma ideia de roteiro no site da Areia Serena Viagens: ${rotuloDias}, ritmo ${ritmo}. Sugestão: ${lista.map((i) => i[0]).join(' + ')}. Podem me passar datas e valores?`;

  const alternarInteresse = (valor) => {
    setInteresses((atual) =>
      atual.includes(valor)
        ? atual.length > 1 ? atual.filter((i) => i !== valor) : atual
        : [...atual, valor]);
  };

  return (
    <section className="monte" id="monte">
      <div className="wrap">
        <p className="eyebrow">Monte seu roteiro</p>
        <h2 className="titulo">Quantos dias você tem?</h2>
        <p className="lead">Escolha os dias, o seu ritmo e o que mais te chama. A gente sugere uma combinação — e você manda direto pro nosso WhatsApp para ajustar.</p>
        <div className="grade">
          <div>
            <div className="campo"><span>Dias nos Lençóis</span>
              <div className="opcoes">
                {DIAS.map(([v, r]) => (
                  <button key={v} className="opcao" aria-pressed={dias === Number(v)} onClick={() => setDias(Number(v))}>{r}</button>
                ))}
              </div>
            </div>
            <div className="campo"><span>Seu ritmo</span>
              <div className="opcoes">
                {RITMOS.map(([v, r]) => (
                  <button key={v} className="opcao" aria-pressed={ritmo === v} onClick={() => setRitmo(v)}>{r}</button>
                ))}
              </div>
            </div>
            <div className="campo"><span>O que mais te chama (pode marcar vários)</span>
              <div className="opcoes">
                {INTERESSES.map(([v, r]) => (
                  <button key={v} className="opcao" aria-pressed={interesses.includes(v)} onClick={() => alternarInteresse(v)}>{r}</button>
                ))}
              </div>
            </div>
          </div>
          <div className="resultado" aria-live="polite">
            <h3>Sugestão para {rotuloDias} · ritmo {ritmo}</h3>
            <ol>
              {lista.map(([t, d]) => <li key={t}><b>{t}</b> — {d}.</li>)}
            </ol>
            <p className="nota">{nota}</p>
            <a className="btn btn-teal" href={wa(texto)} target="_blank" rel="noreferrer">Enviar essa ideia no WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}
