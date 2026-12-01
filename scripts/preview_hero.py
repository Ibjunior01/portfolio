
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

IMAGES = [
    ("watch-assembled", "Mecanismo completo"),
    ("watch-base", "Base metálica"),
    ("watch-gear-01", "Engrenagem principal"),
    ("watch-gear-02", "Engrenagem de aço"),
    ("watch-gear-03", "Engrenagem secundária"),
    ("watch-gear-04", "Engrenagem superior"),
    ("watch-balance", "Roda de balanço"),
]

cards = []

for name, description in IMAGES:

    path = ROOT / "assets/images/hero" / f"{name}.webp"

    if not path.exists():
        raise FileNotFoundError(path)

    size = path.stat().st_size / 1024

    cards.append(f"""
        <article class="asset">

            <header>
                <h2>{description}</h2>
                <small>{name}.webp — {size:.1f} KB</small>
            </header>

            <div class="previews">

                <div class="preview light">
                    <img
                        src="assets/images/hero/{name}.webp"
                        alt="{description}"
                    >
                </div>

                <div class="preview dark">
                    <img
                        src="assets/images/hero/{name}.webp"
                        alt="{description}"
                    >
                </div>

                <div class="preview checkerboard">
                    <img
                        src="assets/images/hero/{name}.webp"
                        alt="{description}"
                    >
                </div>

            </div>

        </article>
    """)

html = """
<!DOCTYPE html>
<html lang="pt-BR">
<head>

<meta charset="UTF-8">

<meta name="viewport"
      content="width=device-width, initial-scale=1.0">

<title>Ibermon — Hero Asset Preview</title>

<style>

* {
    box-sizing: border-box;
}

body {
    margin: 0;
    padding: 32px;
    background: #F4F1E8;
    color: #263D35;
    font-family: system-ui, sans-serif;
}

main {
    max-width: 1400px;
    margin: auto;
}

h1 {
    font-family: Georgia, serif;
    font-weight: 400;
    font-size: 40px;
}

.asset {
    margin-bottom: 32px;
    border: 1px solid #D5D1C5;
    background: #FCFAF6;
}

.asset header {
    padding: 20px;
}

.asset h2 {
    font-size: 20px;
    margin: 0 0 8px;
}

.asset small {
    font-family: monospace;
}

.previews {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
}

.preview {
    display: grid;
    aspect-ratio: 1 / 1;
    place-items: center;
    overflow: hidden;
    padding: 24px;
}

.preview img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
}

.light {
    background: #F4F1E8;
}

.dark {
    background: #182720;
}

.checkerboard {
    background-color: #FFFFFF;

    background-image: conic-gradient(
        #D0D0D0 25%,
        #FFFFFF 0 50%,
        #D0D0D0 0 75%,
        #FFFFFF 0
    );

    background-size: 24px 24px;
}

@media (max-width: 650px) {

    body {
        padding: 16px;
    }

    .previews {
        grid-template-columns: 1fr;
    }

}

</style>

</head>

<body>

<main>

    <h1>Mechanical Assembly — Asset Preview</h1>

    <p>
        Validação dos recursos gráficos nos fundos
        claro, escuro e quadriculado.
    </p>

    """ + "\n".join(cards) + """

</main>

</body>

</html>
"""

output = ROOT / "hero-preview.html"

output.write_text(html, encoding="utf-8")

print("=" * 50)
print("IBERMON — HERO ASSET PREVIEW")
print("=" * 50)
print("Imagens verificadas:", len(IMAGES))
print("Arquivo criado:", output.name)
print("http://localhost:5500/hero-preview.html")
