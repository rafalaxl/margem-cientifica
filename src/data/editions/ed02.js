import sim from '../sim-ed02.json';
const S = sim.scenarios;
const p = (s) => Math.round(s.mc_fraction_reaching * 100);
const br = (v) => String(v).replace('.', ',');
export default {
  slug: '02-sono-e-memoria', number: 2, date: '2026-11-26', category: 'Neurociência', readMin: 8, simId: 'ed02',
  title: 'Dormir mal pode ser deixar o lixo do cérebro por limpar?',
  subtitle: 'Um estudo com 72 idosos liga qualidade do sono, “faxina” cerebral e memória.',
  summary: 'Em 72 idosos, pior sono se associou a menor função estimada de um sistema de limpeza do cérebro e a diferenças em redes ligadas à memória. Testamos num modelo o que acontece quando a limpeza noturna encurta.',
  cover: '/images/edicao-02-capa.jpg', coverAlt: 'Perfil em sono profundo com fluxo de fluido varrendo partículas',
  paper: { title: 'Effects of sleep on the glymphatic functioning and multimodal human brain network affecting memory in older adults', authors: 'Ma J, Chen M, Liu GH, et al.', journal: 'Molecular Psychiatry', year: 2025, license: 'CC BY-NC-ND', links: [['DOI 10.1038/s41380-024-02778-0', 'https://doi.org/10.1038/s41380-024-02778-0'], ['Europe PMC (PMID 39397082)', 'https://europepmc.org/article/MED/39397082'], ['PMC12014484', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12014484/']] },
  oneMinute: 'O cérebro parece ter um sistema próprio de limpeza, o sistema glinfático, que trabalharia melhor durante o sono. Num estudo com 72 idosos, uma medida indireta desse sistema acompanhou a qualidade do sono, a comunicação entre regiões do cérebro e o desempenho de memória. Em seguida, testamos num modelo simples o que muda quando a noite encurta.',
  glossary: [
    ['Sistema glinfático', 'Rede de canais ao redor dos vasos sanguíneos do cérebro que ajudaria a levar resíduos embora.'],
    ['DTI-ALPS', 'Índice calculado em ressonância magnética usado como estimativa indireta da limpeza glinfática.'],
    ['Polissonografia', 'Exame que monitora o sono durante a noite (ondas cerebrais, respiração e movimentos).'],
    ['Questionário PSQI', 'Índice de Qualidade do Sono de Pittsburgh: quanto maior a nota, pior é o sono da pessoa.'],
    ['Índice de apneia-hipopneia', 'Número de pausas ou quedas na respiração por hora de sono (quanto maior, mais fragmentado o sono).'],
    ['Acoplamento entre redes', 'Sintonia entre os “cabos” físicos do cérebro (rede estrutural) e as áreas que ativam juntas (rede funcional).'],
    ['Rich-club', 'Grupo de regiões muito conectadas entre si, que funcionam como centrais de tráfego do cérebro.'],
    ['Mediação (estatística)', 'Quando um fator funciona como “ponte” ajudando a explicar a relação entre outras duas variáveis.'],
    ['Estudo observacional', 'Pesquisa em que os cientistas medem o que já acontece naturalmente, sem aplicar um tratamento.'],
  ],
  discovery: [
    'Todo órgão gera resíduos ao trabalhar. O cérebro, que consome muita energia, também. Uma hipótese bastante estudada é a de que ele conta com um sistema próprio de lavagem, o <b>sistema glinfático</b>, que ficaria mais ativo enquanto dormimos.',
    'A equipe de Ma e colaboradores (2025) analisou exames de ressonância magnética e polissonografia de <b>72 idosos</b>. Usando o índice DTI-ALPS como estimativa indireta da função glinfática, eles viram que ele se correlacionou de forma negativa com escalas em que notas mais altas indicam sono pior — como o questionário PSQI e o índice de apneia-hipopneia. Em outras palavras: <b>quanto pior o sono, menor o índice de limpeza estimado</b>.',
    'Os pesquisadores também encontraram ligação entre o DTI-ALPS e a força das conexões físicas e funcionais de áreas importantes para a memória — como o giro temporal médio (dobra na lateral do cérebro ligada à linguagem e memória) e o giro para-hipocampal (região vizinha ao hipocampo que ajuda a gravar lembranças) — além do acoplamento (sintonia) das conexões centrais do chamado rich-club.',
  ],
  mechanismIntro: null,
  mechanism: [
    'O ponto central do artigo é uma cadeia em quatro elos: qualidade do sono → função glinfática → sintonia das redes cerebrais → memória. Nas análises estatísticas, o DTI-ALPS serviu de ponte entre a qualidade do sono e o acoplamento do rich-club. E esse acoplamento, por sua vez, serviu de ponte entre o DTI-ALPS e o desempenho de memória <b>nos bons dormidores, mas não nos maus dormidores</b>.',
    'Os autores interpretam esse contraste como sinal de que a relação entre limpeza cerebral e redes neurais fica desorganizada em quem dorme mal, o que ajudaria a explicar o declínio de memória com a idade.',
  ],
  factBox: 'Este é um estudo <b>observacional e transversal</b> (um retrato tirado em um único momento). Ele mostra associações, mas não prova que dormir mal causa perda de memória. Além disso, o DTI-ALPS é uma medida indireta da função glinfática e seus limites ainda são debatidos na neurociência.',
  labIntro: 'Para visualizar por que encurtar a noite poderia pesar ao longo dos dias, montamos um modelo mínimo: resíduos são produzidos continuamente e removidos mais rápido durante o sono do que na vigília (o tempo acordado). Depois, comparamos quatro rotinas ao longo de 14 dias.',
  labResult: `Em 500 simulações com variação individual, quem dorme 6 h por noite cruzou o nível de alerta em mediana no dia <b>${br(S.s6.mc_median)}</b>, enquanto com 8 h a mediana passou dos 14 dias (não cruzou no período). Dormir 5 h na semana e compensar com 10 h no fim de semana cruzou em mediana no dia <b>${br(S.sw.mc_median)}</b> — as noites longas dão alívio só por pouco tempo — e 6 h com cochilo de 30 min cruzou no dia <b>${br(S.nap.mc_median)}</b>. Ao longo dos 14 dias, ${p(S.s8)}% das simulações de 8 h, ${p(S.s6)}% das de 6 h, ${p(S.sw)}% das de 5+10 h e ${p(S.nap)}% das de 6 h com cochilo atingiram o alerta, refletindo a variação individual embutida no modelo.`,
  conclusionFact: 'em idosos, pior qualidade de sono se associou a menor função glinfática estimada e a diferenças nas redes cerebrais ligadas à memória.',
  conclusionExplore: 'num modelo simples, encurtar a fase de limpeza acelera o acúmulo de resíduos, e compensar apenas no fim de semana ajuda de forma parcial. É uma ilustração conceitual, não uma medida de risco real.',
  open: ['O índice DTI-ALPS mede de fato a limpeza glinfática no cérebro humano ou captura também outros fenômenos?', 'Tratar problemas de sono em idosos melhora o índice glinfático e a memória ao longo do tempo?', 'Cochilos curtos têm efeito real na limpeza cerebral ou só reduzem a sonolência?', 'Essas mesmas conexões aparecem em adultos mais jovens?'],
  sources: [['Ma J et al. Molecular Psychiatry 2025 (CC BY-NC-ND)', 'https://doi.org/10.1038/s41380-024-02778-0'], ['Europe PMC (PMID 39397082 / PMC12014484)', 'https://europepmc.org/article/MED/39397082']],
  basis: 'resumo e metadados do artigo (Europe PMC)',
};
