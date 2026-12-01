"""
IBERMON — Organic Engineering

Geração de versões responsivas da imagem
mestre da Hero cinematográfica.
"""

from pathlib import Path
from PIL import Image


ROOT = Path(__file__).resolve().parent.parent
HERO_DIR = ROOT / "assets" / "images" / "hero"

SOURCE = HERO_DIR / "watch-assembled.png"

VARIANTS = [
    {
        "size": 480,
        "quality": 85,
    },
    {
        "size": 800,
        "quality": 87,
    },
]


def optimize():
    if not SOURCE.exists():
        raise FileNotFoundError(
            f"Imagem original não encontrada: {SOURCE}"
        )

    original_size = SOURCE.stat().st_size

    print("=" * 65)
    print("IBERMON — RESPONSIVE IMAGE OPTIMIZATION")
    print("=" * 65)

    print(
        f"\nOriginal: {SOURCE.name}"
    )

    with Image.open(SOURCE) as source:

        original = source.convert("RGBA")

        for config in VARIANTS:

            size = config["size"]
            quality = config["quality"]

            image = original.copy()

            image.thumbnail(
                (size, size),
                Image.Resampling.LANCZOS
            )

            output = (
                HERO_DIR /
                f"watch-assembled-{size}.webp"
            )

            image.save(
                output,
                format="WEBP",
                quality=quality,
                method=6,
                alpha_quality=100
            )

            optimized_size = output.stat().st_size

            reduction = (
                1 - optimized_size / original_size
            ) * 100

            print(f"\nArquivo: {output.name}")

            print(
                f"Dimensões: "
                f"{image.width} x {image.height}"
            )

            print(
                f"Tamanho: "
                f"{optimized_size / 1024:.2f} KiB"
            )

            print(
                f"Qualidade: {quality}"
            )

            print(
                f"Redução sobre PNG: "
                f"{reduction:.2f}%"
            )

    print("\n" + "=" * 65)
    print("OTIMIZAÇÃO CONCLUÍDA")
    print("=" * 65)


if __name__ == "__main__":
    optimize()