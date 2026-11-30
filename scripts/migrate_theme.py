
from pathlib import Path
import re
import sys
import os

ROOT = Path(__file__).resolve().parent.parent
THEME_SCRIPT = ROOT / "assets/js/theme-init.js"

APPLY = "--apply" in sys.argv

SCRIPT_PATTERN = re.compile(
    r"<script\b[^>]*>(.*?)</script\s*>",
    re.IGNORECASE | re.DOTALL
)

META_PATTERN = re.compile(
    r'(<meta\b[^>]*\bname=["\']theme-color["\']'
    r'[^>]*\bcontent=["\'])'
    r'([^"\']+)'
    r'(["\'])',
    re.IGNORECASE
)

updated = 0
skipped = 0
review = 0

print("=" * 55)
print("IBERMON — MIGRAÇÃO DO SISTEMA DE TEMAS")
print("Modo:", "APLICAR" if APPLY else "SIMULAÇÃO")
print("=" * 55)

if not THEME_SCRIPT.is_file():
    raise SystemExit("Erro: theme-init.js não encontrado.")

for file in sorted(ROOT.rglob("*.html")):
    if any(
        part.startswith(".") or part == "node_modules"
        for part in file.relative_to(ROOT).parts
    ):
        continue

    relative_file = file.relative_to(ROOT)
    original = file.read_text(encoding="utf-8")

    if "theme-init.js" in original:
        skipped += 1
        print(f"[OK] {relative_file}")
        continue

    matches = [
        match
        for match in SCRIPT_PATTERN.finditer(original)
        if "portfolio-theme" in match.group(1)
        and "prefers-color-scheme" in match.group(1)
    ]

    if len(matches) != 1:
        review += 1
        print(f"[REVISAR] {relative_file}")
        continue

    script_path = os.path.relpath(
        THEME_SCRIPT,
        file.parent
    ).replace(os.sep, "/")

    match = matches[0]

    replacement = (
        f'<script src="{script_path}"></script>'
    )

    content = (
        original[:match.start()]
        + replacement
        + original[match.end():]
    )

    content = META_PATTERN.sub(
        lambda match: (
            match.group(1)
            + "#F4F1E8"
            + match.group(3)
        ),
        content,
        count=1
    )

    if APPLY:
        file.write_text(content, encoding="utf-8")

    updated += 1
    status = "ATUALIZADO" if APPLY else "SIMULAR"

    print(f"[{status}] {relative_file}")
    print(f"    Script: {script_path}")

print("=" * 55)
print(f"Arquivos elegíveis: {updated}")
print(f"Já padronizados: {skipped}")
print(f"Revisão manual: {review}")
print("=" * 55)
