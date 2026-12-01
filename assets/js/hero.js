
/* ==================================================
   IBERMON — THE ENGINEERING OF TIME
   Cinematic Animation Engine v1.0
   ================================================== */

(() => {
  "use strict";


  // ==================================================
  // 01. VALIDAR DEPENDÊNCIAS
  // ==================================================

  if (!window.gsap || !window.ScrollTrigger) {

    console.warn(
      "[Ibermon Hero] Dependências indisponíveis."
    );

    return;
  }

  gsap.registerPlugin(ScrollTrigger);


  // ==================================================
  // 02. ELEMENTOS
  // ==================================================

  const hero = document.querySelector(
    ".cinematic-hero"
  );

  const assembly = document.querySelector(
    "#watch-assembly"
  );

  const base = document.querySelector(
    ".watch-base"
  );

  const master = document.querySelector(
    ".watch-master"
  );

  const pieces = gsap.utils.toArray(
    ".watch-component"
  );

  const header = document.querySelector(
    ".site-header"
  );
  const phaseElement = document.querySelector(
    "#assembly-phase"
  );

  const percentageElement = document.querySelector(
    "#assembly-percentage"
  );

  const progressFill = document.querySelector(
    "#assembly-progress-fill"
  );

  const narrativeElement = document.querySelector(
    "#assembly-narrative"
  );

  if (
    !hero ||
    !assembly ||
    !base ||
    !master ||
    pieces.length !== 5
  ) {

    console.warn(
      "[Ibermon Hero] Estrutura incompleta."
    );

    return;
  }


  // ==================================================
  // 03. CONFIGURAÇÃO DAS PEÇAS
  // ==================================================

  const configuration = [
  {
    selector: ".watch-gear-01",
    x: -0.22,
    y: -0.20,
    rotation: -140,
    scale: 0.92,
    delay: 0.10
  },
  {
    selector: ".watch-gear-02",
    x: 0.22,
    y: -0.18,
    rotation: 110,
    scale: 0.90,
    delay: 0.18
  },
  {
    selector: ".watch-gear-03",
    x: 0.23,
    y: 0.12,
    rotation: -150,
    scale: 0.92,
    delay: 0.28
  },
  {
    selector: ".watch-gear-04",
    x: 0.02,
    y: -0.10,
    rotation: 180,
    scale: 0.88,
    delay: 0.04
  },
  {
    selector: ".watch-balance",
    x: -0.18,
    y: 0.15,
    rotation: 75,
    scale: 0.85,
    delay: 0.38
  }
];

  // ==================================================
  // CONFIGURAÇÃO DA NARRATIVA
  // ==================================================

  const narrativeStages = [
    {
      threshold: 0,
      phase: "01 / 04 — PROJETAR",
      description:
        "Compreender o problema antes de construir."
    },
    {
      threshold: 0.22,
      phase: "02 / 04 — CONSTRUIR",
      description:
        "Integrar tecnologias e processos."
    },
    {
      threshold: 0.68,
      phase: "03 / 04 — TRANSFORMAR",
      description:
        "Transformar complexidade em soluções."
    },
    {
      threshold: 0.91,
      phase: "04 / 04 — RESULTADO",
      description:
        "Engenharia aplicada a problemas reais."
    }
  ];

  let currentStage = -1;
  let currentPercentage = -1;

  function updateNarrative(progress) {

    if (
      !phaseElement ||
      !percentageElement ||
      !progressFill ||
      !narrativeElement
    ) {
      return;
    }

    const percentage = Math.round(
      progress * 100
    );

    // Atualizar percentual somente quando necessário.

    if (percentage !== currentPercentage) {

      percentageElement.textContent =
        String(percentage).padStart(2, "0") + "%";

      currentPercentage = percentage;

    }

    // Atualizar a barra de progresso.

    progressFill.style.transform =
      `scaleX(${progress})`;

    // Identificar a etapa atual.

    let stageIndex = 0;

    narrativeStages.forEach((stage, index) => {

      if (progress >= stage.threshold) {
        stageIndex = index;
      }

    });

    // Evitar atualizações repetidas do texto.

    if (stageIndex !== currentStage) {

      const stage = narrativeStages[stageIndex];

      phaseElement.textContent = stage.phase;

      narrativeElement.textContent =
        stage.description;

      currentStage = stageIndex;

    }

  }


  // ==================================================
  // 04. CONFIGURAÇÃO RESPONSIVA
  // ==================================================

  const media = gsap.matchMedia();

  media.add(
    {
      desktop: "(min-width: 981px)",
      tallScreen: "(min-height: 700px)",
      reducedMotion:
        "(prefers-reduced-motion: reduce)",
      smallScreen: "(max-width: 980px)",
      shortScreen: "(max-height: 699px)"
    },

    (context) => {

      const {
        desktop,
        tallScreen,
        reducedMotion
      } = context.conditions;


      // ----------------------------------------------
      // Fallback estático
      // ----------------------------------------------

      if (
        !desktop ||
        !tallScreen ||
        reducedMotion
      ) {

        hero.classList.remove("is-animated");

        return;
      }

  // ==============================================
  // 05. ATIVAR EXPERIÊNCIA
  // ==============================================

    hero.classList.add("is-animated");

    gsap.set(base, {
      opacity: 1
    });

    gsap.set(master, {
      opacity: 0
    });

    gsap.set(pieces, {
      xPercent: -50,
      yPercent: -50,
      opacity: 1,
      transformOrigin: "50% 50%"
    });


    // ==============================================
    // 06. TIMELINE PRINCIPAL
    // ==============================================

    const timeline = gsap.timeline({
      defaults: {
        ease: "power2.inOut"
      },

      scrollTrigger: {
        id: "ibermon-hero",

        trigger: hero,

        start: () => {
          const headerHeight =
            header?.offsetHeight || 0;

          return `top top+=${headerHeight}`;
        },

        end: () =>
          `+=${window.innerHeight * 1.5}`,

        pin: true,

        pinSpacing: true,

        scrub: 0.8,

        anticipatePin: 1,

        invalidateOnRefresh: true,

        markers: false
      }
    });


      // ==============================================
      // 07. MOVIMENTAR A BASE
      // ==============================================

      timeline.fromTo(
        base,

        {
          scale: 0.87,
          rotation: -5
        },

        {
          scale: 1,
          rotation: 0,
          duration: 0.75
        },

        0
      );


      // ==============================================
      // 08. MONTAGEM DAS ENGRENAGENS
      // ==============================================

      configuration.forEach((config) => {

        const piece = assembly.querySelector(
          config.selector
        );

        if (!piece) return;

        timeline.fromTo(
          piece,

          {
            x: () =>
              assembly.clientWidth * config.x,

            y: () =>
              assembly.clientHeight * config.y,

            rotation: config.rotation,

            scale: config.scale
          },

          {
            x: 0,

            y: 0,

            rotation: 0,

            scale: 1,

            duration: 0.65,

            ease: "power2.inOut"
          },

          config.delay
        );

      });


      // ==================================================
        // 09. TRANSIÇÃO PARA IMAGEM MESTRE
        // ==================================================

        timeline.to(
        master,
        {
            opacity: 1,
            duration: 0.35,
            ease: "sine.inOut"
        },
        1.06
        );

        timeline.set(
        [base, ...pieces],
        {
            opacity: 0
        },
        1.41
        );


      // ==============================================
      // 10. PAUSA VISUAL NO RESULTADO
      // ==============================================

      const hold = {
        value: 0
      };

      timeline.to(
        hold,

        {
          value: 1,

          duration: 0.15,

          ease: "none"
        },

        1.41
      );

      // ==================================================
      // 10.1 SINCRONIZAÇÃO DA NARRATIVA
      // ==================================================

      currentStage = -1;
      currentPercentage = -1;

      timeline.eventCallback("onUpdate", () => {

        updateNarrative(
          timeline.progress()
        );

      });

      updateNarrative(
        timeline.progress()
      );


      // ==============================================
      // 11. LIMPEZA RESPONSIVA
      // ==============================================

      return () => {

        hero.classList.remove(
          "is-animated"
        );

      };

    }
  );


  // ==================================================
  // 12. RECALCULAR APÓS CARREGAMENTO
  // ==================================================

  if (document.fonts?.ready) {

    document.fonts.ready.then(() => {

      ScrollTrigger.refresh();

    });

  }

  if (document.readyState === "complete") {

    ScrollTrigger.refresh();

  } else {

    window.addEventListener(
      "load",
      () => ScrollTrigger.refresh(),
      { once: true }
    );

  }


  // ==================================================
  // 13. DIAGNÓSTICO
  // ==================================================

  console.info(
    "[Ibermon Hero] Cinematic Animation Ready."
  );

})();
