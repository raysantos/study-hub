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
window.HubSubjects = {math:["#0b57d0","#dce8ff","#041e49","#c7d9ff"],science:["#137333","#d3f1dc","#072711","#bde6c9"],social:["#b5530b","#ffe3c9","#3d1a00","#ffd2ab"],words:["#6a3fd2","#ebe0ff","#21005d","#dccbff"],writing:["#b3165c","#ffdbea","#3e0021","#ffc6dc"],spanish:["#00796b","#cff0ec","#00201c","#b5e6e0"]}; // subject: [ink, tint, on-tint, hover]
(() => {
  const m = document.querySelector('meta[name="hub-subject"]'), c = HubSubjects[m && m.content] || HubSubjects.math;
  const r = document.documentElement.style;
  [["--acc", 0], ["--pc", 1], ["--onpc", 2], ["--m-acc", 0], ["--m-pc", 1], ["--m-onpc", 2]].forEach(([v, i]) => r.setProperty(v, c[i]));
  const st = document.createElement("style");
  st.textContent = `.hub-bar{position:relative;z-index:50;padding:calc(env(safe-area-inset-top) + 10px) max(16px,env(safe-area-inset-left)) 0}
.hub-back{display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 16px 0 10px;border-radius:20px;background:${c[1]};color:${c[2]};font:500 14px/1 "Google Sans",Roboto,system-ui,sans-serif;letter-spacing:.1px;text-decoration:none;-webkit-tap-highlight-color:transparent}
.hub-back:hover{background:${c[3]}}.hub-back:focus-visible{outline:2px solid ${c[0]};outline-offset:2px}
.hub-back svg{width:20px;height:20px;fill:currentColor}
@media print{.hub-bar{display:none}}`;
  document.head.append(st);
  const bar = document.createElement("div");
  bar.className = "hub-bar";
  bar.innerHTML = `<a class="hub-back" href="../../"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>Study Hub</a>`;
  document.body.prepend(bar);
})();
