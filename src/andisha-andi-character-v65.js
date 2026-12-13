
"use strict";

/* =====================================================
   ANDISHA ANDI CHARACTER V6.5
   Original 3D Andi Character
   Compatible with City Life V5.5 + Hero Custom V6.4
   Correct image path: assets/audio/assets/andi/
   ===================================================== */

(function () {
  if (window.__ANDISHA_ANDI_CHARACTER_V65__) return;

  const hero = document.getElementById("andisha-city-hero-v51");

  if (!hero) {
    console.warn("ANDISHA V6.5: Hero not found.");
    return;
  }

  window.__ANDISHA_ANDI_CHARACTER_V65__ = true;

  const IMAGE_PATH =
    "./assets/audio/assets/andi/andi_transparent_background-1.png";

  /* ---------- Styles ---------- */

  const style = document.createElement("style");
  style.id = "andisha-andi-character-v65-style";

  style.textContent = `
    #andisha-city-hero-v51 {
      overflow: visible !important;
    }

    #andisha-city-hero-v51 .andisha-andi-image-v65 {
      display: block;
      width: 76px;
      height: 82px;
      max-width: none;
      object-fit: contain;
      object-position: center bottom;
      pointer-events: none;
      user-select: none;
      -webkit-user-drag: none;
      filter: drop-shadow(0 5px 5px #102d4666);
    }

    @media(max-width:370px) {
      #andisha-city-hero-v51 .andisha-andi-image-v65 {
        width: 68px;
        height: 74px;
      }
    }
  `;

  if (!document.getElementById(style.id)) {
    document.head.appendChild(style);
  }

  /* ---------- Avatar selection ---------- */

  function getAvatarIndex() {
    try {
      const value = localStorage.getItem("andishaFantasyAvatar");

      if (value === null) return 0;

      const index = Number(value);

      return Number.isInteger(index) ? index : 0;
    } catch (error) {
      return 0;
    }
  }

  /* ---------- Show original Andi ---------- */

  function showAndi() {
    if (getAvatarIndex() !== 0) return;

    const currentImage = hero.querySelector(
      ".andisha-andi-image-v65"
    );

    if (currentImage) return;

    const image = document.createElement("img");

    image.className = "andisha-andi-image-v65";
    image.src = IMAGE_PATH;
    image.alt = "اندی، قهرمان شهر هوشمند اندیشا";
    image.draggable = false;

    image.addEventListener("load", function () {
      console.log("ANDISHA V6.5: Andi image loaded.");
    });

    image.addEventListener("error", function () {
      console.error(
        "ANDISHA V6.5: Image not found:",
        IMAGE_PATH
      );
    });

    hero.replaceChildren(image);
    hero.setAttribute("aria-label", "اندی، قهرمان اندیشا");
  }

  /* ---------- Synchronize character ---------- */

  function syncCharacter() {
    if (getAvatarIndex() === 0) {
      showAndi();
    }
  }

  const observer = new MutationObserver(function () {
    syncCharacter();
  });

  observer.observe(hero, {
    childList: true
  });

  window.addEventListener("storage", syncCharacter);
  window.addEventListener("focus", syncCharacter);
  window.addEventListener("pageshow", syncCharacter);

  window.andishaAndiCharacterV65Refresh = syncCharacter;

  /* ---------- Start ---------- */

  syncCharacter();

  console.log("ANDISHA ANDI CHARACTER V6.5 READY");

})();
