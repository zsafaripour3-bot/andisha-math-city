
"use strict";

/* =====================================================
   ANDISHA MOBILE POLISH V1
   Festival Edition - Responsive Layout
   Visual only - Preserves game logic
   ===================================================== */

(function () {
  if (window.__ANDISHA_MOBILE_POLISH_V1__) return;

  window.__ANDISHA_MOBILE_POLISH_V1__ = true;

  const style = document.createElement("style");
  style.id = "andisha-mobile-polish-v1-style";

  style.textContent = `

  /* =================================
     MOBILE BASE
  ================================= */

  @media (max-width: 600px) {

    #andisha-fantasy-world {
      padding: 10px 8px 28px !important;
      overflow-x: hidden !important;
    }

    #andisha-fantasy-world,
    #andisha-fantasy-world * {
      box-sizing: border-box;
    }

    #andisha-fantasy-world .fw40-header {
      margin: 5px auto 12px;
    }

    #andisha-fantasy-world .fw40-title {
      font-size: clamp(23px, 6vw, 30px);
      line-height: 1.6;
    }

    #andisha-fantasy-world .fw40-subtitle {
      font-size: 12px;
      line-height: 1.8;
    }

    /* =================================
       ISLAND
    ================================= */

    #andisha-fantasy-world .fw40-island-wrap {
      padding: 16px 5px 22px;
    }

    #andisha-fantasy-world .fw40-island {
      padding: 20px 10px 24px;
      border-radius: 27px;
    }

    /* =================================
       BUILDINGS
    ================================= */

    #andisha-fantasy-world .fw40-buildings {
      grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
      gap: 17px 10px !important;
      width: 100%;
    }

    #andisha-fantasy-world .fw40-building {
      min-width: 0;
      min-height: 170px;
      padding: 13px 6px 12px;
      border-radius: 19px;
      overflow: visible;
    }

    #andisha-fantasy-world .fw40-building-icon {
      width: 64px;
      height: 64px;
      margin: 7px auto 9px;
      border-radius: 21px;
      font-size: 36px;
    }

    #andisha-fantasy-world .fw40-building strong {
      font-size: 12px;
      line-height: 1.8;
    }

    #andisha-fantasy-world .fw40-building small {
      font-size: 9px;
      line-height: 1.7;
    }

    #andisha-fantasy-world .fw40-status {
      margin-top: 7px;
      padding: 5px 7px;
      font-size: 9px;
      line-height: 1.6;
    }

    /* =================================
       FINAL TOWER
    ================================= */

    #andisha-fantasy-world .fw40-building.final {
      grid-column: 1 / -1 !important;
      min-height: 165px;
      margin-top: 2px;
      padding: 14px 10px;
    }

    #andisha-fantasy-world .fw40-building.final .fw40-building-icon {
      width: 70px;
      height: 70px;
      font-size: 40px;
    }

    /* =================================
       HERO CHARACTER
    ================================= */

    #andisha-city-hero-v51 {
      width: 78px !important;
      height: 84px !important;
      z-index: 20;
    }

    #andisha-city-hero-v51 .andisha-andi-image-v65 {
      width: 72px;
      height: 78px;
      object-fit: contain;
    }

    /* =================================
       MOVEMENT CONTROLS
    ================================= */

    #andisha-city-controls-v51 {
      position: relative !important;
      width: max-content !important;
      margin: 9px auto 7px !important;
      grid-template-columns: repeat(3, 42px) !important;
      grid-template-rows: repeat(2, 42px) !important;
      gap: 5px !important;
      z-index: 30;
    }

    #andisha-city-controls-v51 button {
      width: 42px !important;
      height: 42px !important;
      min-width: 42px !important;
      min-height: 42px !important;
      border-radius: 12px;
      font-size: 18px;
    }

    /* =================================
       CUSTOMIZER
    ================================= */

    #andisha-v63-customizer {
      width: 100% !important;
      max-width: 420px !important;
      margin: 10px auto !important;
    }

    #andisha-v63-toggle {
      min-height: 48px;
      padding: 9px 10px;
      font-size: 12px;
    }

    #andisha-v63-options {
      padding: 10px;
    }

    /* =================================
       FOOTER AND RETURN BUTTON
    ================================= */

    #andisha-fantasy-world .fw40-footer {
      margin: 17px auto 12px;
      padding: 0 8px;
      font-size: 11px;
      line-height: 2;
    }

    #andisha-fantasy-world .fw40-close {
      display: block;
      width: min(100%, 290px);
      min-height: 48px;
      margin: 14px auto 10px;
      padding: 11px 15px;
      font-size: 12px;
    }

    #andisha-fantasy-world .fw40-toast {
      bottom: 18px;
      max-width: calc(100vw - 28px);
    }

  }

  /* =================================
     SMALL PHONES
  ================================= */

  @media (max-width: 380px) {

    #andisha-fantasy-world .fw40-island {
      padding-left: 8px;
      padding-right: 8px;
    }

    #andisha-fantasy-world .fw40-buildings {
      gap: 15px 8px !important;
    }

    #andisha-fantasy-world .fw40-building {
      min-height: 158px;
      padding: 11px 4px;
    }

    #andisha-fantasy-world .fw40-building-icon {
      width: 57px;
      height: 57px;
      font-size: 32px;
    }

    #andisha-city-controls-v51 {
      grid-template-columns: repeat(3, 40px) !important;
      grid-template-rows: repeat(2, 40px) !important;
    }

    #andisha-city-controls-v51 button {
      width: 40px !important;
      height: 40px !important;
      min-width: 40px !important;
      min-height: 40px !important;
    }

  }

  /* =================================
     START SCREEN
  ================================= */

  @media (max-width: 480px) {

    #andisha-start-v9-screen {
      padding: 12px !important;
    }

    #andisha-start-v9-screen .start-subtitle {
      margin-bottom: 13px;
      font-size: 13px;
      line-height: 1.8;
    }

    #andisha-start-v9-screen .start-options {
      gap: 10px;
    }

    #andisha-start-v9-screen .start-option {
      padding: 13px 10px;
      border-radius: 19px;
    }

    #andisha-start-v9-screen .start-option .option-icon {
      font-size: 38px;
      margin-bottom: 4px;
    }

    #andisha-start-v9-screen .start-footer {
      margin-top: 14px;
      line-height: 1.8;
    }

  }

  /* =================================
     ACCESSIBILITY
  ================================= */

  @media (prefers-reduced-motion: reduce) {
    #andisha-fantasy-world .fw40-building {
      transition: none !important;
    }
  }

  `;

  if (!document.getElementById(style.id)) {
    document.head.appendChild(style);
  }

  console.log("ANDISHA MOBILE POLISH V1 READY");

})();
