"""Edição #05 - Vazios na interface do ânodo de lítio sob corrente de 2 mA/cm².
Vazios crescem a taxa k*(j - CCD) quando j > CCD. CCD ~4 mA/cm² (Ag, estimativa do estudo) e 0,5 (lítio puro)
são os valores de referência; perdas por aprisionamento de vacâncias e variabilidade são hipotéticas.
A série do Gráfico 1 usa a média das 500 trajetórias Monte Carlo para tornar visível o risco no cenário Ag -50%."""
import json, math, pathlib, random, statistics
from simlib import ROOT, SEED, N_MC, DISCLAIMER, pct

J, K, THRESH, HMAX = 2.0, 0.6, 12.0, 100


def sim_one(ccd, rng):
    c = ccd * math.exp(rng.gauss(0, 0.20))
    v, pts, cross = 0.0, [], None
    for h in range(0, HMAX + 1):
        if h % 2 == 0:
            pts.append(v)
        if cross is None and v >= THRESH:
            cross = h
        v += K * max(0.0, J - c) + (abs(rng.gauss(0, 0.02)) if J > c * 0.8 else 0.0)
    return pts, cross


def main():
    meta = dict(
        model="dV/dt = k·max(0, j − CCD) + ruído; j = 2,0 mA/cm² (curvas = média de 500 trajetórias)",
        params=dict(j=J, k=K, threshold=THRESH, ccd_litio_puro=0.5, ccd_ag_ideal=4.0),
        n_monte_carlo=N_MC, seed=SEED, disclaimer=DISCLAIMER,
        xLabel="horas de operação", yLabel="vazios na interface (unid. arbitrárias)",
        threshold=THRESH, thresholdLabel="falha de contato",
        chart1Title="Gráfico 1 · Vazios crescendo na interface do ânodo (média de 500 simulações)",
        chart2Title="Gráfico 2 · Horas até a falha de contato (500 simulações)",
        metricColumnLabel="Horas até a falha", xUnit="horas", xMax=HMAX, scenarios={})
    specs = [
        ("li", "Lítio puro (CCD ~0,5 mA/cm²)", "Lítio puro", "#B8522E", 0.5),
        ("ag", "Liga com prata, caso ideal (CCD ~4,0 mA/cm²)", "Ag ideal", "#1E7F9C", 4.0),
        ("ag25", "Liga com prata, 25% perdido por aprisionamento (CCD ~3,0)", "Ag −25%", "#7C9A82", 3.0),
        ("ag50", "Liga com prata, 50% perdido por aprisionamento (CCD ~2,0)", "Ag −50%", "#8a8579", 2.0),
    ]
    hours = list(range(0, HMAX + 1, 2))
    for key, label, short, color, ccd in specs:
        rng = random.Random(SEED)
        acc = [0.0] * len(hours)
        crosses, reached = [], 0
        for _ in range(N_MC):
            pts, c = sim_one(ccd, rng)
            for i, val in enumerate(pts):
                acc[i] += val
            if c is None:
                crosses.append(HMAX + 1)
            else:
                crosses.append(c)
                reached += 1
        series = [[hours[i], round(acc[i] / N_MC, 3)] for i in range(len(hours))]
        meta["scenarios"][key] = dict(
            label=label, shortLabel=short, color=color, series=series,
            mc_median=round(statistics.median(crosses), 1), mc_p10=round(pct(crosses, .1), 1),
            mc_p90=round(pct(crosses, .9), 1), mc_fraction_reaching=round(reached / N_MC, 3))
        s = meta["scenarios"][key]
        print("ed05", key, s["mc_median"], s["mc_p10"], s["mc_p90"], s["mc_fraction_reaching"], "end_mean=", series[-1][1])
    (ROOT / "src" / "data" / "sim-ed05.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1), encoding="utf-8")


if __name__ == "__main__":
    main()
