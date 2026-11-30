import sim from '../sim-ed03.json';
const S = sim.scenarios;
const br = (v) => String(v).replace('.', ',');
export default {
  slug: '03-dieta-e-microbioma', number: 3, date: '2026-11-27', category: 'Saúde', readMin: 8, simId: 'ed03',
  title: 'O que você come deixa uma assinatura nas bactérias do seu intestino',
  subtitle: 'Um estudo com 21.561 pessoas distingue onívoros, vegetarianos e veganos só pelo microbioma.',
  summary: 'Analisando 21.561 pessoas de cinco coortes, pesquisadores mostraram que o microbioma identifica o padrão de dieta e se relaciona a marcadores cardiometabólicos. Simulamos como a dieta pode influenciar a recuperação do microbioma.',
  cover: '/images/edicao-03-capa.jpg', coverAlt: 'Ecossistema microscópico conectado por sinais em rede',
  paper: { title: 'Gut microbiome signatures of vegan, vegetarian and omnivore diets and associated health outcomes across 21,561 individuals', authors: 'Fackelmann G, Manghi P, Carlino N, et al.', journal: 'Nature Microbiology', year: 2025, license: 'CC BY', links: [['DOI 10.1038/s41564-024-01870-z', 'https://doi.org/10.1038/s41564-024-01870-z'], ['Europe PMC (PMID 39762435)', 'https://europepmc.org/article/MED/39762435'], ['PMC11726441', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11726441/']] },
  oneMinute: 'Trilhões de bactérias vivem no seu intestino. Um estudo com 21.561 pessoas mostrou que o conjunto delas (o microbioma) reflete bem se alguém é onívoro, vegetariano ou vegano. Certos micróbios acompanharam melhores indicadores de saúde do coração e do metabolismo; outros, indicadores piores. Depois, simulamos como a dieta poderia influenciar a recuperação dessas bactérias após uma perturbação.',
  glossary: [
    ['Microbioma', 'O conjunto de micróbios (sobretudo bactérias) que vivem em nós — aqui, no intestino.'],
    ['Metagenômica', 'Técnica que lê o DNA de toda a comunidade de micróbios de uma amostra de uma só vez.'],
    ['Coorte', 'Grupo de pessoas acompanhado ou analisado em conjunto em um estudo científico.'],
    ['Onívoro', 'Quem consome alimentos tanto de origem vegetal quanto animal.'],
    ['AUC', 'Nota de 0,5 (chute ao acaso) até 1,0 (acerto perfeito) que mede quão bem um modelo separa grupos. 0,85 é um bom desempenho.'],
    ['Marcadores cardiometabólicos', 'Indicadores medidos em exames ligados ao coração e ao metabolismo (colesterol, glicose, pressão, peso).'],
    ['Diversidade basal', 'Variedade normal de espécies de bactérias que o intestino tinha antes de sofrer uma perturbação.'],
    ['Alimentos ultraprocessados', 'Produtos industriais com muitos aditivos e pouca fibra natural (salgadinhos, biscoitos recheados, refrigerantes).'],
  ],
  discovery: [
    'Cada pessoa carrega uma comunidade própria de micróbios no intestino — o <b>microbioma</b> — moldada em parte pelo que entra no prato. Mas quão nítida é a marca de cada estilo alimentar? Fackelmann e colaboradores (2025) reuniram dados de <b>21.561 pessoas</b> de <b>5 coortes</b> (grupos populacionais) internacionais para responder.',
    'Os perfis microbianos diferenciaram bem onívoros, vegetarianos e veganos, com nota AUC média de <b>0,85</b>. A carne vermelha foi um dos maiores divisores do microbioma onívoro: espécies de bactérias associadas a ela — como <i>Ruminococcus torques</i>, <i>Bilophila wadsworthia</i> e <i>Alistipes putredinis</i> — apareceram ligadas a piores indicadores de saúde cardiometabólica (quanto mais presentes, piores tendiam a ser os exames).',
  ],
  mechanismIntro: null,
  mechanism: [
    'Do lado oposto, micróbios típicos de veganos acompanharam marcadores cardiometabólicos mais favoráveis — e também apareceram em maior quantidade em onívoros que comiam mais alimentos vegetais. Ou seja, o efeito funciona como um gradiente (uma escala contínua, sem “tudo ou nada”): quanto mais plantas na rotina, mais o intestino se aproxima do perfil vegano.',
    'Os autores também observaram sobreposição direta entre as bactérias do intestino e as dos próprios alimentos: bactérias típicas de lácteos fermentados (como <i>Streptococcus thermophilus</i>, comum em iogurtes e queijos) nos onívoros e vegetarianos, e micróbios típicos de solo nos veganos.',
  ],
  factBox: 'O estudo encontra <b>correlações</b>: certas bactérias e exames de saúde andam juntos, mas isso sozinho não prova que os micróbios causam a melhora ou a piora no coração. Alimentação, exercícios e outros hábitos de vida também caminham lado a lado.',
  labIntro: 'O estudo mapeia dietas já estabelecidas. Nós exploramos uma pergunta complementar e hipotética: depois que um evento (como um ciclo de antibiótico) derruba a variedade de bactérias do intestino, a dieta muda a velocidade de volta ao nível normal (a diversidade basal)? No nosso modelo mínimo, a diversidade se recupera a um ritmo que varia conforme o tipo de alimentação e a resposta individual.',
  labResult: `Em 500 simulações, recuperar 85% da diversidade basal levou em mediana <b>${br(S.fiber.mc_median)}</b> dias com dieta rica em fibras, <b>${br(S.std.mc_median)}</b> dias com a dieta habitual e <b>${S.upf.mc_median >= 61 ? 'mais de 60' : br(S.upf.mc_median)}</b> dias com dieta ultraprocessada e pobre em fibras (${Math.round(S.upf.mc_fraction_reaching * 100)}% chegaram à meta em 60 dias, contra 99–100% nas outras dietas). Trocar para uma dieta rica em fibras a partir do dia 10 baixou a mediana para <b>${br(S.early.mc_median)}</b> dias, sugerindo que ajustar o prato mesmo depois do início já acelera a retomada no modelo.`,
  conclusionFact: 'o padrão alimentar deixa uma assinatura reconhecível no microbioma intestinal, e bactérias ligadas a dietas ricas em vegetais se associam a melhores marcadores cardiometabólicos.',
  conclusionExplore: 'se a oferta de fibras acelerar a recuperação ecológica do intestino após uma perturbação, a alimentação nas semanas seguintes pode fazer diferença prática — uma hipótese do modelo, ainda não medida diretamente neste estudo.',
  open: ['Essas bactérias causam benefícios diretamente ou são apenas um retrato de quem come mais fibras?', 'Assinaturas do microbioma poderão orientar recomendações nutricionais personalizadas no futuro?', 'Quantas semanas de mudança alimentar são necessárias para deslocar de forma estável esse perfil?', 'Os mesmos padrões valem para dietas tradicionais fora dos países avaliados nas cinco coortes?'],
  sources: [['Fackelmann G et al. Nature Microbiology 2025 (CC BY)', 'https://doi.org/10.1038/s41564-024-01870-z'], ['Europe PMC (PMID 39762435 / PMC11726441)', 'https://europepmc.org/article/MED/39762435']],
  basis: 'resumo e metadados do artigo (Europe PMC)',
};
