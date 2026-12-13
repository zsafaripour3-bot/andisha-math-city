
"use strict";

/* =====================================================
   ANDISHA HERO CUSTOM V6.4
   Store-connected edition
   Preserves V6.3 customization and V5.5 movement
   ===================================================== */

(function () {
  if (window.__ANDISHA_HERO_CUSTOM_V64__) return;

  const world = document.getElementById("andisha-fantasy-world");
  const hero = document.getElementById("andisha-city-hero-v51");
  const buildingsArea = world &&
    world.querySelector(".fw40-buildings");
  const island = world &&
    world.querySelector(".fw40-island");

  if (!world || !hero || !buildingsArea || !island) {
    console.warn("ANDISHA V6.4: Hero or fantasy world not found.");
    return;
  }

  window.__ANDISHA_HERO_CUSTOM_V64__ = true;

  const AVATARS = [
    { name: "اندی", emoji: "🧑‍🚀", index: 0 },
    { name: "جادوگر", emoji: "🧙‍♂️", index: 1 },
    { name: "قهرمان", emoji: "🦸", index: 2 },
    { name: "پری", emoji: "🧝‍♀️", index: 3 },
    { name: "آوا", emoji: "👩‍🚀", index: 4 }
  ];

  const OUTFITS = [
    { name: "تاج طلایی", emoji: "👑" },
    { name: "کلاه جادویی", emoji: "🎩" },
    { name: "کلاه رنگی", emoji: "🧢" },
    { name: "پاپیون", emoji: "🎀" },
    { name: "بدون پوشش", emoji: "" }
  ];

  const COMPANIONS = [
    { name: "خرگوش", emoji: "🐰" },
    { name: "گربه", emoji: "🐱" },
    { name: "سگ", emoji: "🐶" },
    { name: "روباه", emoji: "🦊" },
    { name: "اژدهای کوچک", emoji: "🐉" },
    { name: "بدون همراه", emoji: "" }
  ];

  const KEYS = {
    avatar: "andishaFantasyAvatar",
    outfit: "andishaHeroOutfitV63",
    companion: "andishaHeroCompanionV63"
  };

  let selectedAvatar = 0;
  let selectedOutfit = 4;
  let selectedCompanion = 5;

  function readNumber(key, fallback, max) {
    try {
      const raw = localStorage.getItem(key);
      const value = Number(raw);

      if (
        raw !== null &&
        Number.isInteger(value) &&
        value >= 0 &&
        value < max
      ) {
        return value;
      }
    } catch (error) {}

    return fallback;
  }

  function save(key, value) {
    try {
      localStorage.setItem(key, String(value));
    } catch (error) {
      console.warn("ANDISHA V6.4: Could not save selection.");
    }
  }

  selectedAvatar = readNumber(KEYS.avatar, 0, AVATARS.length);
  selectedOutfit = readNumber(KEYS.outfit, 4, OUTFITS.length);
  selectedCompanion = readNumber(
    KEYS.companion, 5, COMPANIONS.length
  );

  /* ---------- Styles ---------- */

  const style = document.createElement("style");
  style.id = "andisha-hero-custom-v64-style";

  style.textContent = `
    #andisha-v63-customizer {
      position: relative;
      z-index: 35;
      width: min(94%, 520px);
      margin: 10px auto 14px;
      direction: rtl;
      font-family: inherit;
      color: #fff;
    }

    #andisha-v63-toggle {
      display: block;
      width: 100%;
      min-height: 46px;
      padding: 10px 14px;
      border: 2px solid #fff;
      border-radius: 15px;
      background: linear-gradient(135deg,#8155d8,#344caa);
      color: #fff;
      font-family: inherit;
      font-size: 13px;
      font-weight: 1000;
      cursor: pointer;
      box-shadow: 0 4px 12px #17234a33;
    }

    #andisha-v63-options {
      margin-top: 9px;
      padding: 13px;
      border: 1px solid #ffffff66;
      border-radius: 17px;
      background: linear-gradient(145deg,#243d79,#493d85);
      box-shadow: 0 7px 18px #17234a44;
    }

    #andisha-v63-options[hidden] {
      display: none !important;
    }

    .v63-section {
      margin-bottom: 13px;
    }

    .v63-section:last-child {
      margin-bottom: 0;
    }

    .v63-section-title {
      display: block;
      margin-bottom: 8px;
      color: #ffe69a;
      font-size: 12px;
      font-weight: 1000;
    }

    .v63-choice-list {
      display: grid;
      grid-template-columns: repeat(3,minmax(0,1fr));
      gap: 7px;
    }

    .v63-choice {
      min-width: 0;
      min-height: 65px;
      padding: 7px 3px;
      border: 1px solid #ffffff55;
      border-radius: 12px;
      background: #ffffff12;
      color: #fff;
      font-family: inherit;
      cursor: pointer;
      transition: .18s ease;
    }

    .v63-choice.selected {
      border: 2px solid #ffe28a;
      background: #ffe28a25;
      box-shadow: 0 0 12px #ffe28a44;
    }

    .v63-choice.locked {
      opacity: .78;
      border-style: dashed;
    }

    .v63-choice:active {
      transform: scale(.96);
    }

    .v63-choice-emoji {
      display: block;
      font-size: 25px;
      line-height: 1.4;
    }

    .v63-choice-name {
      display: block;
      margin-top: 3px;
      font-size: 10px;
      font-weight: 900;
      line-height: 1.5;
    }

    .v63-lock-label {
      display: block;
      margin-top: 3px;
      color: #ffe69a;
      font-size: 9px;
    }

    #andisha-v63-preview {
      margin-top: 12px;
      padding: 10px;
      border-radius: 13px;
      background: #101b4d55;
      text-align: center;
      color: #fff1bd;
      font-size: 12px;
      font-weight: 900;
    }

    #andisha-v63-outfit,
    #andisha-v63-companion {
      position: absolute;
      z-index: 22;
      display: grid;
      place-items: center;
      pointer-events: none;
      line-height: 1;
      filter: drop-shadow(0 3px 3px #14233b66);
    }

    #andisha-v63-outfit {
      width: 25px;
      height: 25px;
      font-size: 20px;
      transform: translate(-50%,-155%);
    }

    #andisha-v63-companion {
      width: 27px;
      height: 27px;
      font-size: 22px;
      transform: translate(65%,-25%);
    }

    @media(max-width:380px) {
      #andisha-v63-options {
        padding: 9px;
      }

      .v63-choice {
        min-height: 59px;
      }

      .v63-choice-emoji {
        font-size: 22px;
      }

      .v63-choice-name {
        font-size: 9px;
      }
    }

    @media(prefers-reduced-motion:reduce) {
      .v63-choice,
      #andisha-v63-toggle {
        transition: none;
      }
    }
  `;

  if (!document.getElementById(style.id)) {
    document.head.appendChild(style);
  }

  /* ---------- Hero decorations ---------- */

  const outfitDisplay = document.createElement("div");
  outfitDisplay.id = "andisha-v63-outfit";
  outfitDisplay.setAttribute("aria-hidden", "true");
  buildingsArea.appendChild(outfitDisplay);

  const companionDisplay = document.createElement("div");
  companionDisplay.id = "andisha-v63-companion";
  companionDisplay.setAttribute("aria-hidden", "true");
  buildingsArea.appendChild(companionDisplay);

  function syncDecorations() {
    outfitDisplay.style.left = hero.style.left || "50%";
    outfitDisplay.style.top = hero.style.top || "88%";

    companionDisplay.style.left = hero.style.left || "50%";
    companionDisplay.style.top = hero.style.top || "88%";
  }

  function isOwned(type, index) {
    if (type !== "outfit" && type !== "companion") {
      return true;
    }

    if (typeof window.andishaStoreIsOwnedV64 !== "function") {
      return true;
    }

    return window.andishaStoreIsOwnedV64(type, index);
  }

  function applySelections() {
    const avatar = AVATARS[selectedAvatar];
    const outfit = OUTFITS[selectedOutfit];
    const companion = COMPANIONS[selectedCompanion];

    hero.textContent = avatar.emoji;
    hero.setAttribute("aria-label", "قهرمان " + avatar.name);

    outfitDisplay.textContent = outfit.emoji;
    companionDisplay.textContent = companion.emoji;

    syncDecorations();
    updatePreview();
    updateSelectedButtons();
  }

  /* ---------- Customizer panel ---------- */

  const customizer = document.createElement("section");
  customizer.id = "andisha-v63-customizer";

  const toggle = document.createElement("button");
  toggle.id = "andisha-v63-toggle";
  toggle.type = "button";
  toggle.textContent = "🎨 شخصی‌سازی آوا و اندی";
  toggle.setAttribute("aria-expanded", "false");

  const options = document.createElement("div");
  options.id = "andisha-v63-options";
  options.hidden = true;

  const avatarSection = makeSection("🧑‍🚀 انتخاب قهرمان", AVATARS, "avatar");
  const outfitSection = makeSection("👑 انتخاب لباس و ظاهر", OUTFITS, "outfit");
  const companionSection = makeSection("🐾 انتخاب همراه", COMPANIONS, "companion");

  const preview = document.createElement("div");
  preview.id = "andisha-v63-preview";

  options.appendChild(avatarSection);
  options.appendChild(outfitSection);
  options.appendChild(companionSection);
  options.appendChild(preview);

  customizer.appendChild(toggle);
  customizer.appendChild(options);
  island.appendChild(customizer);

  function makeSection(title, items, type) {
    const section = document.createElement("div");
    section.className = "v63-section";
    section.dataset.type = type;

    const heading = document.createElement("strong");
    heading.className = "v63-section-title";
    heading.textContent = title;

    const list = document.createElement("div");
    list.className = "v63-choice-list";

    items.forEach(function (item, index) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "v63-choice";
      button.dataset.type = type;
      button.dataset.index = String(index);

      const emoji = document.createElement("span");
      emoji.className = "v63-choice-emoji";
      emoji.textContent = item.emoji || "✨";

      const name = document.createElement("span");
      name.className = "v63-choice-name";
      name.textContent = item.name;

      button.appendChild(emoji);
      button.appendChild(name);

      if (type !== "avatar" && !isOwned(type, index)) {
        button.classList.add("locked");

        const lock = document.createElement("span");
        lock.className = "v63-lock-label";
        lock.textContent = "🔒 خرید از فروشگاه";

        button.appendChild(lock);
      }

      list.appendChild(button);
    });

    section.appendChild(heading);
    section.appendChild(list);

    return section;
  }

  /* ---------- Selection display ---------- */

  function updateSelectedButtons() {
    const selected = {
      avatar: selectedAvatar,
      outfit: selectedOutfit,
      companion: selectedCompanion
    };

    options.querySelectorAll(".v63-choice").forEach(function (button) {
      const type = button.dataset.type;
      const index = Number(button.dataset.index);
      const active = selected[type] === index;

      button.classList.toggle("selected", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");

      if (type !== "avatar") {
        const locked = !isOwned(type, index);
        button.classList.toggle("locked", locked);

        let lock = button.querySelector(".v63-lock-label");

        if (locked && !lock) {
          lock = document.createElement("span");
          lock.className = "v63-lock-label";
          lock.textContent = "🔒 خرید از فروشگاه";
          button.appendChild(lock);
        }

        if (!locked && lock) {
          lock.remove();
        }
      }
    });
  }

  function updatePreview() {
    const avatar = AVATARS[selectedAvatar];
    const outfit = OUTFITS[selectedOutfit];
    const companion = COMPANIONS[selectedCompanion];

    preview.textContent =
      "قهرمان تو: " + avatar.name + " " + avatar.emoji +
      " | ظاهر: " + (outfit.emoji || "عادی") +
      " | همراه: " + (companion.emoji || "بدون همراه");
  }

  /* ---------- Click handling ---------- */

  options.addEventListener("click", function (event) {
    const button = event.target.closest(".v63-choice");
    if (!button || !options.contains(button)) return;

    const type = button.dataset.type;
    const index = Number(button.dataset.index);

    if (!Number.isInteger(index)) return;

    if (type === "avatar" && AVATARS[index]) {
      selectedAvatar = index;
      save(KEYS.avatar, index);
      applySelections();
      return;
    }

    if (type === "outfit" && OUTFITS[index]) {
      if (!isOwned(type, index)) {
        if (typeof window.andishaStoreOpenV64 === "function") {
          window.andishaStoreOpenV64(type, index);
        }
        return;
      }

      selectedOutfit = index;
      save(KEYS.outfit, index);
      applySelections();
      return;
    }

    if (type === "companion" && COMPANIONS[index]) {
      if (!isOwned(type, index)) {
        if (typeof window.andishaStoreOpenV64 === "function") {
          window.andishaStoreOpenV64(type, index);
        }
        return;
      }

      selectedCompanion = index;
      save(KEYS.companion, index);
      applySelections();
    }
  });

  toggle.addEventListener("click", function () {
    options.hidden = !options.hidden;

    toggle.setAttribute(
      "aria-expanded",
      options.hidden ? "false" : "true"
    );

    toggle.textContent = options.hidden
      ? "🎨 شخصی‌سازی آوا و اندی"
      : "✖ بستن شخصی‌سازی";
  });

  /* ---------- Keep overlays aligned ---------- */

  const heroObserver = new MutationObserver(syncDecorations);

  heroObserver.observe(hero, {
    attributes: true,
    attributeFilter: ["style"]
  });

  window.addEventListener("resize", syncDecorations);

  window.addEventListener("storage", function (event) {
    if (
      event.key === KEYS.avatar ||
      event.key === KEYS.outfit ||
      event.key === KEYS.companion
    ) {
      refresh();
    }
  });

  /* ---------- Store purchase event ---------- */

  window.addEventListener("andisha-store-updated-v64", function (event) {
    const detail = event.detail || {};

    if (detail.type === "outfit") {
      selectedOutfit = detail.index;
      save(KEYS.outfit, detail.index);
    }

    if (detail.type === "companion") {
      selectedCompanion = detail.index;
      save(KEYS.companion, detail.index);
    }

    refresh();
  });

  /* ---------- Public refresh ---------- */

  function refresh() {
    selectedAvatar = readNumber(KEYS.avatar, 0, AVATARS.length);
    selectedOutfit = readNumber(KEYS.outfit, 4, OUTFITS.length);
    selectedCompanion = readNumber(
      KEYS.companion, 5, COMPANIONS.length
    );

    applySelections();
  }

  window.andishaHeroCustomV63Refresh = refresh;

  applySelections();

  console.log("ANDISHA HERO CUSTOM V6.4 READY");

})();
