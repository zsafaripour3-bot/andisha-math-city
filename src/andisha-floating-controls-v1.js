
/* =====================================================
   ANDISHA FLOATING CONTROLS V1
   هماهنگ‌سازی دکمه امکانات و موسیقی
   حفظ اطلاعات و عملکرد نسخه‌های قبلی
   ===================================================== */

(function () {
  "use strict";

  if (window.__ANDISHA_FLOATING_CONTROLS_V1__) return;
  window.__ANDISHA_FLOATING_CONTROLS_V1__ = true;

  function arrangeControls() {
    const launcher = document.getElementById("andisha-v3-launcher");
    const bubble = document.getElementById("andishaMusicBubble");
    const panel = document.getElementById("andishaMusicStudio");

    if (!launcher || !bubble) return false;

    let dock = document.getElementById("andisha-controls-dock");

    if (!dock) {
      dock = document.createElement("div");
      dock.id = "andisha-controls-dock";
      dock.setAttribute("dir", "rtl");
      document.body.appendChild(dock);
    }

    /* انتقال دو دکمه به نوار مشترک */
    if (launcher.parentElement !== dock) {
      dock.appendChild(launcher);
    }

    if (bubble.parentElement !== dock) {
      dock.appendChild(bubble);
    }

    /* تنظیم پنل موسیقی */
    if (panel) {
      panel.style.setProperty("position", "fixed", "important");
      panel.style.setProperty("left", "10px", "important");
      panel.style.setProperty("right", "auto", "important");
      panel.style.setProperty(
        "bottom",
        "calc(82px + env(safe-area-inset-bottom))",
        "important"
      );
      panel.style.setProperty("top", "auto", "important");
      panel.style.setProperty("z-index", "100000", "important");
    }

    return true;
  }

  const style = document.createElement("style");

  style.id = "andisha-floating-controls-style";

  style.textContent = `
    #andisha-controls-dock {
      position: fixed !important;
      left: 50% !important;
      right: auto !important;
      bottom: calc(12px + env(safe-area-inset-bottom)) !important;
      transform: translateX(-50%) !important;

      display: flex !important;
      flex-direction: row !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 10px !important;

      width: max-content !important;
      max-width: calc(100vw - 20px) !important;

      padding: 7px 10px !important;
      border: 1px solid #f5c75e !important;
      border-radius: 20px !important;

      background: rgba(20, 43, 82, .96) !important;
      box-shadow: 0 5px 20px #0006 !important;

      z-index: 100001 !important;
      box-sizing: border-box !important;
    }

    #andisha-controls-dock #andisha-v3-launcher {
      position: static !important;
      display: block !important;
      float: none !important;
      transform: none !important;

      width: auto !important;
      max-width: 190px !important;
      min-height: 44px !important;

      margin: 0 !important;
      padding: 9px 13px !important;

      border: 1px solid #f5c75e !important;
      border-radius: 13px !important;

      background: #244d80 !important;
      color: white !important;

      font: bold 12px Tahoma, sans-serif !important;
      line-height: 1.7 !important;
      white-space: normal !important;
      text-align: center !important;

      z-index: auto !important;
    }

    #andisha-controls-dock #andishaMusicBubble {
      position: static !important;
      display: block;
      flex: 0 0 44px !important;

      width: 44px !important;
      height: 44px !important;
      min-height: 44px !important;

      margin: 0 !important;
      padding: 0 !important;

      border: 2px solid #f5c75e !important;
      border-radius: 50% !important;

      background: #142b52 !important;
      color: #ffe18a !important;

      font-size: 21px !important;
      line-height: 1 !important;

      z-index: auto !important;
    }

    #andishaMusicStudio {
      max-height: min(65vh, 430px) !important;
      overflow-y: auto !important;
    }

    #app {
      padding-bottom: 125px !important;
    }

    @media (max-width: 380px) {
      #andisha-controls-dock {
        gap: 7px !important;
        padding: 6px 8px !important;
      }

      #andisha-controls-dock #andisha-v3-launcher {
        max-width: 160px !important;
        font-size: 11px !important;
        padding: 8px 10px !important;
      }
    }
  `;

  document.head.appendChild(style);

  /* اجرای اصلاح پس از ساخته‌شدن کنترل‌ها */
  if (!arrangeControls()) {
    const observer = new MutationObserver(function () {
      if (arrangeControls()) {
        observer.disconnect();
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    window.setTimeout(function () {
      observer.disconnect();
    }, 10000);
  }

  console.log("ANDISHA FLOATING CONTROLS V1 READY");

})();
