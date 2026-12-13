
/* =====================================================
   ANDISHA FLOATING CONTROLS V1.3
   اصلاح جایگاه بدون انتقال دکمه‌ها به والد جدید
   حفظ عملکرد موسیقی و امکانات قهرمان
   ===================================================== */

(function () {
  "use strict";

  if (window.__ANDISHA_FLOATING_CONTROLS_V13__) return;
  window.__ANDISHA_FLOATING_CONTROLS_V13__ = true;

  const STYLE_ID = "andisha-floating-controls-v13-style";

  function restoreAndArrange() {
    const launcher = document.getElementById("andisha-v3-launcher");
    const bubble = document.getElementById("andishaMusicBubble");
    const panel = document.getElementById("andishaMusicStudio");
    const oldDock = document.getElementById("andisha-controls-dock");

    // بازگرداندن دکمه‌ها به body
    if (launcher && launcher.parentElement !== document.body) {
      document.body.appendChild(launcher);
    }

    if (bubble && bubble.parentElement !== document.body) {
      document.body.appendChild(bubble);
    }

    // حذف نوار قبلی
    if (oldDock && oldDock.children.length === 0) {
      oldDock.remove();
    }

    // امکانات قهرمان: گوشه پایین راست
    if (launcher) {
      launcher.style.setProperty("position", "fixed", "important");
      launcher.style.setProperty("right", "12px", "important");
      launcher.style.setProperty("left", "auto", "important");
      launcher.style.setProperty(
        "bottom",
        "calc(82px + env(safe-area-inset-bottom))",
        "important"
      );
      launcher.style.setProperty("top", "auto", "important");
      launcher.style.setProperty("z-index", "100001", "important");
      launcher.style.setProperty("max-width", "46vw", "important");
      launcher.style.setProperty("box-sizing", "border-box", "important");
    }

    // موسیقی: گوشه پایین چپ
    if (bubble) {
      bubble.style.setProperty("position", "fixed", "important");
      bubble.style.setProperty("left", "12px", "important");
      bubble.style.setProperty("right", "auto", "important");
      bubble.style.setProperty(
        "bottom",
        "calc(82px + env(safe-area-inset-bottom))",
        "important"
      );
      bubble.style.setProperty("top", "auto", "important");
      bubble.style.setProperty("z-index", "100001", "important");
      bubble.style.setProperty("width", "52px", "important");
      bubble.style.setProperty("height", "52px", "important");
    }

    // موقعیت انتخابی پنل موسیقی را تغییر نمی‌دهیم.
    if (panel) {
      panel.style.setProperty("z-index", "100000", "important");
      panel.style.setProperty("max-height", "65vh", "important");
      panel.style.setProperty("overflow-y", "auto", "important");
    }
  }

  function addStyles() {
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `
      #andisha-v3-launcher {
        font-family: Tahoma, sans-serif !important;
        line-height: 1.7 !important;
        white-space: normal !important;
        text-align: center !important;
      }

      #andishaMusicBubble {
        border: 2px solid #f5c75e !important;
        border-radius: 50% !important;
        background: #142b52 !important;
        color: #ffe18a !important;
        box-shadow: 0 5px 18px #0006 !important;
      }

      #andisha-v3-overlay {
        z-index: 100002 !important;
      }
    `;

    document.head.appendChild(style);
  }

  addStyles();
  restoreAndArrange();

  const observer = new MutationObserver(function () {
    restoreAndArrange();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  console.log("ANDISHA FLOATING CONTROLS V1.3 READY");

})();
