
"use strict";

/* =====================================================
   ANDISHA FANTASY WORLD V6.0
   Living Fantasy City
   Independent Visual Upgrade
   Compatible with City World V4.0
   Preserves City Life V5.4
   ===================================================== */

(function () {

  if (window.__ANDISHA_FANTASY_V60__) return;

  const world = document.getElementById("andisha-fantasy-world");

  if (!world) {
    console.warn("ANDISHA V6: Fantasy world not found.");
    return;
  }

  const island = world.querySelector(".fw40-island");
  const buildings = world.querySelector(".fw40-buildings");

  if (!island || !buildings) {
    console.warn("ANDISHA V6: Island or buildings not found.");
    return;
  }

  window.__ANDISHA_FANTASY_V60__ = true;

  /* ---------- Remove old V6 elements ---------- */

  const oldLayer = document.getElementById("andisha-v60-decor");
  if (oldLayer) oldLayer.remove();

  const oldStyle = document.getElementById("andisha-v60-style");
  if (oldStyle) oldStyle.remove();

  /* ---------- Styles ---------- */

  const style = document.createElement("style");
  style.id = "andisha-v60-style";

  style.textContent = `

    #andisha-fantasy-world .fw40-island {
      position: relative;
      isolation: isolate;
      box-shadow:
        0 18px 45px #101d5266,
        inset 0 2px 0 #ffffffaa,
        inset 0 -8px 20px #192e6655;
    }

    #andisha-v60-decor {
      position: absolute;
      inset: 0;
      z-index: 1;
      overflow: hidden;
      pointer-events: none;
      border-radius: inherit;
      contain: paint;
    }

    #andisha-v60-decor .v60-star {
      position: absolute;
      color: #fff7b0;
      font-size: 17px;
      text-shadow: 0 0 8px #fff2a0, 0 0 16px #ffe56b;
      animation: v60Twinkle 2.5s ease-in-out infinite;
    }

    #andisha-v60-decor .v60-cloud {
      position: absolute;
      font-size: clamp(27px, 6vw, 48px);
      opacity: .78;
      filter: drop-shadow(0 5px 5px #253d6655);
      animation: v60CloudFloat 8s ease-in-out infinite;
    }

    #andisha-v60-decor .v60-tree {
      position: absolute;
      font-size: clamp(25px, 5vw, 40px);
      filter: drop-shadow(0 5px 5px #152a4b55);
      animation: v60TreeFloat 3s ease-in-out infinite;
    }

    #andisha-v60-decor .v60-crystal {
      position: absolute;
      font-size: 25px;
      filter: drop-shadow(0 0 10px #9deeff);
      animation: v60Crystal 3s ease-in-out infinite;
    }

    #andisha-fantasy-world .fw40-buildings {
      position: relative;
      z-index: 2;
      perspective: 900px;
    }

    #andisha-fantasy-world .fw40-building {
      filter:
        drop-shadow(0 8px 5px #14254c44)
        saturate(1.12);
      transition:
        filter .3s ease,
        box-shadow .3s ease;
      backface-visibility: hidden;
    }

    @media (hover:hover) {
      #andisha-fantasy-world .fw40-building:hover {
        filter:
          drop-shadow(0 12px 8px #14254c66)
          brightness(1.12)
          saturate(1.25);
        box-shadow:
          0 0 0 2px #ffffffaa,
          0 0 22px #ffe88c88;
      }
    }

    #andisha-fantasy-world.open #andisha-v60-decor .v60-star {
      animation-duration: 1.8s;
    }

    @keyframes v60Twinkle {
      0%,100% {
        opacity: .35;
        transform: scale(.75) rotate(0deg);
      }
      50% {
        opacity: 1;
        transform: scale(1.25) rotate(25deg);
      }
    }

    @keyframes v60CloudFloat {
      0%,100% {
        transform: translateY(0) translateX(0);
      }
      50% {
        transform: translateY(-10px) translateX(7px);
      }
    }

    @keyframes v60TreeFloat {
      0%,100% {
        transform: translateY(0) rotate(-2deg);
      }
      50% {
        transform: translateY(-5px) rotate(2deg);
      }
    }

    @keyframes v60Crystal {
      0%,100% {
        transform: translateY(0) scale(.9);
        opacity: .7;
      }
      50% {
        transform: translateY(-9px) scale(1.12);
        opacity: 1;
      }
    }

    @media(prefers-reduced-motion:reduce) {
      #andisha-v60-decor *,
      #andisha-fantasy-world .fw40-building {
        animation: none !important;
        transition: none !important;
      }
    }

  `;

  document.head.appendChild(style);

  /* ---------- Decoration Layer ---------- */

  const layer = document.createElement("div");
  layer.id = "andisha-v60-decor";
  layer.setAttribute("aria-hidden", "true");

  const decorations = [
    { type: "cloud", icon: "☁️", left: "3%", top: "5%", delay: "0s" },
    { type: "cloud", icon: "☁️", left: "72%", top: "8%", delay: "2s" },
    { type: "tree", icon: "🌳", left: "2%", top: "38%", delay: "1s" },
    { type: "tree", icon: "🌲", left: "88%", top: "42%", delay: "2s" },
    { type: "tree", icon: "🌴", left: "4%", top: "76%", delay: "1.5s" },
    { type: "tree", icon: "🌳", left: "88%", top: "77%", delay: "2.5s" },
    { type: "crystal", icon: "💎", left: "18%", top: "16%", delay: "1s" },
    { type: "crystal", icon: "✨", left: "79%", top: "24%", delay: "2s" }
  ];

  decorations.forEach(function (item) {
    const element = document.createElement("span");

    element.className = "v60-" + item.type;
    element.textContent = item.icon;

    element.style.left = item.left;
    element.style.top = item.top;
    element.style.animationDelay = item.delay;

    layer.appendChild(element);
  });

  /* ---------- Magical Stars ---------- */

  const starPositions = [
    [15, 8], [35, 12], [55, 7], [83, 14],
    [25, 32], [70, 38], [10, 57], [92, 60],
    [33, 72], [62, 82], [78, 68], [48, 48]
  ];

  starPositions.forEach(function (position, index) {
    const star = document.createElement("span");

    star.className = "v60-star";
    star.textContent = index % 3 === 0 ? "✦" : "✧";

    star.style.left = position[0] + "%";
    star.style.top = position[1] + "%";
    star.style.animationDelay = (index * 0.23) + "s";

    layer.appendChild(star);
  });

  /* ---------- Insert Behind Buildings ---------- */

  island.insertBefore(layer, island.firstChild);

  /* ---------- Public API ---------- */

  window.andishaFantasyV6Refresh = function () {
    if (!world.isConnected || !island.isConnected) return;
    layer.style.display = "block";
  };

  console.log("ANDISHA FANTASY WORLD V6.0 READY");

})();
