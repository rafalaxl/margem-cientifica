"""Edição #03 - Dieta e diversidade do microbioma após uma perturbação (ex.: antibiótico).
Modelo: dD/dt = r*(1 - D) + ruído; D=1 é a diversidade basal. Parâmetros ilustrativos."""
import math
from simlib import build

D0, THRESH, DAYS = 0.40, 0.85, 60


def recovery(r, boost_day=None, r2=None):
    def fn(rng):
        d, series, cross = D0, [], None
        rr = r * (1 if rng is None else math.exp(rng.gauss(0, 0.25)))
        for day in range(0, DAYS + 1):
            if day % 2 == 0:
                series.append([day, round(d, 4)])
            if cross is None and d >= THRESH:
                cross = day
            rate = rr * (r2 / r if (boost_day is not None and day >= boost_day) else 1)
            d += rate * (1 - d) + (rng.gauss(0, 0.004) if rng else 0)
            d = min(max(d, 0), 1.05)
        return series, cross
    return fn


if __name__ == "__main__":
    build("ed03", dict(
        model="dD/dt = r·(1 - D) + ruído, com D(0)=%.2f" % D0,
        params=dict(D0=D0, threshold=THRESH, r_padrao=0.04, r_fibras=0.07, r_ultraprocessada=0.025),
        xLabel="dias após a perturbação", yLabel="diversidade (1 = nível basal)", threshold=THRESH,
        thresholdLabel="85% da diversidade basal", chart1Title="Gráfico 1 · Recuperação da diversidade do microbioma",
        chart2Title="Gráfico 2 · Dias até recuperar 85% da diversidade (500 simulações)", metricColumnLabel="Dias até 85%", xUnit="dias"),
        [("std", "Dieta habitual", "Habitual", "#8a8579", recovery(0.04)),
         ("fiber", "Dieta rica em fibras e plantas", "Rica em fibras", "#7C9A82", recovery(0.07)),
         ("upf", "Dieta ultraprocessada, pobre em fibras", "Ultraprocessada", "#B8522E", recovery(0.025)),
         ("early", "Habitual, mudando para fibras no dia 10", "Fibras a partir do dia 10", "#1E7F9C", recovery(0.04, boost_day=10, r2=0.07))], DAYS)
