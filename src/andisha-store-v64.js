"use strict";

/* =========================================
   ANDISHA STORE V6.4
   فروشگاه هوشمند اندیشا
   ========================================= */

(function () {
  if (window.__ANDISHA_STORE_V64__) return;
  window.__ANDISHA_STORE_V64__ = true;

  const OWNED_KEY = "andishaStoreOwnedV64";
  const SCORE_KEY = "andishaScore";

  const ITEMS = [
    { type: "outfit", index: 0, name: "تاج طلایی", emoji: "👑", price: 40 },
    { type: "outfit", index: 1, name: "کلاه جادوگری", emoji: "🎩", price: 40 },
    { type: "outfit", index: 2, name: "کلاه رنگی", emoji: "🧢", price: 0 },
    { type: "outfit", index: 3, name: "پاپیون", emoji: "🎀", price: 20 },
    { type: "outfit", index: 4, name: "بدون پوشش", emoji: "✨", price: 0 },

    { type: "companion", index: 0, name: "خرگوش", emoji: "🐰", price: 20 },
    { type: "companion", index: 1, name: "گربه", emoji: "🐱", price: 0 },
    { type: "companion", index: 2, name: "سگ", emoji: "🐶", price: 20 },
    { type: "companion", index: 3, name: "روباه", emoji: "🦊", price: 20 },
    { type: "companion", index: 4, name: "اژدهای کوچک", emoji: "🐉", price: 50 },
    { type: "companion", index: 5, name: "بدون همراه", emoji: "🌟", price: 0 }
  ];

  const $ = (selector, root) =>
    (root || document).querySelector(selector);

  function readOwned() {
    try {
      const data = JSON.parse(localStorage.getItem(OWNED_KEY) || "[]");
      return Array.isArray(data) ? data : [];
    } catch (e) {
      return [];
    }
  }

  function saveOwned(data) {
    localStorage.setItem(OWNED_KEY, JSON.stringify(data));
  }

  function itemId(type, index) {
    return type + "-" + index;
  }

  function getScore() {
    if (typeof window.andishaGetProgress === "function") {
      const progress = window.andishaGetProgress();
      return Number(progress.score) || 0;
    }

    return Number(localStorage.getItem(SCORE_KEY)) || 0;
  }

  function isOwned(type, index) {
    const item = ITEMS.find(
      x => x.type === type && x.index === Number(index)
    );

    if (!item) return false;

    if (item.price === 0) return true;

    return readOwned().includes(itemId(type, index));
  }

  // آیتم‌های رایگان و انتخاب‌های قبلی حفظ می‌شوند.
  function initializeOwned() {
    let owned = readOwned();

    ITEMS.forEach(item => {
      if (item.price === 0) {
        const id = itemId(item.type, item.index);
        if (!owned.includes(id)) owned.push(id);
      }
    });

    ["andishaHeroOutfitV63", "andishaHeroCompanionV63"].forEach(key => {
      const type = key === "andishaHeroOutfitV63"
        ? "outfit"
        : "companion";

      const saved = localStorage.getItem(key);

      if (saved !== null && saved !== "") {
        const index = Number(saved);
        const item = ITEMS.find(
          x => x.type === type && x.index === index
        );

        if (item) {
          const id = itemId(type, index);
          if (!owned.includes(id)) owned.push(id);
        }
      }
    });

    try {
      saveOwned(owned);
    } catch (e) {
      console.warn("ذخیره فروشگاه ممکن نشد.", e);
    }
  }

  window.andishaStoreIsOwnedV64 = isOwned;

  let panel;
  let selectedItem = null;

  function createStyles() {
    if ($("#andisha-store-v64-style")) return;

    const style = document.createElement("style");
    style.id = "andisha-store-v64-style";

    style.textContent = `
      #andisha-store-v64 {
        direction: rtl;
        font-family: inherit;
        margin: 14px auto;
        width: min(94%, 520px);
        color: #17345b;
      }

      #andisha-store-v64 .store-open {
        display: block;
        width: 100%;
        border: 0;
        border-radius: 16px;
        padding: 13px;
        font-size: 15px;
        font-weight: bold;
        color: white;
        background: linear-gradient(120deg,#173b68,#347fc0);
        box-shadow: 0 5px 14px #173b6830;
        cursor: pointer;
      }

      #andisha-store-v64 .store-panel {
        display: none;
        margin-top: 12px;
        padding: 14px;
        border-radius: 18px;
        background: #f4f8ff;
        border: 1px solid #d6e4f7;
      }

      #andisha-store-v64 .store-panel.open {
        display: block;
      }

      #andisha-store-v64 .store-title {
        text-align: center;
        font-size: 18px;
        font-weight: bold;
        margin: 5px 0 12px;
      }

      #andisha-store-v64 .store-score {
        text-align: center;
        background: #fff4d8;
        color: #805600;
        border-radius: 12px;
        padding: 10px;
        margin-bottom: 12px;
        font-weight: bold;
      }

      #andisha-store-v64 .store-group-title {
        font-weight: bold;
        margin: 14px 0 8px;
        color: #244b7a;
      }

      #andisha-store-v64 .store-item {
        display: flex;
        align-items: center;
        gap: 9px;
        padding: 9px;
        margin: 7px 0;
        border-radius: 12px;
        background: white;
        border: 1px solid #e0e9f5;
      }

      #andisha-store-v64 .store-emoji {
        font-size: 25px;
        width: 34px;
        text-align: center;
      }

      #andisha-store-v64 .store-info {
        flex: 1;
        font-size: 13px;
        font-weight: bold;
      }

      #andisha-store-v64 .store-price {
        display: block;
        color: #75849a;
        font-size: 11px;
        margin-top: 4px;
      }

      #andisha-store-v64 .store-buy {
        border: 0;
        border-radius: 10px;
        padding: 8px 11px;
        color: white;
        background: #2874b8;
        font-weight: bold;
        cursor: pointer;
      }

      #andisha-store-v64 .store-buy:disabled {
        background: #8ca4b9;
        cursor: default;
      }

      #andisha-store-v64 .store-close {
        width: 100%;
        margin-top: 12px;
        padding: 10px;
        border: 0;
        border-radius: 10px;
        background: #e2eaf5;
        color: #244b7a;
        font-weight: bold;
        cursor: pointer;
      }

      #andisha-store-v64 .store-message {
        min-height: 22px;
        text-align: center;
        font-size: 12px;
        color: #285d38;
        margin-top: 8px;
      }
    `;

    document.head.appendChild(style);
  }

  function createStore() {
    if ($("#andisha-store-v64")) return;

    const world = $("#andisha-fantasy-world");
    const island = $(".fw40-island", world);

    if (!world || !island) return;

    createStyles();

    const root = document.createElement("section");
    root.id = "andisha-store-v64";

    root.innerHTML = `
      <button type="button" class="store-open">
        🛒 فروشگاه اندیشا
      </button>

      <div class="store-panel">
        <div class="store-title">✨ فروشگاه شهر اندیشا ✨</div>
        <div class="store-score">امتیاز شما: <span class="score-value">۰</span></div>

        <div class="store-group-title">👒 لباس‌ها و پوشش‌ها</div>
        <div class="outfit-list"></div>

        <div class="store-group-title">🐾 همراه‌های دوست‌داشتنی</div>
        <div class="companion-list"></div>

        <div class="store-message" aria-live="polite"></div>
        <button type="button" class="store-close">بستن فروشگاه</button>
      </div>
    `;

    island.appendChild(root);
    panel = $(".store-panel", root);

    $(".store-open", root).addEventListener("click", () => {
      panel.classList.toggle("open");
      renderStore();
    });

    $(".store-close", root).addEventListener("click", () => {
      panel.classList.remove("open");
    });

    root.addEventListener("click", event => {
      const button = event.target.closest("[data-buy]");
      if (!button) return;

      const parts = button.dataset.buy.split("-");
      buyItem(parts[0], Number(parts[1]));
    });

    renderStore();
  }

  function renderGroup(type, container) {
    container.innerHTML = "";

    ITEMS.filter(item => item.type === type).forEach(item => {
      const owned = isOwned(item.type, item.index);

      const row = document.createElement("div");
      row.className = "store-item";

      const emoji = document.createElement("span");
      emoji.className = "store-emoji";
      emoji.textContent = item.emoji;

      const info = document.createElement("div");
      info.className = "store-info";
      info.textContent = item.name;

      const price = document.createElement("span");
      price.className = "store-price";
      price.textContent = item.price === 0
        ? "رایگان"
        : item.price + " امتیاز";

      info.appendChild(price);

      const button = document.createElement("button");
      button.type = "button";
      button.className = "store-buy";
      button.dataset.buy = item.type + "-" + item.index;
      button.textContent = owned ? "خریداری شد ✓" : "خرید";

      if (owned) button.disabled = true;

      row.appendChild(emoji);
      row.appendChild(info);
      row.appendChild(button);

      container.appendChild(row);
    });
  }

  function renderStore() {
    if (!panel) return;

    $(".score-value", panel).textContent =
      getScore().toLocaleString("fa-IR");

    renderGroup("outfit", $(".outfit-list", panel));
    renderGroup("companion", $(".companion-list", panel));
  }

  function buyItem(type, index) {
    const item = ITEMS.find(
      x => x.type === type && x.index === index
    );

    if (!item) return;

    const message = $(".store-message", panel);

    if (isOwned(type, index)) {
      message.textContent = "این وسیله قبلاً خریداری شده است.";
      return;
    }

    const score = getScore();

    if (score < item.price) {
      message.textContent =
        "امتیاز کافی نیست. مأموریت‌های شهر را کامل کن!";
      return;
    }

    try {
      const owned = readOwned();
      const id = itemId(type, index);

      if (owned.includes(id)) {
        renderStore();
        return;
      }

      // ابتدا مالکیت ثبت می‌شود؛ سپس امتیاز کسر می‌شود.
      owned.push(id);
      saveOwned(owned);

      localStorage.setItem(
        SCORE_KEY,
        String(score - item.price)
      );

      // همگام‌سازی امتیاز با بازی اصلی
      if (typeof window.andishaGetProgress === "function") {
        window.andishaGetProgress();
      }

      message.textContent =
        "خرید " + item.name + " با موفقیت انجام شد! 🎉";

      renderStore();

      if (typeof window.andishaHeroCustomV63Refresh === "function") {
        window.andishaHeroCustomV63Refresh();
      }

      window.dispatchEvent(
        new CustomEvent("andisha-store-updated-v64", {
          detail: { type, index }
        })
      );

    } catch (error) {
      message.textContent =
        "ذخیره خرید انجام نشد. فضای ذخیره‌سازی را بررسی کن.";
      console.error(error);
    }
  }

  window.andishaStoreOpenV64 = function (type, index) {
    if (!panel) createStore();
    if (!panel) return;

    panel.classList.add("open");
    renderStore();

    selectedItem = { type, index };

    const message = $(".store-message", panel);
    const item = ITEMS.find(
      x => x.type === type && x.index === index
    );

    if (item) {
      message.textContent =
        item.name + "؛ قیمت: " + item.price + " امتیاز";
    }

    panel.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  };

  function start() {
    initializeOwned();
    createStore();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }

  // اگر دنیای بازی کمی دیرتر ساخته شد
  let attempts = 0;
  const retry = setInterval(() => {
    attempts++;

    if ($("#andisha-store-v64")) {
      clearInterval(retry);
      return;
    }

    createStore();

    if (attempts >= 20) {
      clearInterval(retry);
    }
  }, 500);

})();
