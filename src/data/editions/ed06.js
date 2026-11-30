import sim from '../sim-ed06.json';
const S = sim.scenarios;
const br = (v) => String(v).replace('.', ',');
const pct = (f) => (f > 0 && f * 100 < 1 ? `${(f * 100).toFixed(1).replace('.', ',')}%` : `${Math.round(f * 100)}%`);
export default {
  slug: '06-exoplaneta-sem-atmosfera', number: 6, date: '2026-11-30', category: 'Astronomia', readMin: 8, simId: 'ed06',
  title: 'O planeta rochoso que o James Webb olhou e não viu atmosfera',
  subtitle: 'Um “não” bem medido também é descoberta: TOI-1685b parece ser uma rocha quente quase nua.',
  summary: 'O telescópio James Webb observou a super-Terra TOI-1685b e não encontrou sinais de uma atmosfera espessa. Os autores sugerem que a densidade menor que a da Terra pode vir de elementos leves escondidos no interior.',
  cover: '/images/edicao-06-capa.jpg', coverAlt: 'Exoplaneta cruzando uma estrela com fino brilho na borda',
  paper: { title: 'A Featureless JWST NIRISS/SOSS Spectrum Reveals No Primary Atmosphere on the Hot Super-Earth TOI-1685b and Suggests Sequestration of Light Elements in the Interior', authors: 'Adamski H, Schlichting HE, Benneke B, et al. (14 autores)', journal: 'arXiv (aceito no The Astrophysical Journal — ApJ)', year: 2026, license: 'verificar a licença no arXiv', links: [['arXiv:2611.35331', 'https://arxiv.org/abs/2611.35331'], ['PDF', 'https://arxiv.org/pdf/2611.35331v1']] },
  oneMinute: 'Quando um planeta passa na frente da sua estrela, um fio de luz pode atravessar a atmosfera dele e carregar pistas dos gases presentes. O telescópio James Webb observou assim a super-Terra quente TOI-1685b e obteve um espectro “liso” — sem sinais de atmosfera espessa. O artigo, já aceito no The Astrophysical Journal, também levanta a hipótese de que elementos leves estejam presos no interior do planeta.',
  glossary: [
    ['Exoplaneta', 'Planeta que gira em torno de outra estrela fora do Sistema Solar.'],
    ['Super-Terra', 'Planeta rochoso maior e mais pesado que a Terra, mas bem menor que Netuno.'],
    ['Trânsito', 'Passagem do planeta na frente da estrela, que diminui levemente o brilho observado.'],
    ['Espectroscopia de transmissão', 'Técnica que analisa a luz da estrela filtrada pelas bordas do planeta durante o trânsito para identificar gases.'],
    ['Espectro sem feições', 'Gráfico de luz “liso”, sem picos nem vales característicos de gases — sugere falta de atmosfera ou nuvens opacas.'],
    ['ppm', 'Partes por milhão: 20 ppm equivale a uma variação minúscula de 0,002% no brilho da estrela.'],
    ['Anã M (anã vermelha)', 'Estrela pequena, mais fria e avermelhada que o Sol — o tipo mais comum na galáxia.'],
    ['Peso molecular médio', '“Peso” típico das moléculas do ar: hidrogênio pesa ~2 g/mol; vapor d’água, 18; o ar da Terra, ~29.'],
    ['3σ e 5σ (sigmas)', 'Escala de confiança estatística: 3σ equivale a ~99,7% de certeza; 5σ é o padrão-ouro para confirmar uma descoberta.'],
    ['Metalicidade (“rica em metais”)', 'Na astronomia, “metais” são todos os elementos mais pesados que hidrogênio e hélio (como oxigênio, carbono e ferro).'],
  ],
  discovery: [
    'Uma das maiores perguntas da astronomia atual é se planetas rochosos próximos de estrelas pequenas e avermelhadas (anãs M) conseguem segurar uma atmosfera. Essas estrelas emitem rajadas intensas de radiação que podem varrer o ar de planetas vizinhos.',
    'Adamski e colaboradores (2026) apresentam o primeiro espectro obtido pelo telescópio James Webb com o instrumento NIRISS/SOSS — que separa a luz do vermelho ao infravermelho próximo (0,6 a 2,8 micrômetros) — da super-Terra quente <b>TOI-1685b</b>. O planeta tem temperatura estimada perto de <b>1060 K (cerca de 790 °C)</b>, cerca de 3,03 vezes a massa da Terra e 1,43 vez o raio terrestre, orbitando uma anã vermelha do tipo M2.5.',
  ],
  mechanismIntro: null,
  mechanism: [
    'Mesmo alcançando precisão impressionante — incerteza de apenas <b>20 ppm</b> em fatias estreitas de cor de 30 nanômetros —, os autores <b>não encontraram feições espectrais</b> (os picos e vales que funcionam como “impressões digitais” de gases), apenas uma inclinação suave atribuída a manchas da própria estrela (contaminação estelar). Somado a observações anteriores do Webb, o resultado é compatível com ausência de atmosfera substancial, nuvens altas e opacas (nuvens cinzentas que bloqueiam todas as cores igualmente) ou uma atmosfera muito compacta de peso molecular acima de 7 g/mol (>3σ). Atmosferas leves e sem nuvens com pressão acima de 1 milibar (apenas 0,1% da pressão do ar na Terra) ficam descartadas.',
    'Fica então um quebra-cabeça: descontando a compressão da gravidade extra (escalada para 1 massa terrestre), a densidade do planeta é <b>84 ± 14%</b> da terrestre — ou seja, ele é um pouco “leve” demais para ser pura rocha e ferro como a Terra. Sem um envelope gasoso externo para explicar isso, os autores apontam duas saídas: um núcleo de ferro menor que o normal ou elementos leves (hidrogênio e oxigênio) dissolvidos no núcleo metálico interior. Eles favorecem a segunda hipótese porque a estrela hospedeira é rica em metais (elementos pesados), o que torna um núcleo pobre em ferro menos provável.',
  ],
  factBox: 'O manuscrito está disponível no arXiv já <b>aceito para publicação no <i>The Astrophysical Journal</i> (ApJ)</b> — ou seja, passou por revisão por pares, aguardando apenas a versão final diagramada da revista. Mesmo assim, “não detectar” não equivale a “provar ausência absoluta”: o dado descarta atmosferas leves e limpas, mas atmosferas muito finas, pesadas ou nubladas continuam difíceis de enxergar.',
  labIntro: 'Quantos trânsitos um telescópio precisa observar para enxergar uma atmosfera com segurança? Num modelo estatístico simples, cada trânsito traz um ruído (oscilação aleatória) de ~60 ppm (valor hipotético nosso), e somar <i>N</i> trânsitos reduz esse ruído por √<i>N</i> — ou seja, cortar o erro pela metade exige quatro vezes mais observações. Comparamos quatro atmosferas hipotéticas de sinais diferentes até atingirem o padrão de detecção 5σ.',
  labResult: `Uma atmosfera rica em hidrogênio (sinal ~150 ppm) foi detectada em mediana com <b>${br(S.h2.mc_median)}</b> trânsitos. Uma rica em vapor d’água (~60 ppm) exigiu <b>${S.water.mc_median >= 31 ? 'mais de 30' : br(S.water.mc_median)}</b> trânsitos, e ${pct(S.water.mc_fraction_reaching)} das simulações alcançaram 5σ em até 30 observações. Já com nuvens espessas (~25 ppm) ou uma atmosfera compacta e pesada (~12 ppm), quase nenhuma simulação conseguiu detecção em 30 trânsitos (${pct(S.cloud.mc_fraction_reaching)} e ${pct(S.heavy.mc_fraction_reaching)}). É por isso que o “não” do Webb descarta com força atmosferas leves, enquanto atmosferas pesadas ou nubladas podem continuar escondidas no ruído.`,
  conclusionFact: 'o espectro do James Webb para TOI-1685b não mostra feições gasosas, descartando atmosferas leves sem nuvens e reforçando o padrão de planetas rochosos muito quentes sem atmosfera primária ao redor de anãs vermelhas; a baixa densidade pode vir de elementos leves presos no interior.',
  conclusionExplore: 'atmosferas pesadas ou cobertas por nuvens produzem sinais tão pequenos que exigem dezenas de trânsitos para sair do ruído — uma ilustração didática baseada em parâmetros hipotéticos.',
  open: ['Planetas rochosos muito próximos de anãs vermelhas perdem quase sempre toda a atmosfera, ou alguns conseguem formar atmosferas secundárias de CO₂?', 'Como testar de forma independente se hidrogênio e oxigênio realmente ficam retidos no núcleo de super-Terras quentes?', 'Observações futuras em comprimentos de onda mais longos (como no infravermelho médio com o instrumento MIRI do Webb) conseguiriam separar rocha nua de uma atmosfera muito fina?', 'A que distância mínima de uma anã M um planeta rochoso passa a conseguir reter ar de forma estável?'],
  sources: [['Adamski H et al. arXiv:2611.35331 (aceito no ApJ)', 'https://arxiv.org/abs/2611.35331'], ['PDF no arXiv', 'https://arxiv.org/pdf/2611.35331v1']],
  basis: 'resumo e metadados do artigo (arXiv)',
};
