
"use strict";

/* =========================================================
   ANDISHA CITY LIFE V5.5
   Smooth Touch Movement
   Responsive Hero + Building Detection
   Compatible with Fantasy World V4.0
   ========================================================= */

(function () {

  if (window.__ANDISHA_CITY_LIFE_V55__) return;

  const world = document.getElementById("andisha-fantasy-world");

  if (!world) {
    console.warn("ANDISHA V5.5: World not found.");
    return;
  }

  const island = world.querySelector(".fw40-island");
  const buildingsArea = world.querySelector(".fw40-buildings");

  if (!island || !buildingsArea) {
    console.warn("ANDISHA V5.5: Buildings area not found.");
    return;
  }

  const buildings = Array.from(
    buildingsArea.querySelectorAll(".fw40-building[data-zone-index]")
  );

  if (buildings.length !== 5) {
    console.warn("ANDISHA V5.5: Five buildings required.");
    return;
  }

  window.__ANDISHA_CITY_LIFE_V55__ = true;

  const names = [
    "فروشگاه جادویی",
    "آشپزخانه شگفتی‌ها",
    "بانک گنجینه‌ها",
    "سرزمین اندازه‌ها",
    "برج افسانه‌ای"
  ];

  const storageKeys = [
    "andishaShopCompleted",
    "andishaKitchenCompleted",
    "andishaBankCompleted",
    "andishaMapCompleted",
    "andishaTowerCompleted"
  ];

  const avatars = ["🧑‍🚀", "🧙‍♂️", "🦸", "🧝‍♀️", "👩‍🚀"];

  const SPEED = 190;
  const NEAR_DISTANCE = 65;

  let x = 50;
  let y = 88;

  let currentBuilding = null;
  let activeDirection = null;
  let animationFrame = null;
  let lastFrameTime = 0;
  let lastCheckTime = 0;
  let activePointerId = null;

  /* ---------- Remove old styles ---------- */

  [
    "andisha-city-life-v51-style",
    "andisha-city-life-v52-style",
    "andisha-city-life-v53-style",
    "andisha-city-life-v54-style",
    "andisha-city-life-v55-style",
    "andisha-city-hero-v51",
    "andisha-city-controls-v51",
    "andisha-city-nearby-v51",
    "andisha-city-life-hint-v51"
  ].forEach(function (id) {
    const element = document.getElementById(id);
    if (element) element.remove();
  });

  /* ---------- Styles ---------- */

  const style = document.createElement("style");
  style.id = "andisha-city-life-v55-style";

  style.textContent = `

    #andisha-fantasy-world .fw40-buildings {
      position: relative !important;
      overflow: visible !important;
    }

    #andisha-city-hero-v51 {
      position: absolute;
      z-index: 20;
      left: 50%;
      top: 88%;
      width: 52px;
      height: 60px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 42px;
      line-height: 1;
      pointer-events: none;
      transform: translate(-50%, -50%);
      filter: drop-shadow(0 6px 4px #102d4666);
      will-change: left, top;
      animation: andishaHeroFloat55 1.5s ease-in-out infinite;
    }

    @keyframes andishaHeroFloat55 {
      0%,100% { margin-top: 0; }
      50% { margin-top: -5px; }
    }

    #andisha-city-nearby-v51 {
      position: relative;
      z-index: 25;
      width: 100%;
      min-height: 58px;
      box-sizing: border-box;
      margin: 18px auto 10px;
      padding: 8px 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 9px;
      border: 2px solid #fff;
      border-radius: 16px;
      color: #26345d;
      background: linear-gradient(135deg,#fff4bd,#fff);
      box-shadow: 0 5px 13px #102d4633;
      font-family: inherit;
      font-size: 12px;
      font-weight: 900;
      visibility: hidden;
      opacity: 0;
      pointer-events: none;
      transition: opacity .2s ease;
    }

    #andisha-city-nearby-v51.show {
      visibility: visible;
      opacity: 1;
      pointer-events: auto;
    }

    #andisha-city-nearby-v51 button {
      flex-shrink: 0;
      padding: 9px 14px;
      border: 0;
      border-radius: 11px;
      color: #fff;
      background: linear-gradient(135deg,#1aaf83,#08775f);
      font-family: inherit;
      font-size: 12px;
      font-weight: 900;
      cursor: pointer;
    }

    #andisha-city-controls-v51 {
      position: relative;
      z-index: 25;
      width: max-content;
      margin: 10px auto 8px;
      display: grid;
      grid-template-columns: repeat(3,46px);
      grid-template-rows: repeat(2,46px);
      gap: 6px;
      direction: ltr;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
    }

    #andisha-city-controls-v51 button {
      width: 46px;
      height: 46px;
      padding: 0;
      border: 2px solid #fff;
      border-radius: 13px;
      color: #fff;
      background: linear-gradient(145deg,#9364f5,#344caa);
      box-shadow: 0 4px 0 #222e70, 0 5px 10px #0003;
      font-size: 20px;
      font-weight: 900;
      cursor: pointer;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
      -webkit-tap-highlight-color: transparent;
    }

    #andisha-city-controls-v51 button.active {
      transform: translateY(3px);
      box-shadow: 0 1px 0 #222e70;
      background: linear-gradient(145deg,#6442c9,#253783);
    }

    #andisha-city-controls-v51 [data-dir="up"] {
      grid-column: 2;
      grid-row: 1;
    }

    #andisha-city-controls-v51 [data-dir="left"] {
      grid-column: 1;
      grid-row: 2;
    }

    #andisha-city-controls-v51 [data-dir="down"] {
      grid-column: 2;
      grid-row: 2;
    }

    #andisha-city-controls-v51 [data-dir="right"] {
      grid-column: 3;
      grid-row: 2;
    }

    @media(max-width:370px) {
      #andisha-city-controls-v51 {
        grid-template-columns: repeat(3,42px);
        grid-template-rows: repeat(2,42px);
      }

      #andisha-city-controls-v51 button {
        width: 42px;
        height: 42px;
      }

      #andisha-city-hero-v51 {
        font-size: 37px;
      }
    }

    @media(prefers-reduced-motion:reduce) {
      #andisha-city-hero-v51 {
        animation: none;
      }
    }
  `;

  document.head.appendChild(style);

  /* ---------- Hero ---------- */

  const hero = document.createElement("div");
  hero.id = "andisha-city-hero-v51";
  hero.textContent = avatars[0];
  hero.setAttribute("aria-label", "قهرمان اندیشا");

  buildingsArea.appendChild(hero);

  function updateHero() {
    hero.style.left = x + "%";
    hero.style.top = y + "%";
  }

  /* ---------- Nearby panel ---------- */

  const info = document.createElement("div");
  info.id = "andisha-city-nearby-v51";

  const nearbyName = document.createElement("span");
  nearbyName.id = "andisha-city-nearby-name-v51";
  nearbyName.textContent = "به یک ساختمان نزدیک شو";

  const enterButton = document.createElement("button");
  enterButton.type = "button";
  enterButton.id = "andisha-city-enter-v51";
  enterButton.textContent = "ورود ✨";

  info.appendChild(nearbyName);
  info.appendChild(enterButton);
  island.appendChild(info);

  /* ---------- Controls ---------- */

  const controls = document.createElement("div");
  controls.id = "andisha-city-controls-v51";

  controls.innerHTML = `
    <button type="button" data-dir="up" aria-label="بالا">▲</button>
    <button type="button" data-dir="left" aria-label="چپ">◀</button>
    <button type="button" data-dir="down" aria-label="پایین">▼</button>
    <button type="button" data-dir="right" aria-label="راست">▶</button>
  `;

  island.appendChild(controls);

  /* ---------- Storage ---------- */

  function isCompleted(index) {
    try {
      const value = localStorage.getItem(storageKeys[index]);

      return (
        value === "true" ||
        value === "1" ||
        value === "completed"
      );
    } catch (error) {
      return false;
    }
  }

  function getProgress() {
    return storageKeys.reduce(function (total, key, index) {
      return total + (isCompleted(index) ? 1 : 0);
    }, 0);
  }

  function isWorldOpen() {
    return world.classList.contains("open");
  }

  /* ---------- Nearby detection ---------- */

  function showNearby(building) {
    if (
      currentBuilding === building &&
      info.classList.contains("show")
    ) {
      return;
    }

    currentBuilding = building;

    const index = Number(building.dataset.zoneIndex);

    nearbyName.textContent = "✨ " + names[index];
    info.classList.add("show");
  }

  function hideNearby() {
    currentBuilding = null;
    info.classList.remove("show");
  }

  function checkNearby() {
    if (!isWorldOpen()) {
      hideNearby();
      return;
    }

    const heroRect = hero.getBoundingClientRect();

    const hx = heroRect.left + heroRect.width / 2;
    const hy = heroRect.top + heroRect.height / 2;

    let nearest = null;
    let nearestDistance = Infinity;

    buildings.forEach(function (building) {
      const rect = building.getBoundingClientRect();

      const closestX = Math.max(
        rect.left,
        Math.min(hx, rect.right)
      );

      const closestY = Math.max(
        rect.top,
        Math.min(hy, rect.bottom)
      );

      const dx = closestX - hx;
      const dy = closestY - hy;

      const distance = Math.hypot(dx, dy);

      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearest = building;
      }
    });

    if (nearest && nearestDistance <= NEAR_DISTANCE) {
      showNearby(nearest);
    } else {
      hideNearby();
    }
  }

  /* ---------- Smooth movement engine ---------- */

  function stopMoving() {
    activeDirection = null;
    lastFrameTime = 0;

    if (animationFrame !== null) {
      cancelAnimationFrame(animationFrame);
      animationFrame = null;
    }

    controls.querySelectorAll("button").forEach(function (button) {
      button.classList.remove("active");
    });
  }

  function movementFrame(timestamp) {
    if (!activeDirection || !isWorldOpen()) {
      stopMoving();
      return;
    }

    if (!lastFrameTime) {
      lastFrameTime = timestamp;
    }

    const delta = Math.min(
      (timestamp - lastFrameTime) / 1000,
      0.04
    );

    lastFrameTime = timestamp;

    const rect = buildingsArea.getBoundingClientRect();

    if (!rect.width || !rect.height) {
      animationFrame = requestAnimationFrame(movementFrame);
      return;
    }

    const distance = SPEED * delta;

    const horizontalStep = (distance / rect.width) * 100;
    const verticalStep = (distance / rect.height) * 100;

    if (activeDirection === "up") y -= verticalStep;
    if (activeDirection === "down") y += verticalStep;
    if (activeDirection === "left") x -= horizontalStep;
    if (activeDirection === "right") x += horizontalStep;

    x = Math.max(3, Math.min(97, x));
    y = Math.max(3, Math.min(97, y));

    updateHero();

    if (timestamp - lastCheckTime > 90) {
      checkNearby();
      lastCheckTime = timestamp;
    }

    animationFrame = requestAnimationFrame(movementFrame);
  }

  function startMoving(direction, button) {
    if (!isWorldOpen()) return;

    stopMoving();

    activeDirection = direction;

    if (button) {
      button.classList.add("active");
    }

    lastFrameTime = 0;
    animationFrame = requestAnimationFrame(movementFrame);
  }

  /* ---------- Touch controls ---------- */

  controls.querySelectorAll("button[data-dir]").forEach(
    function (button) {

      button.addEventListener("pointerdown", function (event) {
        event.preventDefault();

        if (!isWorldOpen()) return;

        activePointerId = event.pointerId;

        try {
          button.setPointerCapture(event.pointerId);
        } catch (error) {}

        startMoving(button.dataset.dir, button);
      });

      button.addEventListener("pointerup", function (event) {
        if (event.pointerId === activePointerId) {
          activePointerId = null;
          stopMoving();
        }
      });

      button.addEventListener("pointercancel", function () {
        activePointerId = null;
        stopMoving();
      });

      button.addEventListener("lostpointercapture", function () {
        activePointerId = null;
        stopMoving();
      });
    }
  );

  window.addEventListener("pointerup", function () {
    if (activePointerId !== null) {
      activePointerId = null;
      stopMoving();
    }
  });

  window.addEventListener("blur", stopMoving);

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stopMoving();
  });

  /* ---------- Keyboard controls ---------- */

  const keyDirections = {
    ArrowUp: "up",
    ArrowDown: "down",
    ArrowLeft: "left",
    ArrowRight: "right"
  };

  document.addEventListener("keydown", function (event) {
    if (!isWorldOpen()) return;

    const target = event.target;
    const tag = target && target.tagName;

    if (
      tag === "INPUT" ||
      tag === "TEXTAREA" ||
      (target && target.isContentEditable)
    ) {
      return;
    }

    const direction = keyDirections[event.key];

    if (!direction) return;

    event.preventDefault();

    if (activeDirection !== direction) {
      startMoving(direction, null);
    }
  });

  document.addEventListener("keyup", function (event) {
    if (keyDirections[event.key]) {
      stopMoving();
    }
  });

  /* ---------- Enter building ---------- */

  function enterBuilding() {
    if (!currentBuilding || !isWorldOpen()) return;

    const index = Number(currentBuilding.dataset.zoneIndex);

    if (!Number.isInteger(index) || index < 0 || index > 4) {
      return;
    }

    if (index === 4 && getProgress() < 4) {
      nearbyName.textContent =
        "🔒 ابتدا چهار مأموریت دیگر را کامل کن";
      return;
    }

    stopMoving();

    if (typeof window.andishaEnterCityZone === "function") {
      window.andishaEnterCityZone(index);
      return;
    }

    if (typeof window.andishaOpenZone === "function") {
      window.andishaOpenZone(index);
      return;
    }

    buildings[index].click();
  }

  enterButton.addEventListener("click", enterBuilding);

  /* ---------- Avatar ---------- */

  function refreshAvatar() {
    try {
      const saved = localStorage.getItem("andishaFantasyAvatar");
      const avatarIndex = Number(saved);

      if (
        saved !== null &&
        Number.isInteger(avatarIndex) &&
        avatarIndex >= 0 &&
        avatarIndex < avatars.length
      ) {
        hero.textContent = avatars[avatarIndex];
      }
    } catch (error) {}
  }

  /* ---------- Refresh ---------- */

  function refresh() {
    if (!isWorldOpen()) {
      stopMoving();
      hideNearby();
      return;
    }

    refreshAvatar();
    updateHero();
    checkNearby();
  }

  window.addEventListener("storage", refresh);
  window.addEventListener("focus", refresh);
  window.addEventListener("pageshow", refresh);
  window.addEventListener("resize", checkNearby);

  const avatarButton = world.querySelector("#fw40-avatar-change");

  if (avatarButton) {
    avatarButton.addEventListener("click", function () {
      setTimeout(refreshAvatar, 50);
    });
  }

  /* ---------- World observer ---------- */

  const observer = new MutationObserver(function () {
    if (isWorldOpen()) {
      refresh();
    } else {
      stopMoving();
      hideNearby();
    }
  });

  observer.observe(world, {
    attributes: true,
    attributeFilter: ["class"]
  });

  /* ---------- Public API ---------- */

  window.andishaCityLifeRefresh = refresh;

  window.andishaCityLifeResetPosition = function () {
    stopMoving();
    x = 50;
    y = 88;
    updateHero();
    checkNearby();
  };

  updateHero();

  console.log("ANDISHA CITY LIFE V5.5 READY");

})();
