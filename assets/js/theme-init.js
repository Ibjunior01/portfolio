/* ==================================================
   IBERMON — THEME INITIALIZATION
   ================================================== */

(() => {
  const STORAGE_KEY = "portfolio-theme";
  const DEFAULT_THEME = "light";

  let theme = DEFAULT_THEME;

  try {
    const savedTheme = localStorage.getItem(STORAGE_KEY);

    if (savedTheme === "light" || savedTheme === "dark") {
      theme = savedTheme;
    }
  } catch {
    // Mantém o tema claro se o armazenamento
    // local estiver indisponível.
  }

  document.documentElement.setAttribute(
    "data-theme",
    theme
  );

  const themeColorMeta = document.querySelector(
    'meta[name="theme-color"]'
  );

  if (themeColorMeta) {
    themeColorMeta.setAttribute(
      "content",
      theme === "dark" ? "#182720" : "#F4F1E8"
    );
  }
})();