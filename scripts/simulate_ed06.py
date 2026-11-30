"""Edição #06 - Quantos trânsitos para detectar uma atmosfera? SNR = A / (sigma1/sqrt(N)).
sigma1 = 60 ppm por trânsito (ilustrativo); amplitudes A hipotéticas por tipo de atmosfera."""
import math
from simlib import build

SIGMA1, THRESH, NMAX = 60.0, 5.0, 30


def snr(amp):
    def fn(rng):
        a = amp * (1 if rng is None else math.exp(rng.gauss(0, 0.25)))
        s1 = SIGMA1 * (1 if rng is None else math.exp(rng.gauss(0, 0.10)))
        series, cross = [], None
        for n in range(1, NMAX + 1):
            v = a / (s1 / math.sqrt(n))
            series.append([n, round(v, 3)])
            if cross is None and v >= THRESH:
                cross = n
        return series, cross
    return fn


if __name__ == "__main__":
    build("ed06", dict(
        model="SNR(N) = A / (sigma1 / sqrt(N)), sigma1 = %.0f ppm" % SIGMA1,
        params=dict(sigma1_ppm=SIGMA1, threshold=THRESH, A_ppm=dict(h2_rica=150, agua_rica=60, nuvens_espessas=25, mais_pesada=12)),
        xLabel="trânsitos observados", yLabel="sinal-ruído da detecção", threshold=THRESH,
        thresholdLabel="limiar de detecção (5σ)", chart1Title="Gráfico 1 · Sinal-ruído crescendo com os trânsitos",
        chart2Title="Gráfico 2 · Trânsitos até detecção de 5σ (500 simulações)", metricColumnLabel="Trânsitos até 5σ", xUnit="trânsitos"),
        [("h2", "Atmosfera rica em hidrogênio (sinal ~150 ppm)", "Rica em H2", "#1E7F9C", snr(150)),
         ("water", "Atmosfera rica em água/vapor (sinal ~60 ppm)", "Rica em água", "#7C9A82", snr(60)),
         ("cloud", "Nuvens espessas reduzem o sinal (~25 ppm)", "Nuvens espessas", "#B8522E", snr(25)),
         ("heavy", "Atmosfera compacta e pesada (sinal ~12 ppm)", "Compacta e pesada", "#8a8579", snr(12))], NMAX)
