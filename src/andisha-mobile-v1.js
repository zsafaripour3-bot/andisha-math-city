
"use strict";

/* =====================================================
   ANDISHA MOBILE V2
   Mobile Layout & Touch Optimization
   چیدمان جمع‌وجور، کنترل لمسی و جلوگیری از تداخل
   ===================================================== */

(function () {
  if (window.__ANDISHA_MOBILE_V2__) return;
  window.__ANDISHA_MOBILE_V2__ = true;

  const style = document.createElement("style");

  style.id = "andisha-mobile-v2-style";

  style.textContent = `
  /* ---------- پایه ---------- */

  @media (max-width: 768px) {

    html, body {
      width: 100%;
      max-width: 100%;
      overflow-x: hidden !important;
    }

    body {
      -webkit-tap-highlight-color: transparent;
      touch-action: manipulation;
    }

    #app {
      width: 100%;
      max-width: 100%;
      box-sizing: border-box;
      padding-left: 10px !important;
      padding-right: 10px !important;
      padding-bottom: 170px !important;
      overflow-x: hidden;
    }

    #app * {
      box-sizing: border-box;
    }

    /* ---------- ساختمان‌ها ---------- */

    #andisha-city-world .buildings,
    #andisha-city-world .city-buildings,
    #andisha-city-world .zones,
    #andisha-city-world .city-grid {
      display: grid !important;
      grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
      gap: 10px !important;
      width: 100% !important;
    }

    #andisha-city-world .building,
    #andisha-city-world .zone,
    #andisha-city-world .building-card {
      min-width: 0 !important;
      width: 100% !important;
      min-height: 125px !important;
      padding: 12px 7px !important;
      margin: 0 !important;
      border-radius: 18px !important;
      overflow: hidden;
    }

    #andisha-city-world .building-icon,
    #andisha-city-world .zone-icon {
      font-size: 35px !important;
      line-height: 1.4;
    }

    #andisha-city-world .building h3,
    #andisha-city-world .zone h3,
    #andisha-city-world .building-card h3 {
      font-size: 14px !important;
      line-height: 1.7;
      text-align: center;
    }

    #andisha-city-world button {
      max-width: 100%;
      min-height: 42px;
      touch-action: manipulation;
    }

    /* ---------- برج ---------- */

    #andisha-city-world .tower,
    #andisha-city-world .tower-card {
      grid-column: 1 / -1 !important;
    }

    /* ---------- دکمه ورود ---------- */

    #andisha-city-launcher {
      position: fixed !important;
      right: 12px !important;
      left: 12px !important;
      bottom: 12px !important;
      width: auto !important;
      max-width: 360px !important;
      margin: 0 auto !important;
      z-index: 10000 !important;
      min-height: 52px !important;
      border-radius: 18px !important;
      font-size: 15px !important;
      box-shadow: 0 6px 22px rgba(0,0,0,.25);
    }

    /* ---------- پنل موسیقی ---------- */

    #andishaMusicStudio {
      position: fixed !important;
      left: 12px !important;
      right: 12px !important;
      bottom: 76px !important;
      width: auto !important;
      max-width: 360px !important;
      margin: 0 auto !important;
      z-index: 9998 !important;
      max-height: 34vh;
      overflow-y: auto;
    }

    /* ---------- کنترل حرکت ---------- */

    #andisha-city-controls,
    .andisha-movement-controls {
      position: fixed !important;
      bottom: 145px !important;
      left: 12px !important;
      z-index: 9997 !important;
      touch-action: none;
    }

    #andisha-city-controls button,
    .andisha-movement-controls button {
      min-width: 46px !important;
      min-height: 46px !important;
      touch-action: none !important;
      user-select: none;
      -webkit-user-select: none;
    }

    /* ---------- جلوگیری از بیرون‌زدگی ---------- */

    img, canvas, video {
      max-width: 100%;
    }

    .andisha-panel,
    .andisha-modal {
      max-width: calc(100vw - 20px) !important;
    }

  }

  /* ---------- موبایل باریک ---------- */

  @media (max-width: 380px) {
    #app {
      padding-left: 7px !important;
      padding-right: 7px !important;
    }

    #andisha-city-world .building,
    #andisha-city-world .zone,
    #andisha-city-world .building-card {
      min-height: 112px !important;
      padding: 8px 5px !important;
    }

    #andisha-city-world .building-icon,
    #andisha-city-world .zone-icon {
      font-size: 29px !important;
    }
  }

  /* ---------- حالت افقی ---------- */

  @media (max-width: 900px) and (orientation: landscape) {
    #andisha-city-launcher {
      left: auto !important;
      right: 12px !important;
      width: 210px !important;
    }

    #andishaMusicStudio {
      left: 12px !important;
      right: auto !important;
      width: 230px !important;
      bottom: 12px !important;
    }
  }
  `;

  document.head.appendChild(style);

  document.documentElement.classList.add(
    "andisha-mobile-v2"
  );

})();
