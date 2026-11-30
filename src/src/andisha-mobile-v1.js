
"use strict";

/* ============================================
   ANDISHA MOBILE V1.0
   بهینه‌سازی شهرک هوشمند برای موبایل
   مستقل از موتور بازی و سیستم امتیازدهی
   ============================================ */

(function () {
  if (window.__ANDISHA_MOBILE_V10__) return;
  window.__ANDISHA_MOBILE_V10__ = true;

  const css = `
  @media screen and (max-width: 700px) {

    html, body {
      max-width: 100%;
      overflow-x: hidden !important;
    }

    #app {
      width: 100% !important;
      max-width: 100% !important;
      box-sizing: border-box !important;
      padding-left: 8px !important;
      padding-right: 8px !important;
      padding-bottom: calc(150px + env(safe-area-inset-bottom)) !important;
    }

    /* صفحه دنیای فانتزی */
    #andisha-fantasy-world {
      width: 100% !important;
      max-width: 100vw !important;
      max-height: 100dvh !important;
      overflow-x: hidden !important;
      overflow-y: auto !important;
      box-sizing: border-box !important;
      padding: 8px !important;
      padding-bottom: calc(35px + env(safe-area-inset-bottom)) !important;
      -webkit-overflow-scrolling: touch;
    }

    /* جزیره اصلی */
    #andisha-fantasy-world .fw40-island {
      width: 100% !important;
      max-width: 100% !important;
      min-width: 0 !important;
      min-height: auto !important;
      height: auto !important;
      margin: 0 auto !important;
      padding: 14px 10px 24px !important;
      box-sizing: border-box !important;
      border-radius: 28px !important;
      overflow: visible !important;
    }

    /* ساختمان‌ها */
    #andisha-fantasy-world .fw40-buildings {
      display: grid !important;
      grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
      gap: 12px !important;
      width: 100% !important;
      max-width: 100% !important;
      box-sizing: border-box !important;
      align-items: stretch !important;
    }

    #andisha-fantasy-world .fw40-building {
      width: 100% !important;
      min-width: 0 !important;
      min-height: 155px !important;
      height: auto !important;
      margin: 0 !important;
      padding: 12px 8px !important;
      box-sizing: border-box !important;
      border-radius: 22px !important;
      overflow: hidden !important;
      font-size: 13px !important;
      touch-action: manipulation;
    }

    #andisha-fantasy-world .fw40-building-icon {
      font-size: 34px !important;
      line-height: 1.4 !important;
    }

    #andisha-fantasy-world .fw40-building strong {
      display: block !important;
      font-size: 14px !important;
      line-height: 1.6 !important;
    }

    #andisha-fantasy-world .fw40-building small {
      font-size: 11px !important;
      line-height: 1.6 !important;
    }

    #andisha-fantasy-world .fw40-status {
      font-size: 10px !important;
      line-height: 1.5 !important;
    }

    /* برج و کارت‌های ویژه */
    #andisha-fantasy-world .fw40-building[data-zone-index="4"] {
      grid-column: 1 / -1 !important;
      min-height: 170px !important;
    }

    /* کنترل حرکت قهرمان */
    #andisha-city-controls-v51 {
      width: 100% !important;
      max-width: 240px !important;
      margin: 18px auto 8px !important;
      display: grid !important;
      justify-content: center !important;
      gap: 7px !important;
      box-sizing: border-box !important;
    }

    #andisha-city-controls-v51 button {
      width: 58px !important;
      height: 58px !important;
      min-width: 58px !important;
      min-height: 58px !important;
      border-radius: 17px !important;
      font-size: 23px !important;
      touch-action: none !important;
      user-select: none !important;
      -webkit-user-select: none !important;
    }

    /* پنل نزدیک‌ترین ساختمان */
    #andisha-city-nearby-v51 {
      max-width: calc(100% - 16px) !important;
      box-sizing: border-box !important;
      margin-left: auto !important;
      margin-right: auto !important;
      z-index: 30 !important;
    }

    /* قهرمان */
    #andisha-city-hero-v51 {
      max-width: 75px !important;
      z-index: 20 !important;
    }

    /* دکمه‌های لمسی */
    #andisha-fantasy-world button {
      -webkit-tap-highlight-color: transparent;
    }

    /* جلوگیری از بیرون‌زدگی محتوا */
    #andisha-fantasy-world * {
      box-sizing: border-box;
      max-width: 100%;
    }

    /* نمایش بهتر در گوشی‌های باریک */
    @media (max-width: 380px) {
      #andisha-fantasy-world .fw40-buildings {
        gap: 8px !important;
      }

      #andisha-fantasy-world .fw40-building {
        min-height: 140px !important;
        padding: 9px 5px !important;
      }

      #andisha-fantasy-world .fw40-building strong {
        font-size: 12px !important;
      }

      #andisha-city-controls-v51 button {
        width: 52px !important;
        height: 52px !important;
        min-width: 52px !important;
        min-height: 52px !important;
      }
    }
  }
  `;

  const style = document.createElement("style");
  style.id = "andisha-mobile-v10-style";
  style.textContent = css;
  document.head.appendChild(style);

  console.log("ANDISHA MOBILE V1.0 READY");

})();
