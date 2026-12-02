(() => {
  if (window.top !== window) return;
  if (document.getElementById("screen-buddy-host")) return;

  // Sites that trigger the goodbye routine (add more here)
  const BLOCKED_SITES = ["instagram.com"];

  const W = 88;
  const H = 150;

  const host = document.createElement("div");
  host.id = "screen-buddy-host";
  host.style.cssText = `
    position: fixed;
    bottom: 16px;
    right: 16px;
    width: ${W}px;
    height: ${H}px;
    z-index: 2147483647;
    pointer-events: none;
  `;

  const shadow = host.attachShadow({ mode: "open" });
  const imgUrl = chrome.runtime.getURL("buddy.png");

  shadow.innerHTML = `
    <style>
      .root { position: relative; width: 100%; height: 100%; }

      .wrap {
        width: 100%;
        height: 100%;
        transform-origin: 50% 100%;
        animation: bob 2s ease-in-out infinite;
      }
      img {
        width: 100%;
        height: 100%;
        object-fit: contain;
        display: block;
        filter: drop-shadow(0 0 1px #fff) drop-shadow(0 0 2px #fff);
      }

      @keyframes bob {
        0%, 100% { transform: translateY(0) rotate(-1deg); }
        50%      { transform: translateY(-3px) rotate(1deg); }
      }
      @keyframes shake {
        from { transform: translateX(-2px) rotate(-2deg); }
        to   { transform: translateX(2px) rotate(2deg); }
      }
      @keyframes hop {
        0%, 100% { transform: translateY(0) rotate(-3deg); }
        50%      { transform: translateY(-8px) rotate(3deg); }
      }
      @keyframes wave {
        from { transform: rotate(-9deg); }
        to   { transform: rotate(9deg); }
      }
      @keyframes pop {
        from { transform: scale(0); }
        to   { transform: scale(1.2); }
      }
      @keyframes throb {
        from { transform: scale(1.2); }
        to   { transform: scale(0.9); }
      }

      /* ---- Angry icon ---- */
      .anger {
        position: absolute;
        top: -18px;
        right: 4px;
        width: 30px;
        height: 30px;
        opacity: 0;
      }
      .angry .anger {
        opacity: 1;
        animation: pop 0.25s ease-out, throb 0.4s 0.25s ease-in-out infinite alternate;
      }
      .angry .wrap { animation: shake 0.1s linear infinite alternate; }

      /* ---- Walking, waving, reaching up ---- */
      .walking .wrap { animation: hop 0.3s ease-in-out infinite; }
      .waving .wrap  { animation: wave 0.35s ease-in-out infinite alternate; }
      .reaching .wrap {
        animation: none;
        transition: transform 0.5s ease-out;
        transform: scaleY(1.12) translateY(-6px) rotate(-6deg);
      }

      /* ---- Speech bubble ---- */
      .bubble {
        position: absolute;
        top: 14px;
        background: #fff;
        color: #222;
        font: 700 14px/1 system-ui, sans-serif;
        padding: 8px 11px;
        border: 2px solid #222;
        border-radius: 12px;
        white-space: nowrap;
        opacity: 0;
        transform: scale(0.6);
        transition: opacity 0.2s, transform 0.2s;
      }
      .bubble.left  { right: 100%; margin-right: 6px; }
      .bubble.right { left: 100%;  margin-left: 6px; }
      .bubble.show  { opacity: 1; transform: scale(1); }
    </style>

    <div class="root">
      <svg class="anger" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        <g fill="none" stroke="#e53935" stroke-width="4" stroke-linecap="round">
          <path d="M6 12 Q12 12 12 6"/>
          <path d="M26 12 Q20 12 20 6"/>
          <path d="M6 20 Q12 20 12 26"/>
          <path d="M26 20 Q20 20 20 26"/>
        </g>
      </svg>
      <div class="bubble">Bye! 👋</div>
      <div class="wrap"><img src="${imgUrl}" alt=""></div>
    </div>
  `;

  document.documentElement.appendChild(host);

  // ---- Goodbye routine ----
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  async function runExit() {
    const root = shadow.querySelector(".root");
    const bubble = shadow.querySelector(".bubble");

    // Ask the background script where our tab is (0.5 = middle, as a fallback)
    let xFraction = 0.5;
    try {
      const info = await chrome.runtime.sendMessage({ action: "get-tab-info" });
      if (info && typeof info.xFraction === "number") xFraction = info.xFraction;
    } catch (e) {}

    // Switch from bottom/right positioning to left/top so she can travel
    const r = host.getBoundingClientRect();
    host.style.transition = "none";
    host.style.left = r.left + "px";
    host.style.top = r.top + "px";
    host.style.right = "auto";
    host.style.bottom = "auto";
    void host.offsetWidth;

    // 1. Angry
    root.classList.add("angry");
    await wait(1400);
    root.classList.remove("angry");

    // 2. Walk to the top edge, right under her tab
    const targetLeft = Math.max(0, Math.min(window.innerWidth - W, xFraction * window.innerWidth - W / 2));
    root.classList.add("walking");
    host.style.transition = "left 1.6s ease-in-out, top 1.6s ease-in-out";
    host.style.left = targetLeft + "px";
    host.style.top = "0px";
    await wait(1700);
    root.classList.remove("walking");

    // 3. Say bye and wave
    bubble.classList.add(targetLeft > 140 ? "left" : "right");
    bubble.classList.add("show");
    root.classList.add("waving");
    await wait(1700);

    // 4. Stretch up once, then close the tab
    root.classList.remove("waving");
    root.classList.add("reaching");
    await wait(600);
    chrome.runtime.sendMessage({ action: "close-tab" });
  }

  const isBlocked = BLOCKED_SITES.some(
    (d) => location.hostname === d || location.hostname.endsWith("." + d)
  );
  if (isBlocked) runExit();
})();