
/* ==================================================
   IBERMON — HERO RESOURCE LOADER
   Conditional Animation Loading
   ================================================== */

(() => {
  "use strict";


  // 01. Elementos

  const hero = document.querySelector(
    ".cinematic-hero"
  );

  const assembly = document.querySelector(
    "#watch-assembly"
  );

  const template = document.querySelector(
    "#watch-animation-assets"
  );

  const master = document.querySelector(
    ".watch-master"
  );

  if (
    !hero ||
    !assembly ||
    !template ||
    !master
  ) return;


  // 02. Compatibilidade com a animação

  const media = window.matchMedia(
    "(min-width: 981px) and " +
    "(min-height: 700px) and " +
    "(prefers-reduced-motion: no-preference)"
  );

  let loading = false;
  let loaded = false;


  // 03. Carregar scripts sob demanda

  function loadScript(src) {

    return new Promise((resolve, reject) => {

      const script = document.createElement(
        "script"
      );

      script.src = src;

      script.onload = resolve;

      script.onerror = () => {

        script.remove();

        reject(
          new Error(`Falha ao carregar ${src}`)
        );

      };

      document.head.appendChild(script);

    });

  }


  // 04. Carregar recursos da animação

  async function initializeAnimation() {

    if (
      !media.matches ||
      loading ||
      loaded
    ) return;

    loading = true;

    try {

      // Inserir as imagens no DOM.

      assembly.insertBefore(
        template.content.cloneNode(true),
        master
      );


      const layers = assembly.querySelectorAll(
        ".watch-base, .watch-component"
      );


      // Aguardar a decodificação das imagens.

      await Promise.all(
        [...layers, master].map(
          image => image.decode()
        )
      );


      // Carregar as dependências na ordem correta.

      if (!window.gsap) {

        await loadScript(
          "assets/vendor/gsap/gsap.min.js"
        );

      }

      if (!window.ScrollTrigger) {

        await loadScript(
          "assets/vendor/gsap/ScrollTrigger.min.js"
        );

      }


      // Inicializar o motor existente.

      await loadScript(
        "assets/js/hero.js"
      );

      loaded = true;

      template.remove();

      console.info(
        "[Ibermon Loader] Animation assets loaded."
      );

    } catch (error) {

      hero.classList.remove("is-animated");

      assembly.querySelectorAll(
        ".watch-base, .watch-component"
      ).forEach(layer => layer.remove());

      console.warn(
        "[Ibermon Loader] Static fallback.",
        error
      );

    } finally {

      loading = false;

    }

  }


  // 05. Monitorar mudanças de resolução

  media.addEventListener(
    "change",
    initializeAnimation
  );


  // 06. Inicialização

  if (media.matches) {

    initializeAnimation();

  } else {

    console.info(
      "[Ibermon Loader] Static experience."
    );

  }

})();
