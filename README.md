# Ibermon — Organic Engineering

Portfólio pessoal desenvolvido para apresentar projetos de **Desenvolvimento Full Stack, APIs, Automação, Inteligência Artificial e Dados**, com foco em soluções aplicadas a problemas reais de negócio.

**Projetar. Construir. Transformar.**

Engenharia de software, automação e inteligência aplicada a problemas reais de negócio. O site utiliza HTML, CSS e JavaScript Vanilla, sem framework frontend ou processo de build, com bibliotecas locais de animação e recursos gráficos otimizados.

## Portfólio online

🌐 **Acesse:** [ibermon-portfolio.vercel.app](https://ibermon-portfolio.vercel.app/)

O projeto está publicado na Vercel com deploy automático a partir da branch `main`. A versão 2.0 está em desenvolvimento na branch `redesign/portfolio-v2`; a versão pública anterior permanece preservada.

---

## Objetivo

Mais do que apresentar tecnologias, o portfólio busca documentar:

- problemas que deram origem aos projetos;
- soluções desenvolvidas;
- decisões de arquitetura;
- tecnologias utilizadas;
- aspectos de segurança;
- testes e qualidade de código;
- limitações técnicas;
- evolução e próximos passos.

A proposta é mostrar não apenas o resultado visual de uma aplicação, mas também o processo de engenharia utilizado para construí-la.

---

## Projetos em destaque na Home

### ServiceFlow

Sistema Full Stack para gestão de serviços e ordens de atendimento.

**Principais tecnologias:**

- React;
- TypeScript;
- FastAPI;
- PostgreSQL;
- autenticação JWT;
- RBAC;
- testes automatizados;
- GitHub Actions;
- Vercel;
- Render;
- Neon.

O projeto inclui gestão de usuários, empresas, ordens de serviço, prioridades, status, histórico operacional e recursos administrativos.

**Status:** Concluído

[Ver case no portfólio](projetos/serviceflow.html)

[Ver código no GitHub](https://github.com/Ibjunior01/serviceflow)

[Visualizar aplicação](https://serviceflow-liard.vercel.app)

---

### Instituto Pilates por Lívia Lavor

Website institucional responsivo para duas unidades em Fortaleza, com apresentação de serviços, profissionais e treinamentos, navegação segmentada e canais de agendamento.

**Stack:** Next.js 16.4.5, React, TypeScript, Tailwind CSS v4, Motion e Cloudflare Workers.

**Principais recursos:**

- Cinco páginas: Home, Aldeota, Parquelândia, Equipe e Treinamentos.
- Componentes reutilizáveis e conteúdo organizado em módulos TypeScript.
- Galerias interativas de fotografias e vídeos, com reprodução mediante ação do visitante.
- SEO local, metadados, URLs canônicas, Open Graph, sitemap e robots.txt.
- Google Search Console configurado e canais de contato via WhatsApp.
- Exportação estática do Next.js e publicação na Cloudflare Workers com domínio próprio e HTTPS.

**Status:** Concluído e publicado.

O projeto é frontend institucional, sem backend próprio ou banco de dados. Não são apresentados indicadores comerciais sem medição documentada.

[Ver case no portfólio](projetos/instituto-pilates.html)

[Visitar site oficial](https://www.institutopilateslivia.com.br/)

---

### Agente de IA para Instagram

API desenvolvida para integrar um fluxo automatizado de atendimento e qualificação de leads com inteligência artificial generativa.

**Principais tecnologias:**

- Python;
- Flask;
- Google Gemini;
- Make.com;
- REST API;
- Pytest;
- Ruff;
- Docker;
- Gunicorn;
- GitHub Actions.

O projeto possui memória conversacional isolada por usuário, validação de requisições, autenticação por API Key, rate limiting, tratamento de falhas externas e testes automatizados.

**Status:** Concluído

[Ver case no portfólio](projetos/agente-ia-instagram.html)

[Ver código no GitHub](https://github.com/Ibjunior01/Agente_IA_Instagram)

---

### DataBoard Reports

Aplicação web para análise automática de arquivos CSV e Excel, desenvolvida para interpretar estruturas tabulares sem depender de uma ordem fixa de colunas.

O sistema identifica semanticamente campos como datas, valores monetários, percentuais, quantidades, categorias e identificadores, utilizando essas informações para gerar análises, indicadores, gráficos e relatórios PDF.

**Principais recursos:**

- upload de CSV, XLS e XLSX;
- detecção automática de cabeçalho;
- inferência semântica das colunas;
- análise automática com Pandas;
- gráficos com Plotly;
- dashboard com indicadores de qualidade dos dados;
- histórico de uploads e relatórios;
- geração de PDF;
- tema claro e escuro;
- responsividade;
- proteção CSRF e validação de uploads;
- Docker e Gunicorn;
- CI com GitHub Actions;
- 206 testes automatizados aprovados.

**Stack:** Python, Flask, Pandas, Plotly, SQLAlchemy, ReportLab, Bootstrap, Pytest, Ruff, Docker e GitHub Actions.

**Status:** Concluído

**Repositório:**

https://github.com/Ibjunior01/databoard-reports

**Case:**

https://ibermon-portfolio.vercel.app/projetos/databoard-reports.html

---

## Outros cases do catálogo

### Monitor de Milhas

Sistema automatizado em Python para monitoramento de promoções de transferência de pontos, com coleta de fontes públicas, interpretação de oportunidades, regras de negócio, persistência e alertas via Telegram.

O projeto utiliza uma arquitetura modular para separar coleta, parser, cálculos, persistência, sincronização e interface, além de manter o estado operacional entre execuções automatizadas do GitHub Actions.

**Principais recursos:**

- coleta automatizada de fontes públicas;
- filtros de recência;
- interpretação de promoções;
- regras financeiras;
- deduplicação e idempotência;
- persistência em JSON/JSONL;
- escrita segura de estado;
- sincronização entre GitHub e dashboard;
- dashboard em Streamlit;
- tema claro e escuro;
- responsividade;
- alertas via Telegram;
- execução agendada com GitHub Actions;
- CI com Ruff e Pytest;
- 50 testes automatizados.

**Stack:** Python, Streamlit, Pandas, Altair, Requests, Feedparser, Telegram Bot API, Pytest, Ruff e GitHub Actions.

**Status:** Concluído

**Sistema:**

https://monitormilhas.streamlit.app/

**Repositório:**

https://github.com/Ibjunior01/Monitor_Milhas

**Case:**

https://ibermon-portfolio.vercel.app/projetos/monitor-milhas.html

---

### Gestão para Estúdio de Pilates

Sistema desenvolvido para apoiar processos financeiros e operacionais de um estúdio de Pilates, incluindo pagamentos, parcelas, repasses de profissionais, despesas e indicadores.

**Status:** Em desenvolvimento

[Ver case no portfólio](projetos/pilates.html)

---

## Outros projetos

O portfólio também apresenta projetos em desenvolvimento e iniciativas planejadas envolvendo:

- automação com Google Apps Script;
- organização e gestão de estudos;
- integrações entre plataformas;
- análise e gestão de manutenção;
- automações de comunicação;
- dados e indicadores.

Os projetos são identificados de acordo com seu estágio real:

- **Concluído** — implementação principal finalizada;
- **Em desenvolvimento** — projeto funcional ou em construção;
- **Roadmap** — iniciativa planejada, ainda sem case completo.

Nenhum projeto é apresentado como concluído antes de atingir esse estágio.

---

## Tecnologias representadas no portfólio

### Desenvolvimento

- Python
- JavaScript
- TypeScript
- React
- Next.js
- Tailwind CSS
- Motion
- Node.js
- FastAPI
- Flask
- Express
- HTML5
- CSS3

### Bancos de dados e dados

- PostgreSQL
- MySQL
- SQLite
- SQL
- Pandas
- Power BI
- Power Query
- DAX

### Automação e Inteligência Artificial

- Google Apps Script
- Selenium
- Make.com
- n8n
- Google Gemini
- APIs REST
- Webhooks
- Prompt Engineering

### Engenharia e DevOps

- Git
- GitHub
- Docker
- Pytest
- GitHub Actions
- CI/CD
- Cloudflare Workers
- MVC
- Repository Pattern
- Service Layer
---

## Tecnologias do próprio portfólio

| Tecnologia | Aplicação |
|---|---|
| HTML5, CSS3 e JavaScript Vanilla | Estrutura, interface e comportamento |
| GSAP 3.15.0 e ScrollTrigger 3.15.0 | Animação cinematográfica sincronizada com o scroll |
| WebP | Imagens transparentes otimizadas e responsivas |
| WOFF2 | Fontes locais |
| Python e Pillow | Pipeline de processamento gráfico (apenas desenvolvimento) |
| Git, GitHub e Vercel | Versionamento e publicação |

O JavaScript também é utilizado para renderizar e filtrar projetos, compartilhar o header, controlar a navegação e persistir o tema. Não há dependências npm ou etapa de build para executar o site.

## Design System — Organic Engineering

Identidade editorial com referências à engenharia, materiais naturais e precisão mecânica. O tema claro é o padrão; a escolha do visitante é persistida localmente.

| Token visual | Valor |
|---|---|
| Mineral Ivory | `#F4F1E8` |
| Forest | `#263D35` |
| Burnt Copper | `#A84D35` |
| Deep Forest (fundo escuro) | `#182720` |
| Cobre no tema escuro | `#D39473` |

Tipografia: Instrument Serif (títulos), Manrope (interface) e IBM Plex Mono (legendas técnicas). As fontes são hospedadas localmente, em WOFF2. Os tokens de design ficam em `assets/css/variables.css`.

## Hero cinematográfica — The Engineering of Time

Experiência exclusiva da Home: cinco componentes mecânicos se aproximam e giram sobre uma base, culminando na imagem mestre do relógio. A timeline é reversível e acompanha a rolagem vertical. Um indicador de progresso apresenta as etapas Projetar, Construir, Transformar e Resultado.

- `hero.css`: composição, iluminação, moldura, camadas e responsividade.
- `hero-loader.js`: carregamento condicional de imagens e bibliotecas.
- `hero.js`: timeline, ScrollTrigger e narrativa dinâmica.
- Animação ativa em telas com largura mínima de 981px, altura mínima de 700px e sem preferência por movimento reduzido.
- Fallback estático para telas menores, movimento reduzido e ausência das dependências de animação.

## Estratégias de performance

- Carregamento condicional das seis camadas adicionais e das bibliotecas de animação.
- Imagem mestre com `srcset` e `sizes`: versões de 480, 800 e 1254 pixels.
- Fontes WOFF2 locais com preload seletivo na Home e `font-display: swap`.
- Imagens da Hero em WebP; PNGs originais da Hero mantidos fora do Git.
- Capas dos projetos com carregamento lazy, decodificação assíncrona e proporção reservada de 4:3; capturas em WebP ou PNG.
- Sem framework frontend ou ferramentas de build obrigatórias.

O pipeline de geração dos recursos gráficos é documentado em [scripts/README.md](scripts/README.md).

---

## Estrutura do projeto

Estrutura parcial, destacando os módulos do redesign:

```text
portfolio/
├── index.html
├── README.md
├── .gitignore
├── robots.txt
├── sitemap.xml
├── favicon.svg
├── favicon.ico
├── assets/
│   ├── css/
│   │   ├── variables.css
│   │   ├── reset.css
│   │   ├── base.css
│   │   ├── fonts.css
│   │   ├── components.css
│   │   ├── layout.css
│   │   ├── responsive.css
│   │   ├── hero.css
│   │   ├── projects-page.css
│   │   ├── case-study.css
│   │   ├── solutions-page.css
│   │   └── about-page.css
│   ├── js/
│   │   ├── theme-init.js
│   │   ├── header.js
│   │   ├── main.js
│   │   ├── navigation.js
│   │   ├── project-data.js
│   │   ├── project-card.js
│   │   ├── projects.js
│   │   ├── projects-page.js
│   │   ├── hero-loader.js
│   │   └── hero.js
│   ├── fonts/
│   │   ├── instrument-serif/
│   │   ├── manrope/
│   │   └── ibm-plex-mono/
│   ├── images/
│   │   ├── hero/
│   │   ├── og/
│   │   └── projects/
│   │       ├── serviceflow/
│   │       ├── instituto-pilates/
│   │       ├── agente-ia-instagram/
│   │       ├── databoard-reports/
│   │       └── monitor-milhas/
│   └── vendor/
│       └── gsap/
├── scripts/
│   ├── README.md
│   ├── migrate_theme.py
│   ├── optimize_hero.py
│   ├── clean_watch_balance.py
│   ├── optimize_hero_responsive.py
│   └── preview_hero.py
├── projetos/
│   ├── index.html
│   ├── serviceflow.html
│   ├── instituto-pilates.html
│   ├── agente-ia-instagram.html
│   ├── databoard-reports.html
│   ├── monitor-milhas.html
│   ├── pilates.html
│   └── gestao-estudos.html
├── solucoes/
│   └── index.html
└── sobre/
    └── index.html
```

---

## Arquitetura do catálogo de projetos

Os dados utilizados pelos cards estão centralizados em:

```text
assets/js/project-data.js
```

Cada projeto possui informações como:

```javascript
{
  id: "nome-do-projeto",
  name: "Nome do Projeto",
  category: "Categoria",
  type: "Tipo",
  status: "CONCLUÍDO",
  statusKey: "concluido",
  statusClass: "status-concluido",
  problem: "Problema que o projeto resolve.",
  stack: [
    "Tecnologia 1",
    "Tecnologia 2"
  ],
  slug: "nome-do-projeto.html",
  image: "assets/images/projects/nome-do-projeto/cover.webp",
  imageAlt: "Descrição da captura",
  liveUrl: "https://example.com/",
  featured: true
}
```

Essa abordagem evita duplicação dos dados entre a Home e a página de projetos.

| Módulo | Responsabilidade |
|---|---|
| `project-data.js` | Catálogo centralizado |
| `project-card.js` | Componente compartilhado `createProjectCard()` |
| `projects.js` | Seleção e renderização dos destaques |
| `projects-page.js` | Filtros, renderização do catálogo e contador |

O componente recebe `basePath` e `headingTag` para preservar os caminhos relativos e a hierarquia semântica de cada página. Os scripts são carregados na ordem: dados, componente compartilhado, renderizador.

Os campos `image`, `imageAlt` e `liveUrl` são opcionais; quando houver imagem, informe uma descrição adequada. O caminho da imagem é relativo à raiz do portfólio. Os links externos abrem em nova aba com `rel="noopener noreferrer"`.

O catálogo contém 10 projetos: 5 concluídos/publicados, 3 em desenvolvimento e 2 em roadmap. A Home apresenta quatro destaques em grid de duas colunas no desktop e uma no mobile, conforme os breakpoints existentes.

---

## Como adicionar um novo projeto

A estrutura foi preparada para que novos projetos possam ser adicionados sem modificar a arquitetura principal do site.

### 1. Cadastrar o projeto

Editar:

```text
assets/js/project-data.js
```

Adicionar um novo objeto ao array de projetos.

### 2. Definir o estágio

Utilizar um dos estados existentes:

```javascript
statusKey: "concluido"
```

```javascript
statusKey: "desenvolvimento"
```

ou:

```javascript
statusKey: "roadmap"
```

### 3. Criar o case

Quando houver conteúdo suficiente para apresentação, criar:

```text
projetos/nome-do-projeto.html
```

e informar o arquivo no campo:

```javascript
slug: "nome-do-projeto.html"
```

Projetos sem case devem utilizar:

```javascript
slug: null
```

### 4. Definir destaque na Home

Para exibir o projeto entre os principais:

```javascript
featured: true
```

Caso contrário:

```javascript
featured: false
```

### 5. Adicionar imagens

Quando necessário:

```text
assets/images/projects/nome-do-projeto/
```

Cadastre `image` e `imageAlt` no objeto do projeto e, quando existir um ambiente público, `liveUrl`. Utilize capturas reais ou diagramas identificados como arquitetura, preferencialmente em WebP. A substituição de uma capa pelo mesmo nome não exige alteração do componente; revise o texto alternativo se o conteúdo mudar.

### 6. Atualizar SEO e validar

Inclua a URL canônica do novo case no `sitemap.xml`, confira metadados e valide links, filtros, contador, imagens, temas, responsividade e console antes de publicar.

---

## Princípios do projeto

O desenvolvimento do portfólio segue alguns princípios:

1. apresentar apenas funcionalidades e tecnologias realmente implementadas;

2. diferenciar claramente projetos concluídos, em desenvolvimento e planejados;

3. explicar problemas e decisões, não apenas listar stacks;

4. manter arquitetura proporcional ao tamanho da aplicação;

5. evitar dependências sem justificativa técnica;

6. priorizar legibilidade, acessibilidade e responsividade;

7. permitir evolução incremental sem necessidade de reconstruir o site.

---

## Interface e experiência

O portfólio possui:

- layout responsivo;
- tema claro e escuro;
- persistência da preferência de tema;
- navegação compartilhada;
- HTML semântico;
- navegação por teclado;
- skip link;
- atributos ARIA em componentes relevantes;
- suporte a `prefers-reduced-motion`;
- filtros de projetos por estágio;
- páginas individuais de cases;
- Hero cinematográfica exclusiva da Home;
- fallback estático e carregamento condicional;
- imagens responsivas e tipografia local.
---

## Executando localmente

Não há instalação de dependências para visualizar o site.

```bash
git clone https://github.com/Ibjunior01/portfolio.git
cd portfolio
python3 -m http.server 5500 --bind 127.0.0.1
```

Acesse [http://localhost:5500](http://localhost:5500). Também é possível usar Live Server no VS Code. Para trabalhar no redesign, selecione a branch `redesign/portfolio-v2` quando estiver disponível no repositório local.

### Processamento de imagens (opcional)

O ambiente virtual é necessário apenas para os scripts que utilizam Pillow. Consulte [scripts/README.md](scripts/README.md) para requisitos, sequência de processamento e instruções de backup dos PNGs originais.

## Dependências e licenças

- Instrument Serif, Manrope e IBM Plex Mono: licenças OFL incluídas nos respectivos diretórios em `assets/fonts/`.
- GSAP e ScrollTrigger 3.15.0: consulte [assets/vendor/gsap/README.md](assets/vendor/gsap/README.md) e os termos oficiais da GreenSock.

Os avisos originais de copyright das dependências devem ser preservados.

---

## Publicação

O portfólio está publicado na Vercel:

**Produção:**

[https://ibermon-portfolio.vercel.app/](https://ibermon-portfolio.vercel.app/)

O deploy está integrado ao GitHub. Novos commits enviados para a branch `main` geram automaticamente uma nova versão de produção. O redesign permanece na branch `redesign/portfolio-v2` até a aprovação da publicação.

A versão publicada possui:

- HTTPS;
- deploy contínuo via GitHub;
- URLs canônicas;
- Open Graph;
- Twitter Cards;
- dados estruturados Schema.org;
- `robots.txt`;
- `sitemap.xml`;
- imagem de compartilhamento social;
- auditoria Lighthouse.
---

## Qualidade

### Histórico da versão publicada

A documentação anterior registra uma auditoria Lighthouse em produção com 100 pontos em Performance, Accessibility, Best Practices e SEO. Esses resultados são históricos e não representam a versão 2.0.

### Redesign 2.0 — auditorias locais

| Métrica | Inicial desktop | Inicial mobile | Após carregamento condicional desktop | Após carregamento condicional mobile | Última medição desktop | Última medição mobile |
|---|---:|---:|---:|---:|---:|---:|
| Performance | 93 | 55 | 98 | 84 | 80 | 87 |
| Accessibility | 95 | 95 | 95 | 95 | 95 | 95 |
| Best Practices | 100 | 100 | 100 | 100 | 100 | 100 |
| SEO | 100 | 100 | 100 | 100 | 100 | 100 |
| LCP (s) | 1,6 | 8,8 | 1,0 | 4,2 | 1,7 | 3,6 |
| TBT (ms) | 0 | 740 | 0 | 40 | 70 | 150 |

A última medição inclui imagens responsivas e fontes locais. Os resultados são laboratoriais, sujeitos à variabilidade do equipamento; não constituem garantia de performance em produção. A auditoria de consistência em outro computador e a avaliação na Vercel permanecem pendentes.

Metas internas: Performance desktop ≥ 95, mobile ≥ 90; Accessibility, Best Practices e SEO = 100; LCP ≤ 2,5 s, CLS ≤ 0,1 e TBT ≤ 200 ms. A nota Lighthouse não substitui a avaliação manual de acessibilidade.

Foram realizados testes funcionais de animação, narrativa, temas, responsividade, carregamento condicional, imagens responsivas e navegação por teclado. A auditoria completa de acessibilidade, movimento reduzido e fluidez ainda requer validação final.

---

### Integração do Instituto Pilates — testes locais

Os testes funcionais 26 a 33 foram realizados no ambiente local, abrangendo o novo case, catálogo, grid, componente compartilhado, imagens, links, filtros, temas e responsividade. A validação integrada final (Teste 33) registrou 13 de 13 verificações aprovadas. Esses resultados não substituem uma nova auditoria Lighthouse.

## Próximas evoluções

A versão 2.0 (Organic Engineering e Hero cinematográfica) foi publicada na branch `main`, no commit `12bab5d`. A integração do Instituto Pilates e a evolução dos cards foram validadas localmente; sua publicação é a próxima entrega.

| Entrega | Status |
|---|---|
| Design System e Hero cinematográfica | Publicados |
| Instituto Pilates e componente compartilhado de cards | Validados localmente |
| Capas definitivas do Agente de IA e DataBoard Reports | Pendentes; diagramas provisórios disponíveis |
| Auditoria visual das demais páginas | Pendente |
| Auditoria final de performance e acessibilidade em produção | Pendente |

A inclusão de novos projetos, vídeos, imagens e atualizações dos cases continuará de forma incremental.

---

## Contato

**GitHub:** [github.com/Ibjunior01](https://github.com/Ibjunior01)

**LinkedIn:** [linkedin.com/in/ibermonjunior](https://linkedin.com/in/ibermonjunior)

---

## Autor

Desenvolvido por **Ibermon Junior**.

Desenvolvimento Full Stack • APIs • Automação • Inteligência Artificial • Dados
