import sim from '../sim-ed07.json';
const S = sim.scenarios;
const br = (v) => String(v).replace('.', ',');
const pct = (f) => (f > 0 && f * 100 < 1 ? `${(f * 100).toFixed(1).replace('.', ',')}%` : `${Math.round(f * 100)}%`);
export default {
  slug: '07-microplasticos-no-sangue', number: 7, date: '2026-12-01', category: 'Medicina', readMin: 9, simId: 'ed07',
  title: 'Há plástico circulando no nosso sangue — e por que ainda é tão difícil medir o risco?',
  subtitle: 'Com agulhas de aço e seringas de vidro para evitar contaminação, um estudo alemão achou microplásticos em 94% dos voluntários.',
  summary: 'Usando um protocolo sem plástico, pesquisadores de Heidelberg detectaram microplásticos no sangue de 33 de 35 pessoas (com AVC e saudáveis). Simulamos quantos voluntários um estudo maior precisaria para provar se há diferença real entre os grupos.',
  cover: '/images/edicao-07-capa.jpg', coverAlt: 'Corte estilizado de um vaso sanguíneo com glóbulos vermelhos e pequenos fragmentos translúcidos de microplástico vistos sob uma lente de medição',
  paper: {
    title: 'Circulating Microplastics in Acute Ischemic Stroke: Feasibility, Variability, and Exploratory Comparisons with Healthy Individuals',
    authors: 'Hohenstatt S, Maliandi G, Vollherbst DF, et al. (10 autores)',
    journal: 'Clinical Neuroradiology',
    year: 2026,
    license: 'CC BY 4.0',
    links: [
      ['DOI 10.1007/s00062-026-01673-1', 'https://doi.org/10.1007/s00062-026-01673-1'],
      ['PubMed (PMID 42236542)', 'https://pubmed.ncbi.nlm.nih.gov/42236542/'],
      ['PMC13796678', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13796678/'],
    ],
  },
  oneMinute: 'Pesquisadores do Hospital Universitário de Heidelberg coletaram sangue de 35 pessoas — 20 com AVC isquêmico agudo e 15 voluntários saudáveis — usando apenas agulhas de aço e recipientes de vidro para não contaminar as amostras. Encontraram microplásticos em 94% dos participantes (mediana de 11 partículas por mililitro), sobretudo polietileno. Pacientes com AVC tiveram mediana maior (13,5 vs. 7,0), mas a diferença não foi estatisticamente significativa dentro do estudo. No laboratório, simulamos quantos voluntários seriam necessários para responder à dúvida com segurança.',
  glossary: [
    ['Microplásticos (MPs)', 'Fragmentos sintéticos de plástico com tamanho entre 1 micrômetro (um milésimo de milímetro) e 5 milímetros.'],
    ['Nanoplásticos', 'Partículas de plástico ainda menores (abaixo de 1 micrômetro), invisíveis aos equipamentos usados neste estudo.'],
    ['Polímeros (PE, PP e PET)', 'Tipos comuns de plástico: polietileno (sacolas e embalagens), polipropileno (tampas e potes) e politereftalato de etileno (garrafas).'],
    ['AVC isquêmico agudo', 'Derrame causado pelo entupimento repentino de um vaso sanguíneo que leva sangue ao cérebro.'],
    ['Espectroscopia micro-FTIR', 'Técnica que projeta luz infravermelha sobre partículas microscópicas para identificar cada tipo de plástico pela sua “assinatura” química.'],
    ['Protocolo livre de plástico', 'Coleta feita exclusivamente com agulhas de aço inoxidável e seringas e tubos de vidro de laboratório (borossilicato, resistente e sem plástico), além de amostras “em branco” para checar contaminação do ar.'],
    ['Estudo piloto prospectivo', 'Pesquisa inicial em grupo pequeno, acompanhando participantes recrutados a partir daquele momento, feita para testar se o método funciona e estimar números para estudos maiores.'],
    ['Mediana e intervalo interquartil (IIQ)', 'A mediana é o valor do meio quando ordenamos todos os participantes; o IIQ mostra onde fica a metade central do grupo, evitando distorções por valores extremos.'],
    ['Desvio-padrão', 'Medida (indicada pelo sinal ±) de quanto os valores individuais se espalham em torno da média; quanto maior, mais diferentes as pessoas são entre si.'],
    ['Valor de p (significância estatística)', 'Medida usada para avaliar se uma diferença observada entre grupos poderia surgir apenas por acaso; por convenção, valores abaixo de 0,05 são tratados como sinal estatístico.'],
    ['Poder estatístico', 'Chance de um estudo detectar uma diferença que realmente existe, em vez de perdê-la por ter poucos participantes ou muita variação entre pessoas.'],
  ],
  discovery: [
    'Microplásticos já foram encontrados em oceanos, alimentos, ar e até em placas de gordura retiradas de artérias humanas em cirurgias. O problema é que amostras cirúrgicas ou de autópsia não servem para acompanhar pessoas vivas no dia a dia — e coletar sangue em hospitais normalmente envolve seringas, tubos e cateteres feitos de plástico, o que levanta sempre a suspeita de contaminação.',
    'Para testar se é possível medir microplásticos diretamente no sangue em ambiente clínico real, Hohenstatt e colaboradores (2026) realizaram um <b>estudo piloto prospectivo</b> no Hospital Universitário de Heidelberg, na Alemanha, entre março e abril de 2025. Foram incluídos <b>35 participantes</b>: 20 pacientes com <b>AVC isquêmico agudo</b> (com coleta feita antes de qualquer cateter ou procedimento por dentro dos vasos sanguíneos, chamado endovascular) e 15 voluntários saudáveis. Toda a coleta usou agulhas estéreis de aço inoxidável, seringas e tubos de vidro, além de controles de laboratório (“brancos”) para vigiar contaminações.',
    'As amostras de sangue foram analisadas por <b>espectroscopia micro-FTIR</b> (que identifica o tipo químico e o tamanho de cada partícula a partir de 5 micrômetros). Resultado: foram detectados microplásticos em <b>94% dos participantes (33 de 35)</b>, com mediana geral de <b>11,0 partículas por mililitro de sangue</b> (intervalo interquartil de 4 a 22; média e desvio-padrão de 12,6 ± 9,7; variando de 0 a 35 partículas/mL).',
  ],
  mechanismIntro: null,
  mechanism: [
    'Entre os plásticos identificados, o grande dominante foi o <b>polietileno (PE)</b> — comum em filmes e embalagens —, com mediana de <b>9 partículas/mL</b> (faixa de 0 a 32), seguido pelo <b>polipropileno (PP)</b> (mediana de 1; faixa de 0 a 7) e pelo <b>PET</b> (mediana de 0; faixa de 0 a 6). Outros polímeros, como PVC (tubos e revestimentos), poliamida (náilon) e poliestireno (isopor e copos descartáveis), apareceram apenas de forma esporádica. Quanto ao tamanho, predominaram partículas de <b>50 a 100 micrômetros</b> (mediana de 6 partículas/mL) e de <b>20 a 50 micrômetros</b> (mediana de 4), enquanto fragmentos maiores (100 a 500 micrômetros) foram raros e nenhuma partícula foi detectada entre 5 e 20 micrômetros.',
    'Na comparação principal dentro do próprio estudo, pacientes com AVC apresentaram mediana numericamente mais alta (<b>13,5 partículas/mL</b>; média 13,95 ± 8,73) do que os voluntários saudáveis (<b>7,0 partículas/mL</b>; média 10,80 ± 10,98), mas a variação de pessoa para pessoa foi enorme — inclusive com valores altos em pessoas saudáveis (até 35 partículas/mL). Por isso, <b>a diferença não foi estatisticamente significativa</b> (<i>p</i> = 0,21 no teste de Mann-Whitney, usado para comparar grupos com distribuição irregular). Também não houve associação consistente com idade, sexo ou fatores de risco vasculares (como pressão alta, diabetes ou colesterol elevado).',
    'Quando os autores fizeram uma comparação <b>exploratória</b> juntando seu grupo saudável com dois estudos externos já publicados (formando uma referência combinada de 71 pessoas saudáveis, com média de 5,11 ± 7,31 partículas/mL), o grupo com AVC pareceu significativamente mais alto (<i>p</i> = 0,0016). Porém, os próprios pesquisadores fazem dois alertas exemplares de rigor científico: primeiro, comparar dados entre laboratórios com métodos diferentes serve apenas para gerar hipóteses, não para provar efeito; segundo, a maioria das partículas medidas tinha 20 a 100 micrômetros — um tamanho grande demais para atravessar facilmente barreiras biológicas (como a parede do intestino ou dos pulmões) segundo a biologia experimental atual, o que impede descartar por completo alguma contaminação residual ou presença transitória.',
  ],
  factBox: 'Este é um <b>estudo piloto pequeno (35 pessoas)</b> feito em um único hospital, desenhado para provar que o protocolo sem plástico funciona na rotina clínica. Ele <b>não prova</b> que microplásticos causam AVC nem que pacientes com AVC tenham mais plástico no sangue. Além disso, o método enxerga apenas partículas a partir de 5 micrômetros (deixando de fora microplásticos menores e nanoplásticos) e o grupo com AVC era mais velho que o grupo saudável (controle), com média de 73,2 vs. 50,3 anos.',
  labIntro: 'Os próprios autores apontam que seus dados piloto agora permitem calcular o tamanho de amostra dos próximos estudos. Levamos essa pergunta ao laboratório: considerando a enorme variação individual medida no sangue (desvio-padrão de <b>9,7 partículas/mL</b>), quantos voluntários por grupo um futuro estudo clínico precisaria recrutar para atingir <b>80% de poder estatístico</b> (chance de detectar uma diferença real com <i>p</i> &lt; 0,05)? Comparamos quatro tamanhos possíveis de diferença — incluindo a diferença exata vista no piloto (3,15 partículas/mL, ou 13,95 menos 10,80) e a da comparação externa (~8,84 partículas/mL) — com ±18% de variação (dispersão) das medições entre hospitais nas 500 simulações.',
  labResult: `Se a diferença real entre os grupos fosse grande como na comparação externa (~8,8 partículas/mL), bastariam em mediana <b>${br(S.large.mc_median)}</b> voluntários por grupo (faixa P10–P90: ${br(S.large.mc_p10)}–${br(S.large.mc_p90)}). Para uma diferença moderada (5,0 partículas/mL), seriam necessários <b>${br(S.moderate.mc_median)}</b> voluntários por grupo (${br(S.moderate.mc_p10)}–${br(S.moderate.mc_p90)}). Mas, para confirmar uma diferença do tamanho observado dentro do piloto (<b>3,15 partículas/mL</b>), o modelo aponta uma mediana de <b>${br(S.pilot.mc_median)}</b> voluntários por grupo (faixa P10–P90: ${br(S.pilot.mc_p10)}–${br(S.pilot.mc_p90)}; ${pct(S.pilot.mc_fraction_reaching)} das simulações alcançam 80% de poder em até 300 pessoas por grupo) — com apenas 20 voluntários por grupo (cenário próximo ao piloto, que teve 20 e 15), a chance de detectar esse efeito é de apenas <b>17,7%</b>, o que ajuda a explicar por que um estudo pequeno pode facilmente resultar em diferença não significativa (<i>p</i> = 0,21), mesmo que exista algum efeito real. Já um efeito sutil (2,0 partículas/mL) exigiria <b>mais de 300</b> voluntários por grupo (apenas ${pct(S.small.mc_fraction_reaching)} das simulações chegam lá dentro desse limite).`,
  conclusionFact: 'é viável medir microplásticos no sangue humano na rotina clínica usando coleta sem plástico, e partículas (sobretudo polietileno, de 20 a 100 micrômetros) apareceram em 94% dos 35 voluntários — mas sem diferença estatisticamente comprovada entre pacientes com AVC e controles saudáveis dentro do estudo.',
  conclusionExplore: 'diante da altíssima variação individual (de 0 a 35 partículas/mL), estudos pequenos quase sempre ficam “cegos” para diferenças moderadas ou sutis: confirmar uma diferença de ~3 partículas/mL exigiria cerca de 146 voluntários por grupo (~290 pessoas no total), segundo nosso modelo ilustrativo.',
  open: [
    'Como partículas relativamente grandes (20 a 100 micrômetros) chegariam à corrente sanguínea — e que fração delas pode ainda vir de contaminações acidentais do ambiente ou do laboratório (os chamados artefatos de medição)?',
    'O que mostrariam métodos capazes de enxergar nanoplásticos (menores que 1 micrômetro), que cruzam barreiras celulares com muito mais facilidade?',
    'A quantidade de microplásticos no sangue de uma mesma pessoa é estável ao longo das semanas ou oscila depois das refeições e da hidratação?',
    'Um estudo feito em vários hospitais seguindo exatamente o mesmo protocolo (multicêntrico e harmonizado), com cerca de 300 participantes, confirmará ou descartará a hipótese de níveis maiores no AVC agudo?',
  ],
  sources: [
    ['Hohenstatt S et al. Clinical Neuroradiology 2026 (CC BY 4.0)', 'https://doi.org/10.1007/s00062-026-01673-1'],
    ['PubMed (PMID 42236542)', 'https://pubmed.ncbi.nlm.nih.gov/42236542/'],
    ['Texto completo aberto (PMC13796678)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13796678/'],
  ],
  basis: 'texto completo do artigo (PubMed/PMC Open Access) e licença verificada via Crossref',
};
