
"use strict";

/* ============================================
   ANDISHA MOBILE V1.1
   Mobile Touch & Layout Upgrade
   مستقل از موتور اصلی بازی
   ============================================ */

(function () {
  if (window.__ANDISHA_MOBILE_V11__) return;
  window.__ANDISHA_MOBILE_V11__ = true;

  const css = `

  @media screen and (max-width: 700px) {

    html, body {
      width: 100%;
      max-width: 100%;
      overflow-x: hidden !important;
    }

    #app {
      width: 100% !important;
      max-width: 100% !important;
      box-sizing: border-box !important;
      padding-left: 8px !important;
      padding-right: 8px !important;
      padding-bottom: calc(165px + env(safe-area-inset-bottom)) !important;
    }

    /* دنیای فانتزی */
    #andisha-fantasy-world {
      width: 100% !important;
      max-width: 100vw !important;
      max-height: 100dvh !important;
      overflow-x: hidden !important;
      overflow-y: auto !important;
      box-sizing: border-box !important;
      padding: 8px !important;
      padding-bottom: calc(30px + env(safe-area-inset-bottom)) !important;
      -webkit-overflow-scrolling: touch;
    }

    /* جزیره */
    #andisha-fantasy-world .fw40-island {
      width: 100% !important;
      max-width: 100% !important;
      min-width: 0 !important;
      min-height: auto !important;
      height: auto !important;
      margin: 0 auto !important;
      padding: 14px 10px 22px !important;
      box-sizing: border-box !important;
      border-radius: 26px !important;
      overflow: visible !important;
    }

    /* ساختمان‌ها */
    #andisha-fantasy-world .fw40-buildings {
      display: grid !important;
      grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
      gap: 10px !important;
      width: 100% !important;
      max-width: 100% !important;
      box-sizing: border-box !important;
    }

    #andisha-fantasy-world .fw40-building {
      width: 100% !important;
      min-width: 0 !important;
      min-height: 145px !important;
      height: auto !important;
      margin: 0 !important;
      padding: 10px 7px !important;
      box-sizing: border-box !important;
      border-radius: 20px !important;
      overflow: hidden !important;
      touch-action: manipulation;
      -webkit-tap-highlight-color: transparent;
    }

    #andisha-fantasy-world .fw40-building-icon {
      font-size: 32px !important;
      line-height: 1.4 !important;
    }

    #andisha-fantasy-world .fw40-building strong {
      display: block !important;
      font-size: 13px !important;
      line-height: 1.7 !important;
    }

    #andisha-fantasy-world .fw40-building small {
      font-size: 10px !important;
      line-height: 1.6 !important;
    }

    #andisha-fantasy-world .fw40-status {
      font-size: 10px !important;
      line-height: 1.5 !important;
    }

    /* برج */
    #andisha-fantasy-world
    .fw40-building[data-zone-index="4"] {
      grid-column: 1 / -1 !important;
      min-height: 150px !important;
    }

    /* کنترل حرکت قهرمان */
    #andisha-city-controls-v51 {
      width: min(100%, 230px) !important;
      max-width: 230px !important;
      margin: 14px auto !important;
      gap: 7px !important;
      box-sizing: border-box !important;
      z-index: 40 !important;
    }

    #andisha-city-controls-v51 button {
      width: 54px !important;
      height: 54px !important;
      min-width: 54px !important;
      min-height: 54px !important;
      border-radius: 16px !important;
      font-size: 22px !important;
      touch-action: manipulation !important;
      -webkit-tap-highlight-color: transparent;
      user-select: none !important;
      -webkit-user-select: none !important;
    }

    /* پنل ساختمان نزدیک */
    #andisha-city-nearby-v51 {
      width: calc(100% - 16px) !important;
      max-width: 360px !important;
      box-sizing: border-box !important;
      margin-left: auto !important;
      margin-right: auto !important;
      z-index: 50 !important;
    }

    /* قهرمان */
    #andisha-city-hero-v51 {
      max-width: 75px !important;
      z-index: 20 !important;
    }

    /* دکمه ورود به دنیای فانتزی */
    #andisha-city-launcher {
      right: 10px !important;
      bottom: calc(14px + env(safe-area-inset-bottom)) !important;
      max-width: 145px !important;
      z-index: 99990 !important;
      touch-action: manipulation;
    }

    /* پنل موسیقی */
    #andishaMusicStudio {
      left: 8px !important;
      bottom: calc(14px + env(safe-area-inset-bottom)) !important;
      width: min(190px, calc(50vw - 14px)) !important;
      max-width: 190px !important;
      max-height: 34dvh !important;
      overflow-y: auto !important;
      overflow-x: hidden !important;
      box-sizing: border-box !important;
      border-radius: 16px !important;
      z-index: 99980 !important;
      -webkit-overflow-scrolling: touch;
    }

    #andishaMusicStudio button,
    #andishaMusicStudio select {
      max-width: 100% !important;
      font-size: 12px !important;
      touch-action: manipulation;
    }

    #andishaMusicStudio input {
      max-width: 100% !important;
    }

    /* دکمه‌های داخل جهان */
    #andisha-fantasy-world button {
      -webkit-tap-highlight-color: transparent;
    }

    /* نمایشگرهای باریک */
    @media screen and (max-width: 380px) {

      #andisha-fantasy-world .fw40-buildings {
        gap: 7px !important;
      }

      #andisha-fantasy-world .fw40-building {
        min-height: 132px !important;
        padding: 8px 5px !important;
      }

      #andisha-fantasy-world .fw40-building-icon {
        font-size: 28px !important;
      }

      #andisha-fantasy-world .fw40-building strong {
        font-size: 12px !important;
      }

      #andisha-city-controls-v51 button {
        width: 50px !important;
        height: 50px !important;
        min-width: 50px !important;
        min-height: 50px !important;
      }

      #andishaMusicStudio {
        width: 165px !important;
      }
    }

  }

  @media screen and (max-width: 700px) and (orientation: landscape) {

    #andisha-fantasy-world {
      max-height: 100dvh !important;
    }

    #andisha-fantasy-world .fw40-building {
      min-height: 115px !important;
    }

    #andishaMusicStudio {
      max-height: 42dvh !important;
    }

  }

  `;

  const style = document.createElement("style");
  style.id = "andisha-mobile-v11-style";
  style.textContent = css;
  document.head.appendChild(style);

  console.log("ANDISHA MOBILE V1.1 READY");

})();
