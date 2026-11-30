import sim from '../sim-ed01.json';
const S = sim.scenarios;
const br = (v) => String(v).replace('.', ',');
export default {
  slug: '01-envelhecimento-celular', number: 1, date: '2026-11-25', category: 'Biologia', readMin: 9, simId: 'ed01',
  title: 'E se o envelhecimento fosse, em parte, um problema de faxina?',
  subtitle: 'Células que deixam de se dividir mas não vão embora, e a corrida para removê-las.',
  summary: 'Células senescentes se acumulam com a idade e liberam sinais inflamatórios. Uma revisão de 2025 mapeia como removê-las ou silenciá-las. Testamos a ideia num modelo computacional.',
  cover: '/images/edicao-01-capa.jpg', coverAlt: 'Células envelhecidas dando lugar a células vibrantes',
  paper: { title: 'Targeting Senescence: A Review of Senolytics and Senomorphics in Anti-Aging Interventions', authors: 'Saliev T, Singh PB', journal: 'Biomolecules', year: 2025, license: 'CC BY', links: [['DOI 10.3390/biom15060860', 'https://doi.org/10.3390/biom15060860'], ['Europe PMC (PMID 40563501)', 'https://europepmc.org/article/MED/40563501'], ['PMC12190739', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12190739/']] },
  proteins: true,
  oneMinute: 'Com a idade, algumas células param de se multiplicar, mas não morrem. Ficam nos tecidos liberando sinais inflamatórios. Uma revisão de 2025 organiza as duas grandes estratégias: eliminar essas células (senolíticos) ou silenciar o que elas secretam (senomórficos). Aqui também testamos a lógica do acúmulo num modelo computacional.',
  glossary: [
    ['Senescência', 'Estado em que a célula para de se dividir de forma estável, mas continua viva e ativa.'],
    ['Ciclo celular', 'Conjunto de etapas em que uma célula cresce e se divide para gerar novas células.'],
    ['SASP', 'Sigla em inglês para o coquetel de moléculas inflamatórias que células senescentes liberam ao redor.'],
    ['Senolíticos', 'Medicamentos que fazem as células senescentes morrerem de forma seletiva.'],
    ['Senomórficos', 'Medicamentos que não matam essas células, mas reduzem os sinais inflamatórios que elas emitem.'],
    ['Apoptose', 'Morte celular programada — um “desligamento” ordenado da célula.'],
    ['Biomarcador', 'Sinal mensurável (como uma proteína no sangue ou na pele) que indica o que ocorre no corpo.'],
    ['Pré-clínico', 'Testes feitos em células no laboratório ou em animais, antes de testar em seres humanos.'],
    ['Polifenóis', 'Substâncias naturais encontradas em plantas e frutas, algumas testadas contra a senescência.'],
    ['Epigenético', 'Mecanismo que liga ou desliga genes sem alterar a sequência original do DNA.'],
  ],
  discovery: [
    'Imagine uma cidade em que alguns moradores deixam de trabalhar, mas continuam ocupando as casas e passam o dia gritando alarmes pelas janelas. Em pequena escala, isso é útil: ajuda a cicatrizar feridas e a travar células que poderiam virar câncer. O problema começa quando esses moradores se acumulam.',
    'É assim que os cientistas descrevem a <b>senescência celular</b>: uma parada estável do ciclo celular (o processo de multiplicação das células), acompanhada de mudanças profundas no comportamento da célula. Essas células liberam moléculas inflamatórias, fatores de crescimento (sinais químicos que estimulam outras células) e enzimas (proteínas que aceleram reações e remodelam o tecido ao redor) — conjunto conhecido como <b>SASP</b>. A revisão de Saliev e Singh (2025) destaca que, no longo prazo, esse ambiente atrapalha a regeneração, gera inflamação crônica silenciosa e se associa a doenças da idade.',
    'A revisão organiza duas grandes frentes terapêuticas. Os <b>senolíticos</b> induzem a morte programada (apoptose) seletiva das células senescentes — entre eles, remédios que bloqueiam enzimas de sobrevivência (inibidores de tirosina-quinase), fármacos que desligam proteínas de defesa da família BCL-2 e polifenóis naturais de plantas. Já os <b>senomórficos</b> mantêm as células vivas, mas acalmam seus sinais nocivos, incluindo remédios que freiam vias internas de crescimento e inflamação (mTOR e JAK), derivados da rapamicina (rapalogs) e moduladores epigenéticos.',
  ],
  mechanismIntro: 'Os cartões acima foram consultados no UniProt (o principal banco público internacional de proteínas) e mostram três “freios” clássicos da divisão celular: CDKN2A (p16), CDKN1A (p21) e TP53 (p53). A revisão cita, por exemplo, um estudo de pele em que um tratamento tópico (aplicado diretamente na pele) reduziu justamente marcadores como p16INK4a e p21CIP1 — nomes técnicos dessas mesmas proteínas.',
  mechanism: [
    'A revisão também reúne abordagens que mostram a diversidade do campo: um conjugado anticorpo-fármaco (uma espécie de “míssil guiado” que usa um anticorpo para reconhecer a proteína B2M, muito presente na superfície de células senescentes, e entregar um remédio apenas ali); vesículas extracelulares (bolhinhas microscópicas carregadoras de sinais) retiradas de células-tronco jovens que reduziram a senescência e prolongaram a saúde em camundongos; e proteínas mensageiras como GDF11 (que reverteu parcialmente a senescência em células-tronco em laboratório) e o hormônio FGF21, que sugere que a senescência também influencia o organismo à distância.',
  ],
  factBox: 'O estudo é uma <b>revisão</b>: ele sintetiza trabalhos de vários grupos, em sua maioria pré-clínicos (células e camundongos). Os autores apontam quatro grandes barreiras antes de isso virar rotina clínica: a heterogeneidade (células senescentes variam muito de um órgão para outro), efeitos que dependem do contexto, riscos fora do alvo (atingir células saudáveis por engano) e a falta de biomarcadores confiáveis em seres humanos.',
  labIntro: 'Será que a lógica de “acumular e limpar” se sustenta numa conta simples? Usamos um modelo de <b>remoção saturável</b>, inspirado na forma qualitativa proposta por Karin e colaboradores (<i>Nature Communications</i>, 2019): novas células senescentes surgem em ritmo crescente com a idade, mas o sistema de limpeza do corpo tem capacidade máxima. Quando a produção ultrapassa essa capacidade, o acúmulo dispara.',
  labResult: `No modelo, a linha de base cruza o limiar crítico em mediana aos <b>${br(S.baseline.mc_median)}</b> anos (faixa P10–P90: ${br(S.baseline.mc_p10)}–${br(S.baseline.mc_p90)}). Reduzir 20% da produção de dano adia a mediana para <b>${br(S.less_damage.mc_median)}</b> anos; preservar a limpeza imune (+25%), para <b>${br(S.immune.mc_median)}</b> anos. Pulsos periódicos de remoção a partir dos 50 anos tiveram o maior efeito: adiaram a mediana para <b>${br(S.senolytic.mc_median)}</b> anos (faixa P10–P90: ${br(S.senolytic.mc_p10)} a mais de 100), e 13% das trajetórias nem chegaram a cruzar o limiar antes dos 100 anos (${Math.round(S.senolytic.mc_fraction_reaching * 100)}% cruzaram).`,
  conclusionFact: 'a senescência é um mecanismo central do envelhecimento e existem duas famílias principais de estratégias para agir sobre ela, com resultados promissores sobretudo em células e modelos animais.',
  conclusionExplore: 'num modelo matemático simples, atuar sobre a <i>remoção</i> periódica pode ter impacto igual ou maior do que apenas reduzir a produção de dano. É uma hipótese conceitual, não evidência clínica.',
  open: ['Como identificar e acompanhar células senescentes em humanos vivos, sem biomarcadores universais?', 'Quanto da senescência é benéfica (cicatrização, proteção contra tumores) e quanto se pode remover sem prejuízo?', 'Senolíticos e senomórficos funcionam melhor combinados ou em fases diferentes da vida?', 'Os parâmetros do modelo poderiam ser calibrados com dados públicos reais de envelhecimento humano?'],
  sources: [['Saliev T, Singh PB. Biomolecules 2025 (CC BY)', 'https://doi.org/10.3390/biom15060860'], ['Europe PMC (PMID 40563501 / PMC12190739)', 'https://europepmc.org/article/MED/40563501'], ['UniProt P42771 (CDKN2A)', 'https://www.uniprot.org/uniprotkb/P42771'], ['UniProt P38936 (CDKN1A)', 'https://www.uniprot.org/uniprotkb/P38936'], ['UniProt P04637 (TP53)', 'https://www.uniprot.org/uniprotkb/P04637']],
  basis: 'texto completo do artigo (Europe PMC) e banco de proteínas UniProt',
};
