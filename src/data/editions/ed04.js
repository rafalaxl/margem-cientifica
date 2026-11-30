import sim from '../sim-ed04.json';
const S = sim.scenarios;
const br = (v) => String(v).replace('.', ',');
export default {
  slug: '04-crispr-nanoparticulas', number: 4, date: '2026-11-28', category: 'Genética', readMin: 8, simId: 'ed04',
  title: 'Entregar a tesoura genética no lugar certo: o desafio que a CRISPR ainda enfrenta',
  subtitle: 'Uma enzima mais estável, dentro de nanopartículas de gordura, editou pulmão e fígado de camundongos.',
  summary: 'Cientistas, incluindo a equipe de Jennifer Doudna, modificaram em laboratório uma enzima Cas9 termoestável e a entregaram em nanopartículas lipídicas, alcançando 16–37% de edição no fígado e pulmões de camundongos.',
  cover: '/images/edicao-04-capa.jpg', coverAlt: 'Dupla hélice de DNA com nanopartícula reparando um elo',
  paper: { title: 'Lung and liver editing by lipid nanoparticle delivery of a stable CRISPR-Cas9 ribonucleoprotein', authors: 'Chen K, Han H, Zhao S, et al. (Doudna JA, autora sênior)', journal: 'Nature Biotechnology', year: 2025, license: 'CC BY', links: [['DOI 10.1038/s41587-024-02437-3', 'https://doi.org/10.1038/s41587-024-02437-3'], ['Europe PMC (PMID 39415058)', 'https://europepmc.org/article/MED/39415058'], ['PMC12000389', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12000389/']] },
  oneMinute: 'A CRISPR funciona como uma tesoura molecular para o DNA, mas levá-la inteira até as células certas dentro do corpo é um grande obstáculo. Neste estudo, cientistas aprimoraram em laboratório uma enzima resistente ao calor e a empacotaram em nanopartículas de gordura. Em camundongos, uma única injeção editou de 16% a 37% das células do fígado e do pulmão.',
  glossary: [
    ['CRISPR-Cas9', 'Sistema de edição genética: a proteína Cas9 corta o DNA e uma molécula-guia indica o ponto exato.'],
    ['Ribonucleoproteína (RNP)', 'A enzima Cas9 já montada com sua molécula-guia, pronta para agir (em vez de enviar só a receita para a célula fabricá-la).'],
    ['Nanopartícula lipídica (LNP)', 'Bolinha microscópica de gordura que transporta o conteúdo até as células — família usada nas vacinas de RNA contra a covid-19.'],
    ['Termoestável', 'Que aguenta temperaturas mais altas sem perder a forma; a enzima original vem de uma bactéria de ambientes quentes.'],
    ['Reparo dirigido por homologia (HDR)', 'Reparo em que a célula copia um pequeno trecho de DNA “gabarito” entregue junto, corrigindo a sequência.'],
    ['Camundongo repórter', 'Animal de laboratório em que as células editadas acendem um sinal mensurável, facilitando contar a taxa de sucesso.'],
    ['Gene SFTPC', 'Gene ligado a uma proteína essencial dos pulmões; mutações nele causam doença pulmonar grave.'],
    ['Edição fora do alvo', 'Corte acidental em outro trecho do DNA que não era o objetivo — um dos principais riscos de segurança.'],
  ],
  discovery: [
    'A CRISPR revolucionou a genética ao permitir reescrever o DNA, mas esbarra num gargalo prático: <b>como levar a “tesoura” até as células certas dentro de um organismo vivo?</b> Nanopartículas lipídicas (cápsulas minúsculas de gordura, da mesma família usada nas vacinas de RNA contra a covid-19) são uma alternativa promissora, mas a Cas9 comum costuma perder força ao ser empacotada pronta para uso.',
    'Chen e colaboradores (2025) partiram de uma Cas9 naturalmente resistente ao calor (chamada GeoCas9, vinda da bactéria <i>Geobacillus stearothermophilus</i>) e a modificaram em laboratório para criar variantes batizadas de <b>iGeoCas9</b>. Segundo os autores, essas novas versões editaram células e órgãos <b>mais de 100 vezes</b> melhor do que a enzima original.',
  ],
  mechanismIntro: null,
  mechanism: [
    'Empacotados em nanopartículas lipídicas formuladas para mirar órgãos específicos, os conjuntos prontos de enzima + guia (complexos RNP-LNP) alcançaram <b>16% a 37%</b> de edição no fígado e nos pulmões de camundongos repórter com uma única injeção na veia. No tecido pulmonar, a tecnologia editou o gene <i>SFTPC</i> (associado a doença pulmonar) com <b>19%</b> de eficiência média — avanço relevante frente a entregas feitas com vírus modificados (virais) ou outras cápsulas artificiais (não virais).',
    'Os complexos RNP-LNP também ativaram o reparo dirigido por homologia quando um pequeno molde de DNA (um trecho correto usado como “gabarito”) foi entregue junto — abrindo caminho para corrigir letras do DNA, e não apenas desligar genes.',
  ],
  factBox: 'Todos os resultados são em <b>camundongos</b> e em células de laboratório. Chegar a terapias humanas exige comprovar segurança a longo prazo (incluindo risco de cortes fora do alvo), produção em escala e controle da resposta imunológica (quando as defesas do corpo atacam a enzima bacteriana como invasora).',
  labIntro: 'Uma pergunta prática surge na hora: se cada injeção edita uma fração das células, quantas doses seriam necessárias para atingir uma meta? Montamos um modelo simples em que cada nova injeção tenta editar a parcela de células que ainda escapou das anteriores — matematicamente, 1 − (1 − <i>e</i>)<sup>n</sup>, onde <i>e</i> é a eficiência por injeção (variando entre indivíduos). As taxas de 19% e 26% se inspiram nos intervalos do estudo; a meta de 30% e os demais cenários são hipotéticos.',
  labResult: `Com eficiência média de ~19% por injeção (pulmão), a mediana foi de <b>${br(S.lung.mc_median)}</b> injeções para alcançar 30% das células; com ~26% (fígado), também <b>${br(S.liver.mc_median)}</b> injeções (com metade dos casos já chegando na primeira ou segunda dose); e com meia dose (~10%), <b>${br(S.half.mc_median)}</b> injeções. Já com a enzima nativa (versão original da bactéria, ~0,2% por injeção), seriam necessárias bem mais de 10 injeções: ${Math.round(S.native.mc_fraction_reaching * 100)}% das simulações atingiram a meta nesse limite.`,
  conclusionFact: 'reprojetar uma Cas9 resistente ao calor e entregá-la pronta em nanopartículas lipídicas elevou fortemente a edição genética no fígado e no pulmão de camundongos, inclusive no gene SFTPC.',
  conclusionExplore: 'no modelo, melhorar a eficiência por dose corta drasticamente o número de injeções para atingir uma meta; na prática clínica, porém, resposta imune, toxicidade e cortes fora do alvo podem impor limites rígidos.',
  open: ['Quantas doses seriam seguras em humanos antes de o sistema imune neutralizar a enzima?', 'Qual é a taxa real de edições fora do alvo com essas variantes iGeoCas9 em tecidos humanos?', 'Qual fração mínima de células corrigidas basta para trazer alívio clínico em cada doença pulmonar ou hepática?', 'Fórmulas diferentes de nanopartículas conseguirão levar o mesmo sistema a outros órgãos, como coração ou cérebro?'],
  sources: [['Chen K et al. Nature Biotechnology 2025 (CC BY)', 'https://doi.org/10.1038/s41587-024-02437-3'], ['Europe PMC (PMID 39415058 / PMC12000389)', 'https://europepmc.org/article/MED/39415058']],
  basis: 'resumo e metadados do artigo (Europe PMC)',
};
