"""Biblioteca comum das simulações exploratórias da Margem Científica (somente biblioteca padrão)."""
import json, math, pathlib, random, statistics

ROOT = pathlib.Path(__file__).resolve().parent.parent
SEED, N_MC = 2025, 500
DISCLAIMER = "Modelo computacional exploratório com parâmetros ilustrativos; não é previsão clínica, médica ou industrial."


def pct(values, q):
    v = sorted(values)
    i = (len(v) - 1) * q
    lo, hi = math.floor(i), math.ceil(i)
    return v[lo] + (v[hi] - v[lo]) * (i - lo)


def build(edition, meta, scenarios, xmax):
    """scenarios: lista de (key, label, short, color, fn). fn(rng|None) -> (series, cross_x|None)."""
    out = dict(meta)
    out.update(n_monte_carlo=N_MC, seed=SEED, disclaimer=DISCLAIMER, xMax=xmax, scenarios={})
    for key, label, short, color, fn in scenarios:
        series, det = fn(None)
        rng = random.Random(SEED)
        crosses, reached = [], 0
        for _ in range(N_MC):
            _, c = fn(rng)
            if c is None:
                crosses.append(xmax + 1)
            else:
                crosses.append(c)
                reached += 1
        out["scenarios"][key] = dict(
            label=label, shortLabel=short, color=color, series=series,
            mc_median=round(statistics.median(crosses), 1), mc_p10=round(pct(crosses, .1), 1),
            mc_p90=round(pct(crosses, .9), 1), mc_fraction_reaching=round(reached / N_MC, 3))
    path = ROOT / "src" / "data" / f"sim-{edition}.json"
    path.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    for k, s in out["scenarios"].items():
        print(edition, k, s["mc_median"], s["mc_p10"], s["mc_p90"], s["mc_fraction_reaching"])
    return out
