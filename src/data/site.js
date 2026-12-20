// Número de exemplo — substituir pelo WhatsApp oficial da agência.
export const WHATSAPP = '5598970012213';
export const WHATSAPP_NUMERO = '(98) 97001-2213';
export const wa = (texto) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
export const WA_GERAL = wa('Olá! Quero conhecer os roteiros da Areia Serena Viagens nos Lençóis Maranhenses.');

export const roteiros = [
  { nome: 'Grandes Lençóis · Lagoa Bonita', img: '/images/lagoa-bonita.webp', alt: 'Pôr do sol no circuito Lagoa Bonita', meta: ['Meio dia', 'Saída de Barreirinhas'], desc: 'O clássico: subida da duna, lagoas em sequência e o pôr do sol mais famoso do parque para fechar o dia.' },
  { nome: 'Circuito Lagoa Azul', img: '/images/lagoa-azul.webp', alt: 'Lagoa Azul cercada por dunas brancas', meta: ['Meio dia', 'Banho garantido'], desc: 'Águas turquesa entre dunas altas, com tempo de sobra para nadar e caminhar pela crista da areia.' },
  { nome: 'Rio Preguiças · Vassouras, Mandacaru e Caburé', img: '/images/rio-preguicas.webp', alt: 'Lancha navegando pelo Rio Preguiças', meta: ['Dia inteiro', 'Lancha'], desc: 'Navegação pelo rio com parada nos Pequenos Lençóis, subida ao Farol de Mandacaru e almoço em Caburé, entre rio e mar.' },
  { nome: 'Atins · vila, lagoas e mar', img: '/images/atins.webp', alt: 'Vila de Atins entre o rio e o oceano', meta: ['Dia inteiro ou pernoite', 'Kitesurf'], desc: 'A vila pé-na-areia na foz do rio: lagoas a pé ou de quadriciclo, praia vazia e o vento certo para o kite.' },
  { nome: 'Santo Amaro · lagoas sem pressa', img: '/images/santo-amaro.webp', alt: 'Dunas e lagoas de Santo Amaro', meta: ['Dia inteiro ou pernoite', 'Menos movimento'], desc: 'A porta mais tranquila do parque, com lagoas enormes coladas na cidade e aquele silêncio que só a areia faz.' },
  { nome: 'Travessia dos Lençóis', img: '/images/travessia.webp', alt: 'Caminhantes à beira de lagoa na travessia', meta: ['3 a 5 dias', 'A pé, com guia'], desc: 'A expedição completa, de lagoa em lagoa, dormindo nas comunidades do parque. Para quem quer o deserto inteiro.' },
];

export const galeria = [
  { src: '/images/hero-quadriciclos-dunas.webp', alt: 'Quadriciclos atravessando as dunas dos Lençóis', legenda: 'Trilhas de quadriciclo', larga: true },
  { src: '/images/farol-mandacaru.webp', alt: 'Farol de Mandacaru, preto e branco, visto de cima', legenda: 'Farol de Mandacaru' },
  { src: '/images/atins.webp', alt: 'Vila de Atins entre o rio e o mar, vista aérea', legenda: 'Atins' },
  { src: '/images/por-do-sol-rio.webp', alt: 'Pôr do sol dourado sobre o Rio Preguiças', legenda: 'Rio Preguiças' },
  { src: '/images/travessia.webp', alt: 'Caminhantes à beira de uma lagoa durante a travessia', legenda: 'Travessia a pé' },
  { src: '/images/santo-amaro.webp', alt: 'Dunas brancas e lagoas turquesa em Santo Amaro', legenda: 'Santo Amaro', larga: true },
];

export const passos = [
  { titulo: 'Chama no WhatsApp', texto: 'Conta suas datas, quantas pessoas vão e onde vocês vão ficar. A gente responde com as opções para o seu período.' },
  { titulo: 'Fecha o roteiro', texto: 'Combinamos circuitos, horários e valores por escrito, sem surpresa. Você confirma e a vaga fica reservada.' },
  { titulo: 'A gente busca você', texto: 'No dia, passamos na sua hospedagem no horário combinado. Leve roupa de banho, protetor e vontade de ficar.' },
];

export const perguntas = [
  { q: 'Qual é a melhor época para ver as lagoas cheias?', a: 'As lagoas se formam com as chuvas do primeiro semestre e ficam no auge entre junho e setembro. Fora desse período o parque continua lindo — dunas, rio e mar rendem o ano todo —, mas as lagoas menores podem estar secas.' },
  { q: 'Preciso de preparo físico para os passeios?', a: 'Os circuitos de Lagoa Bonita e Lagoa Azul têm caminhadas curtas sobre a areia, com paradas para banho. A travessia é o roteiro exigente: são vários dias caminhando, e a gente avalia seu preparo antes de fechar.' },
  { q: 'Vocês buscam na hospedagem?', a: 'Sim. Nos passeios que saem de Barreirinhas, buscamos e deixamos você na sua hospedagem na cidade. Para Atins e Santo Amaro, combinamos o ponto de encontro ou o transfer conforme o roteiro.' },
  { q: 'O que levar para um dia de lagoas?', a: 'Roupa de banho já vestida, protetor solar, chapéu ou boné, óculos de sol, água e uma canga. Evite levar muita coisa: nos veículos do parque o espaço é enxuto e a areia entra em tudo.' },
  { q: 'Como funcionam valores e pagamento?', a: 'Os valores variam conforme o circuito, a data e o tamanho do grupo, por isso a gente passa tudo por escrito no WhatsApp antes de você confirmar. Sem taxa escondida: o combinado é o combinado.' },
  { q: 'E se chover no dia do passeio?', a: 'Chuva passageira faz parte dos Lençóis e costuma abrir rápido. Se o tempo fechar de verdade ou o parque restringir a entrada, remarcamos para outro dia da sua estadia ou devolvemos o valor do passeio não realizado.' },
];
