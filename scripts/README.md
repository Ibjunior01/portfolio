
# Ibermon — Image Processing Pipeline

Pipeline de processamento e otimização dos recursos
gráficos da Hero cinematográfica.

## Objetivo

Gerar imagens WebP otimizadas, preservar a transparência
das peças mecânicas e disponibilizar versões responsivas.

## Requisitos

- Python 3
- Pillow 13.0.0
- Imagens PNG originais

## Configuração do ambiente

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install Pillow==13.0.0
```

Execute os comandos a partir da raiz do projeto.

## Scripts disponíveis

| Script | Responsabilidade |
|---|---|
| optimize_hero.py | Otimização das imagens originais |
| clean_watch_balance.py | Correção da transparência da roda de balanço |
| optimize_hero_responsive.py | Geração de imagens responsivas |
| preview_hero.py | Pré-visualização dos recursos gráficos |
| migrate_theme.py | Migração da estrutura de temas |

## Ordem de execução

```bash
python scripts/optimize_hero.py
python scripts/clean_watch_balance.py
python scripts/optimize_hero_responsive.py
```

A ordem é importante para preservar a correção
de transparência da roda de balanço.

## Pré-visualização opcional

```bash
python scripts/preview_hero.py
```

Arquivo gerado:

`hero-preview.html`

## Imagens originais

Diretório:

`assets/images/hero/*.png`

Os arquivos PNG originais são ignorados pelo Git.
É necessário manter uma cópia de segurança externa.

## Imagens de produção

Diretório:

`assets/images/hero/*.webp`

Os arquivos WebP otimizados são versionados.

## Imagens responsivas

| Arquivo | Resolução |
|---|---|
| watch-assembled-480.webp | 480 × 480 |
| watch-assembled-800.webp | 800 × 800 |
| watch-assembled.webp | 1254 × 1254 |

## Observações

- O ambiente virtual não é necessário para executar o site.
- Os scripts não são executados durante o deploy.
- O portfólio utiliza apenas os recursos já processados.
- Executar optimize_hero.py novamente pode sobrescrever
  a transparência corrigida da roda de balanço.
- As imagens originais devem permanecer preservadas.
