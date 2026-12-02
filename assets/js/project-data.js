const portfolioProjects = [
  
  // 01 — PRINCIPAL FULL STACK
  {
  id: "serviceflow",

  name: "ServiceFlow",

  category: "Desenvolvimento",

  type: "SaaS B2B • Full Stack",

  status: "MVP CONCLUÍDO",

  statusKey: "concluido",

  statusClass: "status-concluido",

  problem:
    "Centralizar clientes, técnicos e ordens de serviço de pequenas empresas prestadoras de serviços em uma plataforma SaaS multi-tenant.",

  stack: [
    "FastAPI",
    "React",
    "TypeScript",
    "PostgreSQL",
    "SQLAlchemy",
    "Docker"
  ],

  slug: "serviceflow.html",

  image: "assets/images/projects/serviceflow/dashboard.png",

  imageAlt: "Dashboard operacional e financeiro do ServiceFlow",

  liveUrl: "https://serviceflow-liard.vercel.app/",

  featured: true
  },

 // 02 — WEBSITE INSTITUCIONAL — INSTITUTO PILATES
  {
    id: "instituto-pilates",

    name: "Instituto Pilates por Lívia Lavor",

    category: "Desenvolvimento",

    type: "Website Institucional • Frontend",

    status: "PUBLICADO",

    statusKey: "concluido",

    statusClass: "status-concluido",

    problem:
      "Organizar a presença digital de duas unidades de Pilates, apresentando serviços, profissionais e treinamentos em um website responsivo, com SEO local e canais de agendamento.",

    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
      "Cloudflare"
    ],

    slug: "instituto-pilates.html",

    image: "assets/images/projects/instituto-pilates/home-desktop.webp",

    imageAlt: "Página inicial do website Instituto Pilates por Lívia Lavor",

    liveUrl: "https://www.institutopilateslivia.com.br/",

    featured: true
  },

 // 03— IA E AUTOMAÇÃO
  {
  id: "agente-ia-instagram",

  name: "Agente de IA para Instagram",

  category: "Automação",

  type: "IA • Automação • API",

  status: "CONCLUÍDO",

  statusKey: "concluido",

  statusClass: "status-concluido",

  problem:
    "Automatizar o atendimento e a qualificação de leads do Instagram com respostas contextuais, memória por usuário e integração entre automação e inteligência artificial.",

  stack: [
    "Python",
    "Flask",
    "Google Gemini",
    "Make.com",
    "Docker",
    "Pytest"
  ],

  slug: "monitor-milhas.html",

  image: "assets/images/projects/monitor-milhas/cover.webp",

  imageAlt: "Dashboard e simulador comparativo do Monitor de Milhas",

  liveUrl: "https://monitormilhas.streamlit.app/",

  featured: true
  },

// 04 — DataBoard → Dados + Flask + Engenharia de Software
{
  id: "databoard-reports",

  name: "DataBoard Reports",

  category: "Dados",

  type: "Dados • Full Stack • Automação",

  status: "CONCLUÍDO",

  statusKey: "concluido",

  statusClass: "status-concluido",

  problem:
    "Transformar arquivos CSV e Excel em análises, indicadores, gráficos e relatórios sem exigir uma ordem fixa de colunas ou um schema pré-definido.",

  stack: [
    "Python",
    "Flask",
    "Pandas",
    "Plotly",
    "SQLAlchemy",
    "Docker"
  ],

  slug: "databoard-reports.html",

  image: "assets/images/projects/databoard-reports/cover.webp",

  imageAlt: "Arquitetura técnica do DataBoard Reports",

  featured: true
},

// 05 — Monitor milhas
{
  id: "monitor-milhas",

  name: "Monitor de Milhas",

  category: "Automação",

  type: "Automação • Dados • Integrações",

  status: "CONCLUÍDO",

  statusKey: "concluido",

  statusClass: "status-concluido",

  problem:
    "Monitorar automaticamente promoções de transferência de pontos, avaliar oportunidades com regras de negócio e manter o dashboard sincronizado com o estado real do monitor.",

  stack: [
    "Python",
    "Streamlit",
    "Pandas",
    "GitHub Actions",
    "Telegram",
    "Pytest"
  ],

  slug: "monitor-milhas.html",

  image: "assets/images/projects/monitor-milhas/cover.webp",

  imageAlt: "Dashboard e simulador comparativo do Monitor de Milhas",

  liveUrl: "https://monitormilhas.streamlit.app/",

  featured: false
},

// 06 — SISTEMA OPERACIONAL / FINANCEIRO
  {
    id: "pilates",
    name: "Gestão para Estúdio de Pilates",
    category: "Sistemas",
    type: "Sistema de Gestão • B2B",
    status: "EM DESENVOLVIMENTO",
    statusKey: "desenvolvimento",
    statusClass: "status-desenvolvimento",

    problem:
      "Organizar pagamentos, parcelamentos, repasses, unidades e controles financeiros de uma operação com múltiplas unidades.",

    stack: [
      "Apps Script",
      "Google Sheets",
      "HTML",
      "JavaScript"
    ],

    slug: "pilates.html",

    featured: false
  },

// 07 — AUTOMAÇÃO GOOGLE WORKSPACE
  {
    id: "gestao-estudos",
    name: "Sistema de Gestão de Estudos",
    category: "Automação",
    type: "Google Workspace • Automação",
    status: "EM DESENVOLVIMENTO",
    statusKey: "desenvolvimento",
    statusClass: "status-desenvolvimento",

    problem:
      "Centralizar planejamento, registros de estudo, revisões e indicadores em um fluxo integrado.",

    stack: [
      "Apps Script",
      "Google Sheets",
      "HTML",
      "JavaScript"
    ],

    slug: "gestao-estudos.html",

    featured: false
  },


// 08 — EM DESENVOLVIMENTO
  {
    id: "whatsapp-scheduler",
    name: "WhatsApp Scheduler Pro",
    category: "Desenvolvimento",
    type: "Python • Aplicação Desktop",
    status: "EM DESENVOLVIMENTO",
    statusKey: "desenvolvimento",
    statusClass: "status-desenvolvimento",

    problem:
      "Organizar contatos, agendamentos e o processamento de mensagens em uma única aplicação.",

    stack: [
      "Python",
      "SQLite",
      "CustomTkinter",
      "MVC"
    ],

    //slug: "whatsapp-scheduler.html",
      slug: null,

    featured: false
  },

// 09 Manutenção

  {
    id: "manutencao",
    name: "Análise e Gestão de Manutenção",
    category: "Dados",
    type: "Manutenção • Dados • BI",
    status: "ROADMAP",
    statusKey: "roadmap",
    statusClass: "status-roadmap",

    problem:
      "Transformar dados de manutenção, falhas, equipamentos e ordens de serviço em indicadores para acompanhamento operacional.",

    stack: [
      "Python",
      "SQL",
      "Power BI",
      "DAX"
    ],

    slug: null,

    featured: false
  },

  {
    id: "integration-hub",
    name: "Integration Hub",
    category: "Integrações",
    type: "APIs • Backend • Integrações",
    status: "ROADMAP",
    statusKey: "roadmap",
    statusClass: "status-roadmap",

    problem:
      "Criar uma camada confiável para receber, validar, processar e sincronizar informações entre sistemas diferentes.",

    stack: [
      "Python",
      "REST API",
      "JSON",
      "SQL"
    ],

    slug: null,

    featured: false
  },


];