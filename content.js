(() => {
  // Only run in the top-level page, not inside ads/iframes
  if (window.top !== window) return;
  if (document.getElementById("screen-buddy-host")) return;

  const host = document.createElement("div");
  host.id = "screen-buddy-host";
  host.style.cssText = `
    position: fixed;
    bottom: 16px;
    right: 16px;
    width: 96px;
    height: 96px;
    z-index: 2147483647;
    pointer-events: none;
  `;

  const shadow = host.attachShadow({ mode: "open" });

  shadow.innerHTML = `
    <style>
      svg { width: 100%; height: 100%; }

      .tail {
        transform-origin: 72px 70px;
        animation: wag 0.6s ease-in-out infinite alternate;
      }
      @keyframes wag {
        from { transform: rotate(-14deg); }
        to   { transform: rotate(14deg); }
      }

      .eye {
        transform-box: fill-box;
        transform-origin: center;
        animation: blink 4s infinite;
      }
      @keyframes blink {
        0%, 92%, 100% { transform: scaleY(1); }
        96%           { transform: scaleY(0.1); }
      }

      .dog {
        transform-origin: 50px 95px;
        animation: breathe 2s ease-in-out infinite;
      }
      @keyframes breathe {
        0%, 100% { transform: scaleY(1); }
        50%      { transform: scaleY(1.025); }
      }
    </style>

    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <g class="dog">
        <!-- tail -->
        <g class="tail">
          <path d="M72 70 Q90 58 85 42" stroke="#c98b4a" stroke-width="7"
                fill="none" stroke-linecap="round"/>
        </g>

        <!-- body and legs -->
        <ellipse cx="50" cy="72" rx="26" ry="18" fill="#e0a060"/>
        <rect x="34" y="82" width="10" height="13" rx="5" fill="#d18f4e"/>
        <rect x="56" y="82" width="10" height="13" rx="5" fill="#d18f4e"/>

        <!-- ears -->
        <ellipse cx="30" cy="36" rx="8" ry="15" fill="#b9773a"
                 transform="rotate(12 30 36)"/>
        <ellipse cx="70" cy="36" rx="8" ry="15" fill="#b9773a"
                 transform="rotate(-12 70 36)"/>

        <!-- head -->
        <circle cx="50" cy="44" r="22" fill="#e0a060"/>

        <!-- muzzle and nose -->
        <ellipse cx="50" cy="53" rx="11" ry="8" fill="#f6dcb8"/>
        <ellipse cx="50" cy="49" rx="4" ry="3" fill="#3a2a22"/>

        <!-- eyes -->
        <ellipse class="eye" cx="41" cy="41" rx="3" ry="4" fill="#2b2220"/>
        <ellipse class="eye" cx="59" cy="41" rx="3" ry="4" fill="#2b2220"/>

        <!-- smile -->
        <path d="M45 56 Q50 61 55 56" stroke="#3a2a22" stroke-width="1.5"
              fill="none" stroke-linecap="round"/>
      </g>
    </svg>
  `;

  document.documentElement.appendChild(host);
})();