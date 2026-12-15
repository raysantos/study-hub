/* Study Hub helper, loaded by every page in pages/.
   Adds the "Study Hub" back button (the home-screen app has no browser back button)
   and HubScore.save(key, score, total), which the hub reads to show scores. */
window.HubScore = {
  save(key, score, total) {
    try {
      const a = JSON.parse(localStorage.getItem(key) || "[]");
      a.unshift({ score: +score, total: +total, at: Date.now() });
      localStorage.setItem(key, JSON.stringify(a.slice(0, 30)));
    } catch (e) {}
  }
};
(() => {
  const st = document.createElement("style");
  st.textContent = `.hub-bar{position:relative;z-index:50;padding:calc(env(safe-area-inset-top) + 10px) max(16px,env(safe-area-inset-left)) 0}
.hub-back{display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 16px 0 10px;border-radius:20px;background:#d3e3fd;color:#041e49;font:500 14px/1 "Google Sans",Roboto,system-ui,sans-serif;letter-spacing:.1px;text-decoration:none;-webkit-tap-highlight-color:transparent}
.hub-back:hover{background:#c2d7fb}.hub-back:focus-visible{outline:2px solid #0b57d0;outline-offset:2px}
.hub-back svg{width:20px;height:20px;fill:currentColor}
@media print{.hub-bar{display:none}}`;
  document.head.append(st);
  const bar = document.createElement("div");
  bar.className = "hub-bar";
  bar.innerHTML = `<a class="hub-back" href="../../"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>Study Hub</a>`;
  document.body.prepend(bar);
})();
