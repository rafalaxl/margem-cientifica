# Manual Operacional — Redação Diária do Margem Científica

Este manual define o processo padrão para gerar, revisar e publicar **1 edição por dia** com **revisão humana obrigatória** antes de qualquer publicação ir ao ar.

---

## Regras Editoriais Inegociáveis

1. **Estudo real e aberto:** usar exclusivamente bases científicas reais (Europe PMC, arXiv, UniProt). Nunca inventar DOI, PMID, PMCID, arXiv ID, autores ou números.
2. **Prioridade de licença (`CC BY`):** priorizar estudos com licença `CC BY` (uso livre com crédito). Para `CC BY-NC`, `CC BY-NC-ND` ou licenças do arXiv, registrar o alerta no Relatório de Criação e manter rigor absoluto em texto e visuais 100% autorais (nunca traduzir literalmente nem copiar figuras do PDF).
3. **Linguagem acessível + Dicionário:** toda edição precisa de pelo menos **6 termos no Dicionário desta edição** e explicações imediatas em português claro na primeira vez que qualquer termo técnico aparecer.
4. **Fato vs. Exploração:** toda simulação Python deve ser reprodutível (`scripts/simulate_edXX.py`, semente fixa, apenas biblioteca padrão), salvar seus números em `src/data/sim-edXX.json` e deixar explícito que usa parâmetros ilustrativos (não previsão clínica/industrial).
5. **Nada vai direto para `main`:** toda edição nova nasce em uma branch (`edicao/XX-tema`) e entra no ar apenas quando você clicar em **Merge** no Pull Request no GitHub.

---

## Fluxo Diário (8 Etapas)

1. **Branch limpa:** atualizar `main` e criar `git checkout -b edicao/XX-tema-curto`.
2. **Curadoria científica:** buscar estudo recente/relevante no Europe PMC (`HAS_FT:y`) ou arXiv, priorizando `CC BY` e evitando repetir categorias em dias seguidos.
3. **Ilustração de capa:** gerar capa editorial 16:9 sem texto (`public/images/edicao-XX-capa.jpg`) na identidade *Quanta/Aeon* (fundo creme `#FAF9F6`, petróleo `#1E4D5C`, terracota `#B8522E`, verde sálvia `#7C9A82`).
4. **Laboratório Python:** escrever e rodar `scripts/simulate_edXX.py` (usando `scripts/simlib.py`), gerando `src/data/sim-edXX.json`.
5. **Redação e registro:** criar `src/data/editions/edXX.js` e registrar no topo de `src/data/editions/index.js`.
6. **Auditoria dupla:**
   - Rodar `python scripts/check_edition.py`
   - Rodar um **subagente revisor independente** comparando `edXX.js` contra o arquivo bruto da pesquisa e `sim-edXX.json`, aplicando todas as correções antes do build.
7. **Relatório de Criação:** salvar `reports/edicao-XX.md` com:
   - Estudo escolhido, por que importa e **status exato da licença**
   - Resumo da simulação (parâmetros e resultados verificados)
   - Lista do que o subagente revisor encontrou e corrigiu
   - Checklist para revisão humana rápida (5 minutos)
8. **Build + Pull Request + Preview da Vercel:**
   - Rodar `npm run build` e validar rota local
   - Fazer commit e push da branch
   - Abrir Pull Request no GitHub usando o conteúdo de `reports/edicao-XX.md`
   - A **Vercel gera automaticamente a URL de Preview** dentro do próprio PR.

---

## Sua Rotina Humana Diária (5 minutos, idealmente às 06h30 BRT)

1. Abra o Pull Request do dia no GitHub (pelo PC ou celular).
2. Leia o **Relatório de Criação** (cheque a licença e o que o revisor ajustou).
3. Clique no **link de Preview da Vercel** e leia a edição como leitor.
4. Se estiver bom, clique em **Merge Pull Request** → a edição entra no ar em ~30 segundos em `https://margem-cientifica.vercel.app`.
