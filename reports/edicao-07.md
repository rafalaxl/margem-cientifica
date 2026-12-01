## Relatório de Criação — Edição #07

**Slug:** `07-microplasticos-no-sangue` · **Categoria:** Medicina · **Data editorial:** `2026-12-01`

---

### 1. Estudo escolhido e licença
- **Título original:** *Circulating Microplastics in Acute Ischemic Stroke: Feasibility, Variability, and Exploratory Comparisons with Healthy Individuals*
- **Autores / Periódico / Ano:** Hohenstatt S, Maliandi G, Vollherbst DF, et al. (10 autores) · *Clinical Neuroradiology* · 2026 (online em junho de 2026; fascículo de dezembro de 2026)
- **Links oficiais:**
  - DOI: https://doi.org/10.1007/s00062-026-01673-1
  - PubMed: https://pubmed.ncbi.nlm.nih.gov/42236542/
  - PMC (texto completo aberto): https://pmc.ncbi.nlm.nih.gov/articles/PMC13796678/
- **Licença exata:** **`CC BY 4.0`** (verificada diretamente via API oficial da Crossref em `https://creativecommons.org/licenses/by/4.0`; Open Access financiado via Projekt DEAL / Springer Nature). Uso livre com crédito; ainda assim, todo o texto, a capa e os gráficos são 100% autorais.
- **Por que este tema importa hoje:** Microplásticos no corpo humano geram manchetes frequentes e alarmistas, mas quase sempre vêm de amostras cirúrgicas ou autópsias. Este estudo piloto alemão testou um protocolo clínico rigorosamente livre de plástico (agulhas de aço e seringas/tubos de vidro) no sangue de 35 pessoas vivas e deu um exemplo raro de transparência científica ao admitir tanto a falta de poder estatístico quanto a dúvida biológica sobre partículas de 20–100 µm.

---

### 2. Laboratório & Simulação
- **Script reprodutível:** `scripts/simulate_ed07.py` (semente fixa `2025`, `N = 500` simulações Monte Carlo, biblioteca padrão Python)
- **Pergunta respondida:** Usando a dispersão real do estudo (`σ₀ = 9,7 MPs/mL`) e ±18% de variação entre centros, quantos voluntários por grupo seriam necessários para atingir **80% de poder estatístico** (`α = 0,05`, teste bilateral)?
- **Resultados verificados (`src/data/sim-ed07.json`):**
  - Diferença grande (`~8,8 MPs/mL`, comparação externa): mediana **19** voluntários/grupo (P10–P90: 12–29; 100% atingem em até 300)
  - Diferença moderada (`5,0 MPs/mL`): mediana **58** voluntários/grupo (P10–P90: 38–90,1; 100% atingem em até 300)
  - Diferença do piloto (`3,15 MPs/mL`, AVC vs. controles do estudo): mediana **145,5** voluntários/grupo (P10–P90: 94–227; 98% atingem em até 300; poder em `N = 20` é de apenas **17,7%**)
  - Diferença sutil (`2,0 MPs/mL`): mediana **>300** voluntários/grupo (P10: 232,9; 30% atingem em até 300)

---

### 3. Auditoria do Subagente Revisor
- **Status final:** **PASS** (após aplicar todos os 5 ajustes apontados na auditoria)
- **Ajustes feitos antes deste PR:**
  1. **Matemática (`simulate_ed07.py` / `sim-ed07.json`):** corrigida a fórmula exibida no campo `model` para incluir as duas caudas do teste bilateral (`100·[Φ(Δ/SE − 1,96) + Φ(−Δ/SE − 1,96)]`) e removidos os `~` desnecessários dos cenários exatos (`5,0`, `3,15`, `2,0`).
  2. **Rigor estatístico (`ed07.js`):** ajustada a leitura de `17,7%` em `labResult` para deixar claro que o baixo poder ajuda a explicar por que estudos pequenos frequentemente dão *p* não significativo mesmo se existir efeito real (sem afirmar causalidade sobre *p* = 0,21) e citando que o piloto teve 20 vs. 15.
  3. **Rigor factual (`ed07.js`):** refinado `factBox` para esclarecer que o limiar de 5 µm deixa de fora tanto microplásticos menores quanto nanoplásticos.
  4. **Clareza para leigos (`ed07.js`):** adicionado verbete `Desvio-padrão` ao Dicionário (11 termos no total), simplificada a menção a vidro borossilicato e traduzidos no corpo do texto `endovascular`, `Mann-Whitney`, `PVC/poliamida/poliestireno`, `fatores de risco vasculares`, `barreiras biológicas`, `artefatos de medição` e `multicêntrico harmonizado`.
  5. **Gráficos (`GenericSimulationCharts.astro`):** ajustado `niceTicks` no eixo Y (`includeHi = false`) para eliminar o rótulo artificial `112` em gráficos percentuais de 0–100%.

---

### 4. Checklist da Revisão Humana (antes de clicar em Merge)
- [ ] Abri o link de **Preview da Vercel** gerado neste PR e li a edição completa
- [ ] As palavras difíceis estão bem explicadas no texto e no Dicionário (11 termos)
- [ ] Os gráficos (eixo Y de 0 a 100%) e a capa carregaram bem no modo claro e escuro
- [ ] Licença (`CC BY 4.0`) e links oficiais (DOI, PubMed e PMC) conferidos
