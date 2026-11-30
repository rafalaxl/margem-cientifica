"""Edição #02 - Sono e limpeza cerebral: acúmulo de resíduos metabólicos ao longo de 14 dias.
Modelo: dW/dt = produção - k(t)*W; k maior durante o sono. Parâmetros ilustrativos."""
import math
from simlib import build

PROD, K_AWAKE, K_SLEEP, THRESH = 1.0, 0.008, 0.05, 52.0
WAKE_HOUR = 7


def routine(hours_fn, nap=0.0):
    def fn(rng):
        w, series, cross = 4.0, [], None
        sens = 1.0 if rng is None else math.exp(rng.gauss(0, 0.12))  # sensibilidade individual
        for day in range(1, 15):
            sleep_h = hours_fn(day)
            for h in range(24):
                asleep = (h < sleep_h) if True else False
                napping = nap and 13 <= h < 13 + nap
                k = (K_SLEEP if asleep or napping else K_AWAKE) * sens
                w += PROD * (1.0 + (rng.gauss(0, .05) if rng else 0)) - k * w
            series.append([day, round(w, 3)])
            if cross is None and w >= THRESH:
                cross = day
        return series, cross
    return fn


if __name__ == "__main__":
    weekend = lambda d: 10 if d % 7 in (6, 0) else 5
    build("ed02", dict(
        model="dW/dt = produção - k·W, com k_sono=%.2f e k_vigília=%.3f por hora" % (K_SLEEP, K_AWAKE),
        params=dict(prod=PROD, k_awake=K_AWAKE, k_sleep=K_SLEEP, threshold=THRESH),
        xLabel="dia", yLabel="resíduo ao acordar (unid. arbitrárias)", threshold=THRESH,
        thresholdLabel="nível de alerta", chart1Title="Gráfico 1 · Resíduo acumulado ao acordar, dia após dia",
        chart2Title="Gráfico 2 · Dia em que o nível de alerta é cruzado (500 simulações)", metricColumnLabel="Dia de cruzamento",
        xUnit="dias"),
        [("s8", "8 h de sono por noite", "8 h regulares", "#1E7F9C", routine(lambda d: 8)),
         ("s6", "6 h de sono por noite", "6 h crônicas", "#B8522E", routine(lambda d: 6)),
         ("sw", "5 h na semana e 10 h no fim de semana", "5 h + 10 h", "#8a8579", routine(weekend)),
         ("nap", "6 h de sono + cochilo de 30 min", "6 h + cochilo", "#7C9A82", routine(lambda d: 6, nap=1))], 14)
