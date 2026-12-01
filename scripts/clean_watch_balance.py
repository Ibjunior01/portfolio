"""
IBERMON — Hero Asset Correction

Remove resíduos externos da roda de balanço,
preservando a transparência e o PNG original.
"""

from pathlib import Path

from PIL import Image
from PIL import ImageDraw
from PIL import ImageChops
from PIL import ImageFilter


# 01. Caminhos

ROOT = Path(__file__).resolve().parent.parent

HERO_DIR = ROOT / "assets" / "images" / "hero"

SOURCE = HERO_DIR / "watch-balance.png"

TARGET = HERO_DIR / "watch-balance.webp"


# 02. Parâmetros ajustáveis

CENTER_X = 758
CENTER_Y = 478

RADIUS_X = 435
RADIUS_Y = 438

FEATHER = 1.5
PADDING = 12

OUTPUT_SIZE = 500
QUALITY = 88


# 03. Carregar imagem original

with Image.open(SOURCE) as original:

    image = original.convert("RGBA")


# 04. Criar máscara elíptica

mask = Image.new(
    "L",
    image.size,
    0
)

draw = ImageDraw.Draw(mask)

draw.ellipse(
    (
        CENTER_X - RADIUS_X,
        CENTER_Y - RADIUS_Y,
        CENTER_X + RADIUS_X,
        CENTER_Y + RADIUS_Y
    ),
    fill=255
)


# 05. Suavizar as extremidades

mask = mask.filter(
    ImageFilter.GaussianBlur(FEATHER)
)


# 06. Combinar com transparência original

original_alpha = image.getchannel("A")

clean_alpha = ImageChops.multiply(
    original_alpha,
    mask
)

image.putalpha(clean_alpha)


# 07. Recortar área útil

bbox = clean_alpha.getbbox()

if bbox is None:
    raise ValueError(
        "A máscara eliminou toda a imagem."
    )

left, top, right, bottom = bbox

image = image.crop((
    max(0, left - PADDING),
    max(0, top - PADDING),
    min(image.width, right + PADDING),
    min(image.height, bottom + PADDING)
))


# 08. Padronizar proporção

side = max(image.size)

canvas = Image.new(
    "RGBA",
    (side, side),
    (0, 0, 0, 0)
)

offset = (
    (side - image.width) // 2,
    (side - image.height) // 2
)

canvas.paste(image, offset)


# 09. Redimensionar

canvas.thumbnail(
    (OUTPUT_SIZE, OUTPUT_SIZE),
    Image.Resampling.LANCZOS
)


# 10. Salvar WebP corrigido

previous_size = (
    TARGET.stat().st_size
    if TARGET.exists()
    else 0
)

canvas.save(
    TARGET,
    format="WEBP",
    quality=QUALITY,
    method=6,
    alpha_quality=100
)

new_size = TARGET.stat().st_size


# 11. Relatório

print("=" * 50)
print("IBERMON — BALANCE WHEEL CORRECTION")
print("=" * 50)

print("Arquivo:", TARGET.name)
print("Dimensões:", canvas.size)

print(
    f"Tamanho anterior: "
    f"{previous_size / 1024:.2f} KB"
)

print(
    f"Novo tamanho: "
    f"{new_size / 1024:.2f} KB"
)

print("PNG original preservado.")
print("Correção concluída!")