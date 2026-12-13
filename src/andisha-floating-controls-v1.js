
/* =====================================================
   ANDISHA FLOATING CONTROLS V2.1
   Bottom Dock - Normal Document Flow
   بدون پوشاندن محتوا
   حفظ عملکرد امکانات قهرمان و موسیقی
   ===================================================== */

(function () {
  "use strict";

  if (window.__ANDISHA_FLOATING_CONTROLS_V21__) return;
  window.__ANDISHA_FLOATING_CONTROLS_V21__ = true;

  const DOCK_ID = "andisha-controls-dock";
  const STYLE_ID = "andisha-controls-dock-style";

  function addStyles() {
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `
      /* فضای پایانی محتوای اصلی */
      #app {
        padding-bottom: 24px !important;
      }

      /* نوار کنترل در جریان عادی صفحه */
      #${DOCK_ID} {
        position: relative !important;
        inset: auto !important;
        transform: none !important;

        display: flex !important;
        flex-direction: row !important;
        flex-wrap: wrap !important;
        align-items: center !important;
        justify-content: center !important;

        direction: rtl !important;
        gap: 10px !important;

        width: calc(100% - 24px) !important;
        max-width: 430px !important;
        min-height: 66px !important;

        margin: 20px auto 28px !important;
        padding: 9px 12px !important;

        background: rgba(20, 43, 82, .97) !important;
        border: 1px solid #f5c75e !important;
        border-radius: 20px !important;

        box-shadow: 0 5px 20px #0006 !important;
        box-sizing: border-box !important;

        z-index: 30 !important;
      }

      /* دکمه امکانات قهرمان */
      #${DOCK_ID} #andisha-v3-launcher {
        position: static !important;
        inset: auto !important;
        float: none !important;
        transform: none !important;

        display: block !important;
        flex: 1 1 180px !important;

        width: auto !important;
        max-width: 230px !important;
        min-height: 46px !important;

        margin: 0 !important;
        padding: 9px 12px !important;

        border: 2px solid #f5c75e !important;
        border-radius: 13px !important;

        background: #244d80 !important;
        color: #fff !important;

        font: bold 13px Tahoma, sans-serif !important;
        line-height: 1.7 !important;
        text-align: center !important;
        white-space: normal !important;

        box-sizing: border-box !important;
      }

      /* دکمه موسیقی */
      #${DOCK_ID} #andishaMusicBubble {
        position: static !important;
        inset: auto !important;
        transform: none !important;

        flex: 0 0 48px !important;

        width: 48px !important;
        height: 48px !important;
        min-height: 48px !important;

        margin: 0 !important;
        padding: 0 !important;

        border: 2px solid #f5c75e !important;
        border-radius: 50% !important;

        background: #142b52 !important;
        color: #ffe18a !important;

        font-size: 22px !important;
        box-sizing: border-box !important;
      }

      /* پنل موسیقی مستقل باقی می‌ماند */
      #andishaMusicStudio {
        z-index: 100000 !important;
        max-width: calc(100vw - 20px) !important;
      }

      /* پنجره امکانات بالاتر از سایر لایه‌ها */
      #andisha-v3-overlay {
        z-index: 100002 !important;
      }

      @media (max-width: 380px) {
        #${DOCK_ID} {
          gap: 7px !important;
          padding: 8px !important;
        }

        #${DOCK_ID} #andisha-v3-launcher {
          flex-basis: 145px !important;
          font-size: 12px !important;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function setupDock() {
    const launcher = document.getElementById("andisha-v3-launcher");
    const bubble = document.getElementById("andishaMusicBubble");

    if (!launcher && !bubble) return false;

    let dock = document.getElementById(DOCK_ID);

    if (!dock) {
      dock = document.createElement("div");
      dock.id = DOCK_ID;
      dock.setAttribute("dir", "rtl");
      dock.setAttribute("aria-label", "کنترل‌های اندیشا");

      // نوار بعد از محتوای اصلی قرار می‌گیرد.
      document.body.appendChild(dock);
    }

    if (launcher && launcher.parentElement !== dock) {
      dock.appendChild(launcher);
    }

    if (bubble && bubble.parentElement !== dock) {
      dock.appendChild(bubble);
    }

    return !!(
      document.getElementById("andisha-v3-launcher") &&
      document.getElementById("andishaMusicBubble")
    );
  }

  addStyles();

  // اسکریپت در انتهای index اجرا می‌شود؛
  // بنابراین معمولاً هر دو دکمه از قبل ساخته شده‌اند.
  if (!setupDock()) {
    const observer = new MutationObserver(function () {
      if (setupDock()) {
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

  console.log("ANDISHA FLOATING CONTROLS V2.1 READY");

})();
