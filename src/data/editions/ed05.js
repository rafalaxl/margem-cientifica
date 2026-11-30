import sim from '../sim-ed05.json';
const S = sim.scenarios;
const br = (v) => String(v).replace('.', ',');
const pct = (f) => (f > 0 && f * 100 < 1 ? `${(f * 100).toFixed(1).replace('.', ',')}%` : `${Math.round(f * 100)}%`);
export default {
  slug: '05-baterias-de-estado-solido', number: 5, date: '2026-11-29', category: 'Materiais', readMin: 8, simId: 'ed05',
  title: 'Como o lítio forma “buracos” dentro das baterias do futuro',
  subtitle: 'Um estudo de computador testou 50 elementos para turbinar o ânodo de baterias de estado sólido.',
  summary: 'Uma triagem computacional de 50 elementos identificou prata, germânio e cádmio como candidatos para evitar vazios no ânodo de lítio. Simulamos o que acontece quando o ânodo opera acima ou abaixo da corrente crítica.',
  cover: '/images/edicao-05-capa.jpg', coverAlt: 'Camadas cristalinas com íons luminosos entre eletrodos',
  paper: { title: 'Vacancy-enhanced Li solid-solution anodes for solid-state batteries: computational screening enabling high critical current density', authors: 'Burov AS, Ashikhmina NA, Zhanabayev N, et al. (8 autores)', journal: 'arXiv (pré-publicação, cond-mat.mtrl-sci)', year: 2026, license: 'verificar a licença no arXiv', links: [['arXiv:2610.32938', 'https://arxiv.org/abs/2610.32938'], ['PDF', 'https://arxiv.org/pdf/2610.32938v1']] },
  oneMinute: 'Baterias de estado sólido prometem mais segurança e energia, mas sofrem com um problema físico: ao descarregar rápido, o lítio do polo negativo deixa “buracos” na fronteira entre as camadas e o contato elétrico falha. Pesquisadores usaram cálculos quânticos em computador para testar 50 elementos que poderiam evitar isso. Só prata, germânio e cádmio parecem capazes de atingir a meta de 1 mA/cm². É uma pré-publicação: ainda não passou pela avaliação independente de outros cientistas.',
  glossary: [
    ['Bateria de estado sólido', 'Bateria em que o líquido interno por onde passam as cargas elétricas é trocado por um material sólido.'],
    ['Ânodo e íons', 'Ânodo é o polo de onde saem os íons (átomos com carga elétrica) de lítio durante a descarga da bateria.'],
    ['Interface', 'A superfície de contato — a fronteira — entre duas camadas sólidas diferentes dentro da bateria.'],
    ['Vacância', 'Um “espaço vazio” onde falta um átomo na grade do metal; esses espaços ajudam outros átomos a se mover.'],
    ['Densidade de corrente crítica (CCD)', 'Corrente elétrica máxima por área (em mA/cm²) antes que vazios comecem a quebrar o contato.'],
    ['Solução sólida', 'Mistura uniforme de dois elementos dentro do mesmo cristal metálico, como uma liga.'],
    ['DFT', 'Cálculo quântico em computador usado para estimar a energia e o comportamento de materiais antes de fabricá-los.'],
    ['Dinâmica molecular', 'Simulação que acompanha o movimento real dos átomos vibrando e trocando de lugar ao longo do tempo.'],
    ['Aprisionamento de vacâncias', 'Quando os “espaços vazios” ficam presos perto de um átomo estranho e deixam de ajudar no fluxo do lítio.'],
    ['Pré-publicação (preprint)', 'Artigo divulgado antes da revisão por pares (avaliação crítica de outros cientistas); exige cautela extra.'],
  ],
  discovery: [
    'Numa bateria comum de celular ou carro elétrico, os íons de lítio (átomos com carga elétrica) viajam por um líquido. Nas baterias de <b>estado sólido</b>, esse meio vira um material rígido, o que promete mais segurança contra incêndios e mais energia guardada. Mas surge um obstáculo mecânico: durante a descarga rápida, átomos saem da superfície do ânodo de lítio e, se o interior do metal não repor esses átomos depressa, abrem-se <b>vazios microscópicos na interface</b> (a fronteira entre as camadas) e a bateria perde contato elétrico.',
    'Burov e colaboradores (arXiv, outubro de 2026) investigaram uma saída: misturar ao lítio uma pequena fração de outro elemento químico para aumentar a quantidade de <b>vacâncias</b> — os “lugares vagos” na estrutura do metal que permitem aos átomos vizinhos deslizar mais rápido. Eles testaram <b>50 elementos</b> no computador usando cálculos quânticos (DFT).',
  ],
  mechanismIntro: null,
  mechanism: [
    'Usando uma adaptação do modelo de Lomer (uma equação clássica da física dos metais para ligas diluídas — misturas com pequena proporção do segundo elemento), apenas <b>prata (Ag), germânio (Ge) e cádmio (Cd)</b> atingiram a meta de 1 mA/cm² (miliampère por centímetro quadrado, medida da intensidade da corrente) dentro dos seus limites de solubilidade (o máximo que se dissolve de forma uniforme no lítio). Para a prata, na proporção de cerca de 9 átomos a cada 100 (~9% atômico), a estimativa termodinâmica (cálculo ideal baseado só no equilíbrio de energia) chegou a cerca de <b>4 mA/cm²</b>.',
    'Os próprios autores apontam um freio importante: cálculos de barreiras de migração (o “degrau” de energia para um átomo saltar de lugar) sugerem que parte desse ganho pode ser anulada pelo aprisionamento de vacâncias, o que ainda precisará ser testado com simulações de dinâmica molecular. Eles também notam que as tradicionais regras de Hume-Rothery (regras clássicas da metalurgia para prever ligas) não bastam sozinhas como filtro, enquanto modelos de aprendizado de máquina treinados nos dados de DFT conseguem descartar cedo a maioria dos elementos inadequados.',
  ],
  factBox: 'Trata-se de uma <b>previsão computacional em pré-publicação</b> (ainda sem revisão por pares): nenhuma bateria física foi construída neste trabalho, e os próprios autores alertam que o aprisionamento de vacâncias pode reduzir o ganho calculado.',
  labIntro: 'No nosso modelo exploratório, vazios crescem na interface sempre que a corrente aplicada (2,0 mA/cm²) supera a corrente crítica (CCD) do material. Usamos 0,5 mA/cm² como referência hipotética para o lítio puro e 4,0 mA/cm² para o cenário ideal com prata (valor estimado no estudo). Para ilustrar o risco de aprisionamento de vacâncias, simulamos perdas hipotéticas de 25% e 50% no ganho da prata, com variação aleatória entre amostras. No Gráfico 1, cada curva mostra a média das 500 simulações.',
  labResult: `O lítio puro falhou em mediana após <b>${br(S.li.mc_median)}</b> horas (faixa P10–P90: ${br(S.li.mc_p10)}–${br(S.li.mc_p90)} h). A liga com prata no caso ideal e com 25% de perda quase não falharam em 100 horas (${pct(S.ag.mc_fraction_reaching)} e ${pct(S.ag25.mc_fraction_reaching)} das simulações). Já quando metade do ganho se perde (Ag −50%), ${pct(S.ag50.mc_fraction_reaching)} das simulações falharam em até 100 horas — e os 10% piores casos já falharam em até <b>${br(S.ag50.mc_p10)}</b> h (percentil P10), porque a corrente crítica encosta na corrente exigida. O recado do modelo: perder metade do ganho previsto já recoloca o ânodo na zona de risco.`,
  conclusionFact: 'a triagem computacional aponta prata, germânio e cádmio como os principais candidatos para elevar a corrente crítica de ânodos de lítio em baterias de estado sólido, com ressalvas explícitas dos próprios autores sobre o movimento das vacâncias.',
  conclusionExplore: 'no nosso modelo simplificado, perdas parciais de desempenho (como o aprisionamento de vacâncias) podem ser decisivas para manter ou romper o contato elétrico — uma ilustração didática, não um ensaio de bancada.',
  open: ['Simulações de dinâmica molecular vão confirmar o ganho da liga com prata ou mostrar forte aprisionamento de vacâncias?', 'Essas ligas suportam centenas de ciclos de carga e descarga em células reais de laboratório?', 'Custo (caso da prata) e toxicidade (caso do cádmio) permitem escalar esses candidatos para veículos elétricos?', 'O que mudará quando o estudo passar pela revisão por pares e por testes experimentais?'],
  sources: [['Burov AS et al. arXiv:2610.32938 (pré-publicação)', 'https://arxiv.org/abs/2610.32938'], ['PDF no arXiv', 'https://arxiv.org/pdf/2610.32938v1']],
  basis: 'resumo e metadados do artigo (arXiv)',
};
