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
window.HubSubjects = {math:["#0b57d0","#dce8ff","#041e49","#c7d9ff"],science:["#137333","#d3f1dc","#072711","#bde6c9"],social:["#b5530b","#ffe3c9","#3d1a00","#ffd2ab"],ela:["#6a3fd2","#ebe0ff","#21005d","#dccbff"],spanish:["#00796b","#cff0ec","#00201c","#b5e6e0"]}; // subject: [ink, tint, on-tint, hover]
(() => {
  const m = document.querySelector('meta[name="hub-subject"]'), c = HubSubjects[m && m.content] || HubSubjects.math;
  const r = document.documentElement.style;
  [["--acc", 0], ["--pc", 1], ["--onpc", 2], ["--m-acc", 0], ["--m-pc", 1], ["--m-onpc", 2]].forEach(([v, i]) => r.setProperty(v, c[i]));
  const st = document.createElement("style");
  st.textContent = `.hub-bar{display:flex;align-items:center;justify-content:space-between;gap:12px;position:relative;z-index:50;padding:calc(env(safe-area-inset-top) + 10px) max(16px,env(safe-area-inset-left)) 0}
.hub-back{display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 16px 0 10px;border-radius:20px;background:${c[1]};color:${c[2]};font:500 14px/1 "Google Sans",Roboto,system-ui,sans-serif;letter-spacing:.1px;text-decoration:none;-webkit-tap-highlight-color:transparent}
.hub-back:hover{background:${c[3]}}.hub-back:focus-visible{outline:2px solid ${c[0]};outline-offset:2px}
.hub-back svg{width:20px;height:20px;fill:currentColor}
.hub-rf{display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 16px 0 12px;border-radius:20px;border:1px solid ${c[0]}55;background:transparent;color:${c[0]};font:500 14px/1 "Google Sans",Roboto,system-ui,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent}
.hub-rf:hover{background:${c[1]}}.hub-rf svg{width:20px;height:20px;fill:currentColor}
@media print{.hub-bar{display:none}}`;
  document.head.append(st);
  const bar = document.createElement("div");
  bar.className = "hub-bar";
  bar.innerHTML = `<a class="hub-back" href="../../"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>Study Hub</a><button type="button" class="hub-rf" aria-label="Refresh to the latest version"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.65 6.35A7.96 7.96 0 0 0 12 4a8 8 0 1 0 7.73 10h-2.08A6 6 0 1 1 12 6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg>Refresh</button>`;
  bar.querySelector(".hub-rf").addEventListener("click", hubRefresh);
  document.body.prepend(bar);
  function hubRefresh(){ try { sessionStorage.setItem("hub-refresh", "1"); } catch (e) {} const u = location.href.split("#")[0].replace(/([?&])r=\d+&?/, "$1").replace(/[?&]$/, ""); location.replace(u + (u.indexOf("?") < 0 ? "?" : "&") + "r=" + Date.now()); }
})();
