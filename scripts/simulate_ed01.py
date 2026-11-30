"""Margem Científica - Edição #01: simulação exploratória de acúmulo de células senescentes.

Modelo de remoção saturável (forma qualitativa proposta por Karin et al., Nat Commun 2019):
    dX/dt = eta * t - beta * X / (kappa + X) + sqrt(2*eps) * ruído
X = carga de células senescentes (unidades arbitrárias); t = idade em anos.
Os parâmetros são ILUSTRATIVOS (não estimados de dados humanos). Não é previsão clínica.
Reprodutível: python scripts/simulate_ed01.py   (semente fixa, apenas biblioteca padrão)
"""
import json, math, random, statistics, pathlib

AGE0, AGE1, DT = 20.0, 100.0, 0.05
BASE = dict(eta=0.0075, beta=0.45, kappa=0.5, eps=0.02, threshold=3.0, x0=0.0)
N_MC, SEED = 500, 2025

SCENARIOS = {
    "baseline": dict(label="Envelhecimento natural (linha de base)"),
    "less_damage": dict(label="Menos dano celular (-20% na produção)", eta_mult=0.8),
    "senolytic": dict(label="Pulsos senolíticos (-50% a cada 5 anos, a partir dos 50)", pulse_every=5.0, pulse_start=50.0, pulse_frac=0.5),
    "immune": dict(label="Limpeza imune preservada (+25% na remoção máxima)", beta_mult=1.25),
}


def run(sc, noise, rng):
    p = dict(BASE)
    eta = p["eta"] * sc.get("eta_mult", 1.0)
    beta = p["beta"] * sc.get("beta_mult", 1.0)
    x, t = p["x0"], AGE0
    series, cross = [], None
    next_pulse = sc.get("pulse_start")
    step, k = 0, 0
    sq = math.sqrt(2 * p["eps"] * DT) if noise else 0.0
    while t <= AGE1 + 1e-9:
        if next_pulse is not None and t >= next_pulse - 1e-9:
            x *= 1 - sc["pulse_frac"]
            next_pulse += sc["pulse_every"]
        if abs(t - round(t)) < DT / 2 and int(round(t)) % 2 == 0:
            series.append([int(round(t)), round(x, 4)])
        if cross is None and x >= p["threshold"]:
            cross = t
        x += (eta * t - beta * x / (p["kappa"] + x)) * DT + (rng.gauss(0, 1) * sq if noise else 0)
        x = max(x, 0.0)
        t += DT
    return series, cross


def pct(v, q):
    v = sorted(v)
    i = (len(v) - 1) * q
    lo, hi = math.floor(i), math.ceil(i)
    return v[lo] + (v[hi] - v[lo]) * (i - lo)


def main():
    out = {"model": "dX/dt = eta*t - beta*X/(kappa+X) + noise", "params": BASE, "n_monte_carlo": N_MC,
           "seed": SEED, "age_range": [AGE0, AGE1], "disclaimer": "Modelo exploratório com parâmetros ilustrativos; não é previsão clínica.",
           "scenarios": {}}
    for key, sc in SCENARIOS.items():
        series, det_cross = run(sc, False, random.Random(0))
        rng = random.Random(SEED)
        crosses = []
        for _ in range(N_MC):
            _, c = run(sc, True, rng)
            crosses.append(c if c is not None else AGE1 + 1)
        reached = sum(1 for c in crosses if c <= AGE1)
        out["scenarios"][key] = dict(
            label=sc["label"], series=series,
            deterministic_threshold_age=None if det_cross is None else round(det_cross, 1),
            mc_median=round(statistics.median(crosses), 1), mc_p10=round(pct(crosses, 0.10), 1),
            mc_p90=round(pct(crosses, 0.90), 1), mc_fraction_reaching_before_100=round(reached / N_MC, 3))
    base = out["scenarios"]["baseline"]["mc_median"]
    for s in out["scenarios"].values():
        s["mc_median_gain_vs_baseline"] = round(s["mc_median"] - base, 1)
    path = pathlib.Path(__file__).resolve().parent.parent / "src" / "data" / "ed01-simulation.json"
    path.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    for k, s in out["scenarios"].items():
        print(k, s["deterministic_threshold_age"], s["mc_median"], s["mc_p10"], s["mc_p90"], s["mc_fraction_reaching_before_100"], s["mc_median_gain_vs_baseline"])


if __name__ == "__main__":
    main()

