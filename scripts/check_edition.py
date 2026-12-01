"""Verificador automático de qualidade e licenças do portal Margem Científica.

Uso: python scripts/check_edition.py
Valida: arquivos de simulação, capas, licenças, estrutura do glossário e relatórios.
"""
import json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
ED_DIR = ROOT / "src" / "data" / "editions"
DATA_DIR = ROOT / "src" / "data"
IMG_DIR = ROOT / "public" / "images"
REP_DIR = ROOT / "reports"


def check():
    errors, warnings = [], []
    ed_files = sorted(p for p in ED_DIR.glob("ed*.js"))
    if not ed_files:
        print("ERRO: nenhuma edição encontrada.")
        return 1

    print(f"Verificando {len(ed_files)} edições em {ED_DIR}...\n")
    for f in ed_files:
        text = f.read_text(encoding="utf-8")
        num_m = re.search(r"number:\s*(\d+)", text)
        slug_m = re.search(r"slug:\s*'([^']+)'", text)
        sim_m = re.search(r"simId:\s*'([^']+)'", text)
        cov_m = re.search(r"cover:\s*'([^']+)'", text)
        lic_m = re.search(r"license:\s*'([^']+)'", text)
        num = int(num_m.group(1)) if num_m else -1
        slug = slug_m.group(1) if slug_m else "?"
        sim_id = sim_m.group(1) if sim_m else "?"
        cov = cov_m.group(1) if cov_m else ""
        lic = lic_m.group(1) if lic_m else "DESCONHECIDA"

        # 1. Capa
        cov_path = ROOT / "public" / cov.lstrip("/")
        if not cov_path.exists():
            errors.append(f"{f.name}: capa ausente em {cov_path}")

        # 2. Simulação JSON + script
        sim_json = DATA_DIR / f"sim-{sim_id}.json"
        sim_py = ROOT / "scripts" / f"simulate_{sim_id}.py"
        if not sim_json.exists():
            errors.append(f"{f.name}: JSON de simulação ausente ({sim_json.name})")
        else:
            d = json.loads(sim_json.read_text(encoding="utf-8"))
            if len(d.get("scenarios", {})) < 2:
                errors.append(f"{f.name}: menos de 2 cenários em {sim_json.name}")
        if not sim_py.exists():
            errors.append(f"{f.name}: script reprodutível ausente ({sim_py.name})")

        # 3. Glossário mínimo (>= 6 termos)
        gloss_block = re.search(r"glossary:\s*\[(.*?)\n\s*\],", text, re.S)
        n_terms = len(re.findall(r"\[\s*'[^']+'\s*,", gloss_block.group(1))) if gloss_block else 0
        if n_terms < 6:
            errors.append(f"{f.name}: glossário com apenas {n_terms} termos (mínimo 6)")

        # 4. Aviso de licença
        lic_up = lic.upper()
        if "CC BY" in lic_up and "NC" not in lic_up and "ND" not in lic_up:
            lic_status = "OK (CC BY livre com crédito)"
        else:
            lic_status = f"ATENÇÃO ({lic} — nunca copiar texto/figuras do PDF)"
            warnings.append(f"{f.name}: licença '{lic}' exige texto e gráficos 100% autorais")

        # 5. Relatório de criação (obrigatório a partir da Edição #07)
        rep = REP_DIR / f"edicao-{num:02d}.md"
        if num >= 7 and not rep.exists():
            errors.append(f"{f.name}: relatório de criação ausente ({rep})")

        print(f"  #{num:02d} [{slug}] | termos no dicionário: {n_terms} | licença: {lic_status}")

    print("\nResumo:")
    for w in warnings:
        print("  AVISO:", w)
    for e in errors:
        print("  ERRO:", e)
    if not errors:
        print("  PASSOU em todas as checagens estruturais!")
        return 0
    return 1


if __name__ == "__main__":
    sys.exit(check())
