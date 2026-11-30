
/* ==================================================
   IBERMON — MAIN INTERACTIONS
   ================================================== */

const themeToggle = document.querySelector("#theme-toggle");

const themeColorMeta = document.querySelector(
  'meta[name="theme-color"]'
);

const THEME_STORAGE_KEY = "portfolio-theme";

const THEME_COLORS = {
  light: "#F4F1E8",
  dark: "#182720"
};

/* 01. Tema atual */

function getCurrentTheme() {
  const theme =
    document.documentElement.getAttribute("data-theme");

  return theme === "dark" ? "dark" : "light";
}

/* 02. Atualizar botão */

function updateThemeButton(theme) {
  if (!themeToggle) return;

  const isDark = theme === "dark";

  const label = isDark
    ? "Ativar tema claro"
    : "Ativar tema escuro";

  themeToggle.setAttribute("aria-label", label);
  themeToggle.setAttribute("title", label);
}

/* 03. Cor do navegador */

function updateBrowserThemeColor(theme) {
  if (!themeColorMeta) return;

  themeColorMeta.setAttribute(
    "content",
    THEME_COLORS[theme] || THEME_COLORS.light
  );
}

/* 04. Aplicar tema */

function setTheme(theme) {
  const nextTheme = theme === "dark"
    ? "dark"
    : "light";

  document.documentElement.setAttribute(
    "data-theme",
    nextTheme
  );

  try {
    localStorage.setItem(
      THEME_STORAGE_KEY,
      nextTheme
    );
  } catch {
    // A alternância continua funcionando mesmo
    // sem acesso ao armazenamento local.
  }

  updateThemeButton(nextTheme);
  updateBrowserThemeColor(nextTheme);
}

/* 05. Inicialização */

const initialTheme = getCurrentTheme();

updateThemeButton(initialTheme);
updateBrowserThemeColor(initialTheme);

/* 06. Evento de alternância */

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const currentTheme = getCurrentTheme();

    const nextTheme = currentTheme === "dark"
      ? "light"
      : "dark";

    setTheme(nextTheme);
  });
}
