"""Converte ed01-simulation.json para o esquema unificado sim-ed01.json (os números não mudam)."""
import json, pathlib

root = pathlib.Path(__file__).resolve().parent.parent / "src" / "data"
old = json.loads((root / "ed01-simulation.json").read_text(encoding="utf-8"))
colors = {"baseline": "#8a8579", "less_damage": "#7C9A82", "senolytic": "#B8522E", "immune": "#1E7F9C"}
short = {"baseline": "Linha de base", "less_damage": "Menos dano", "senolytic": "Senolíticos", "immune": "Imune +25%"}
new = dict(
    model=old["model"], params=old["params"], n_monte_carlo=old["n_monte_carlo"], seed=old["seed"],
    disclaimer=old["disclaimer"], xLabel="idade (anos)", yLabel="carga de células senescentes (unid. arbitrárias)",
    threshold=old["params"]["threshold"], thresholdLabel="limiar crítico",
    chart1Title="Gráfico 1 · Carga de células senescentes ao longo da vida",
    chart2Title="Gráfico 2 · Idade em que o limiar é cruzado (500 simulações)", metricColumnLabel="Idade de cruzamento",
    xUnit="anos", xMax=100, scenarios={})
for k, s in old["scenarios"].items():
    new["scenarios"][k] = dict(
        label=s["label"], shortLabel=short[k], color=colors[k], series=s["series"], mc_median=s["mc_median"],
        mc_p10=s["mc_p10"], mc_p90=s["mc_p90"], mc_fraction_reaching=s["mc_fraction_reaching_before_100"])
(root / "sim-ed01.json").write_text(json.dumps(new, ensure_ascii=False, indent=1), encoding="utf-8")
print("ok")
