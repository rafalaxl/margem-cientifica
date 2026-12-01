"""Edição #07 - Tamanho de amostra e poder estatístico para detectar diferença de microplásticos no sangue.

Baseado na dispersão observada no estudo piloto de Hohenstatt et al. (2026):
média geral 12,6 ± 9,7 MPs/mL (AVC: 13,95 ± 8,73; controles do estudo: 10,80 ± 10,98;
referência externa agrupada: 5,11 ± 7,31 MPs/mL).

Calcula o poder estatístico (%) de um teste bilateral (alfa = 0,05) em função do número
de voluntários por grupo (N = 10 a 300), incorporando incerteza de ±18% no desvio-padrão
entre diferentes centros/laboratórios nas 500 simulações Monte Carlo.
"""
import math
from simlib import build

SIGMA0 = 9.7
Z_CRIT = 1.959963984540054  # bilateral alpha = 0.05
THRESH = 80.0
XMAX = 300


def power_pct(n, delta, sigma):
    se = sigma * math.sqrt(2.0 / n)
    ncp = delta / se
    p = 0.5 * math.erfc((Z_CRIT - ncp) / math.sqrt(2.0)) + 0.5 * math.erfc((Z_CRIT + ncp) / math.sqrt(2.0))
    return round(100.0 * p, 1)


def make(delta):
    def fn(rng):
        sigma = SIGMA0 if rng is None else SIGMA0 * math.exp(rng.gauss(0.0, 0.18))
        pts, cross = [], None
        for n in range(10, XMAX + 1):
            pw = power_pct(n, delta, sigma)
            if n % 10 == 0:
                pts.append([n, pw])
            if cross is None and pw >= THRESH:
                cross = n
        return pts, cross

    return fn


def main():
    meta = dict(
        model="Poder(%) = 100·[Φ(Δ/SE − 1,96) + Φ(−Δ/SE − 1,96)], com SE = σ·√(2/N), α = 0,05 (bilateral) e σ₀ = 9,7 MPs/mL",
        params=dict(sigma0=SIGMA0, alpha=0.05, power_target=THRESH, sigma_cv_mc=0.18),
        xLabel="voluntários por grupo (N)",
        yLabel="chance de detectar diferença real (%)",
        threshold=THRESH,
        thresholdLabel="meta de 80% de poder estatístico",
        chart1Title="Gráfico 1 · Chance de o estudo detectar uma diferença real conforme o tamanho do grupo",
        chart2Title="Gráfico 2 · Voluntários por grupo necessários para atingir 80% de poder (500 simulações)",
        metricColumnLabel="Voluntários por grupo",
        xUnit="voluntários",
    )
    scenarios = [
        ("large", "Diferença grande (~8,8 MPs/mL · comparação externa)", "Dif. grande (8,8)", "#1E7F9C", make(8.84)),
        ("moderate", "Diferença moderada (5,0 MPs/mL · cenário intermediário)", "Dif. moderada (5,0)", "#7C9A82", make(5.0)),
        ("pilot", "Diferença do piloto (3,15 MPs/mL · AVC vs. controles)", "Dif. piloto (3,15)", "#D48B3A", make(3.15)),
        ("small", "Diferença sutil (2,0 MPs/mL · efeito pequeno)", "Dif. sutil (2,0)", "#B8522E", make(2.0)),
    ]
    build("ed07", meta, scenarios, XMAX)


if __name__ == "__main__":
    main()
