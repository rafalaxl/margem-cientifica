"""Edição #04 - Edição genética por nanopartículas: fração de células editadas após n injeções.
F(n) = 1 - (1 - e)^n, e = eficiência por injeção (variável entre indivíduos). Parâmetros ilustrativos;
e=0.19 e 0.16-0.37 inspirados nos valores relatados no estudo, o resto é hipotético."""
import math
from simlib import build

THRESH, NMAX = 0.30, 10


def doses(e):
    def fn(rng):
        ee = e * (1 if rng is None else math.exp(rng.gauss(0, 0.30)))
        ee = min(ee, 0.95)
        series, cross = [[0, 0.0]], None
        for n in range(1, NMAX + 1):
            f = 1 - (1 - ee) ** n
            series.append([n, round(f, 4)])
            if cross is None and f >= THRESH:
                cross = n
        return series, cross
    return fn


if __name__ == "__main__":
    build("ed04", dict(
        model="F(n) = 1 - (1 - e)^n, com e variável entre indivíduos (log-normal, sigma=0,30)",
        params=dict(threshold=THRESH, e_nativa=0.002, e_pulmao=0.19, e_figado=0.26, e_meia_dose=0.10),
        xLabel="número de injeções", yLabel="fração de células editadas", threshold=THRESH,
        thresholdLabel="meta terapêutica ilustrativa (30%)", chart1Title="Gráfico 1 · Células editadas conforme as injeções se somam",
        chart2Title="Gráfico 2 · Injeções necessárias para atingir 30% (500 simulações)", metricColumnLabel="Injeções até 30%", xUnit="injeções"),
        [("native", "Cas9 nativa (baixa eficiência)", "Nativa", "#8a8579", doses(0.002)),
         ("lung", "Cas9 otimizada, pulmão (~19% por injeção)", "Pulmão ~19%", "#1E7F9C", doses(0.19)),
         ("liver", "Cas9 otimizada, fígado (~26% por injeção)", "Fígado ~26%", "#7C9A82", doses(0.26)),
         ("half", "Cas9 otimizada, meia dose (~10%)", "Meia dose ~10%", "#B8522E", doses(0.10))], NMAX)
