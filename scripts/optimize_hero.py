
"""
IBERMON — ORGANIC ENGINEERING
Hero Image Optimization Pipeline

Responsabilidades:
- Validar imagens originais.
- Analisar transparência.
- Recortar margens transparentes.
- Redimensionar imagens.
- Converter PNG para WebP.
- Gerar relatório de otimização.

Os arquivos originais são preservados.
"""

from pathlib import Path

from PIL import Image


# ==================================================
# 01. CONFIGURAÇÕES
# ==================================================

ROOT_DIR = Path(__file__).resolve().parent.parent

HERO_DIR = ROOT_DIR / "assets" / "images" / "hero"

ALPHA_THRESHOLD = 16

CROP_PADDING = 12

CONFIG = {
    "watch-assembled": {
        "max_size": 1254,
        "quality": 88,
        "crop": False,
    },
    "watch-base": {
        "max_size": 1254,
        "quality": 85,
        "crop": False,
    },
    "watch-gear-01": {
        "max_size": 600,
        "quality": 86,
        "crop": True,
    },
    "watch-gear-02": {
        "max_size": 500,
        "quality": 86,
        "crop": True,
    },
    "watch-gear-03": {
        "max_size": 500,
        "quality": 86,
        "crop": True,
    },
    "watch-gear-04": {
        "max_size": 350,
        "quality": 85,
        "crop": True,
    },
    "watch-balance": {
        "max_size": 500,
        "quality": 88,
        "crop": True,
    },
}


# ==================================================
# 02. UTILITÁRIOS
# ==================================================

def format_size(size):
    """Formata bytes em uma unidade legível."""

    if size >= 1024 * 1024:
        return f"{size / (1024 * 1024):.2f} MB"

    return f"{size / 1024:.2f} KB"


def analyze_alpha(image):
    """Analisa o canal de transparência."""

    alpha = image.getchannel("A")

    histogram = alpha.histogram()

    total_pixels = image.width * image.height

    transparent_pixels = histogram[0]

    opaque_pixels = histogram[255]

    partial_pixels = (
        total_pixels
        - transparent_pixels
        - opaque_pixels
    )

    return {
        "transparent": (
            transparent_pixels / total_pixels * 100
        ),
        "partial": (
            partial_pixels / total_pixels * 100
        ),
        "opaque": (
            opaque_pixels / total_pixels * 100
        ),
    }


# ==================================================
# 03. RECORTE
# ==================================================

def crop_transparent(image):
    """Remove margens transparentes excedentes."""

    alpha = image.getchannel("A")

    mask = alpha.point(
        lambda value: (
            255 if value >= ALPHA_THRESHOLD else 0
        )
    )

    bbox = mask.getbbox()

    if bbox is None:
        raise ValueError(
            "Imagem completamente transparente."
        )

    left, top, right, bottom = bbox

    left = max(0, left - CROP_PADDING)
    top = max(0, top - CROP_PADDING)

    right = min(
        image.width,
        right + CROP_PADDING
    )

    bottom = min(
        image.height,
        bottom + CROP_PADDING
    )

    return image.crop(
        (left, top, right, bottom)
    )


# ==================================================
# 04. REDIMENSIONAMENTO
# ==================================================

def resize_image(image, max_size):
    """Redimensiona sem distorcer a imagem."""

    image.thumbnail(
        (max_size, max_size),
        Image.Resampling.LANCZOS
    )

    return image


# ==================================================
# 05. OTIMIZAÇÃO INDIVIDUAL
# ==================================================

def optimize_image(name, settings):

    source = HERO_DIR / f"{name}.png"

    target = HERO_DIR / f"{name}.webp"

    if not source.is_file():
        raise FileNotFoundError(
            f"Arquivo não encontrado: {source.name}"
        )

    original_size = source.stat().st_size

    with Image.open(source) as original:

        original_dimensions = original.size

        image = original.convert("RGBA")

    alpha_info = analyze_alpha(image)

    if alpha_info["opaque"] == 100:
        print(
            "  ALERTA: imagem completamente opaca."
        )

    if settings["crop"]:
        image = crop_transparent(image)

    image = resize_image(
        image,
        settings["max_size"]
    )

    image.save(
        target,
        format="WEBP",
        quality=settings["quality"],
        method=6,
        alpha_quality=100
    )

    optimized_size = target.stat().st_size

    reduction = (
        1 - optimized_size / original_size
    ) * 100

    # Validar o arquivo produzido.

    with Image.open(target) as optimized:

        optimized.load()

        optimized_dimensions = optimized.size

        has_alpha = (
            "A" in optimized.getbands()
        )

    return {
        "name": name,
        "original_size": original_size,
        "optimized_size": optimized_size,
        "original_dimensions": original_dimensions,
        "optimized_dimensions": optimized_dimensions,
        "reduction": reduction,
        "has_alpha": has_alpha,
        "alpha_info": alpha_info,
    }


# ==================================================
# 06. RELATÓRIO
# ==================================================

def print_result(result):

    original = result["original_dimensions"]
    optimized = result["optimized_dimensions"]

    print(f"\n{result['name']}")
    print("-" * 48)

    print(
        f"  Original: "
        f"{original[0]} x {original[1]} px"
    )

    print(
        f"  Otimizada: "
        f"{optimized[0]} x {optimized[1]} px"
    )

    print(
        f"  PNG: "
        f"{format_size(result['original_size'])}"
    )

    print(
        f"  WebP: "
        f"{format_size(result['optimized_size'])}"
    )

    print(
        f"  Redução: "
        f"{result['reduction']:.2f}%"
    )

    print(
        f"  Canal alfa WebP: "
        f"{result['has_alpha']}"
    )

    print(
        f"  Transparência total original: "
        f"{result['alpha_info']['transparent']:.2f}%"
    )

    print(
        f"  Transparência parcial original: "
        f"{result['alpha_info']['partial']:.2f}%"
    )

    print("  Status: OK")


# ==================================================
# 07. EXECUÇÃO PRINCIPAL
# ==================================================

def main():

    print("=" * 58)
    print("IBERMON — HERO IMAGE OPTIMIZER")
    print("=" * 58)

    results = []
    errors = []

    for name, settings in CONFIG.items():

        try:

            result = optimize_image(
                name,
                settings
            )

            results.append(result)

            print_result(result)

        except Exception as error:

            errors.append(name)

            print(
                f"\nERRO [{name}]: {error}"
            )

    total_original = sum(
        item["original_size"]
        for item in results
    )

    total_optimized = sum(
        item["optimized_size"]
        for item in results
    )

    print("\n" + "=" * 58)
    print("RELATÓRIO FINAL")
    print("=" * 58)

    print(
        f"Imagens processadas: "
        f"{len(results)}/{len(CONFIG)}"
    )

    print(
        f"Total original: "
        f"{format_size(total_original)}"
    )

    print(
        f"Total otimizado: "
        f"{format_size(total_optimized)}"
    )

    if total_original:

        total_reduction = (
            1 - total_optimized / total_original
        ) * 100

        print(
            f"Redução total: "
            f"{total_reduction:.2f}%"
        )

    print(f"Erros: {len(errors)}")

    print(
        "Arquivos PNG originais preservados."
    )

    if errors:
        raise SystemExit(1)

    print("\nProcessamento concluído!")


if __name__ == "__main__":
    main()
