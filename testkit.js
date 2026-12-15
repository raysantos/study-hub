/* Study Hub test kit: the Map Skills / Long Division test format for every test page.
   Set window.TEST in a script before loading testkit.css's partner testkit.js:
     window.TEST = ({ key: "abc-attempts", title: "Topic Name Practice Test", sub: "optional one line",
               parts: [ { title: "Part A: …", hint: "…", html: "optional extra content", qs: [ … ] } ] })
   parts can also be a function that returns that array; it is called with Math.random seeded,
   so random tests come back with the same numbers when a saved test is reopened.
   Question types:
     { t: "pick",   pre: "text before the blank", post: "text after", ans: "word", bank: ["word", …], why: "" }
     { t: "write",  pre, post, ans: "answer" or ["ok1","ok2"], num: true (number pad), w: "6em", why }
     { t: "choice", q: "question", opts: ["a","b"], ans: 0, why }
     { t: "tf",     q: "statement", ans: true, why }
     { t: "multi",  q: "question", opts: [ … ], ans: [ indexes ], why }
     { t: "custom", body: "html with inputs", check(el) { return { s: 0 | 0.5 | 1, tip: "" } }, key: "how to solve" }
   Scores are kept in localStorage[key] as [{score,total,at,missed}], which the hub reads. */
(() => {
  const $ = id => document.getElementById(id);
  const esc = x => String(x).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const seeded = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const norm = (v, num) => { let s = String(v ?? "").trim().toLowerCase(); if (num) s = s.replace(/[,$\s]/g, ""); return s.replace(/\s+/g, " ").replace(/\s*,\s*/g, ", ").replace(/[.]$/, ""); };

  window.TestKit = function (cfg) {
    const PK = cfg.key.replace(/-attempts$/, "") + "-progress";
    let parts = [], flat = [], ans = {}, seed = 0, checked = false, restoring = false, lastWrong = [];

    document.title = cfg.title;
    const root = document.createElement("div");
    root.innerHTML = `<div class="wrap"><h1>${cfg.title}</h1>${cfg.sub ? `<p class="sub">${cfg.sub}</p>` : ""}<div id="tk"></div></div>
<div class="dlg" id="dlg" hidden><div class="dbox" role="dialog" aria-modal="true" aria-labelledby="dt"><h2 id="dt"></h2><p id="dm"></p><div class="dl" id="dl"></div><div class="dact"><button class="tab" id="dno"></button><button class="btn" id="dok"></button></div></div></div>
<div class="bar" id="bar"><section class="hist" id="hist" hidden><div class="hin"><h2>Past tries</h2><p class="hint">Your scores on this iPad.</p><ol id="hlist"></ol><p class="hint" id="hnone">No tries yet.</p></div></section><div class="in"><span id="score"></span><button class="tab" id="htab" aria-expanded="false" aria-controls="hist">Past tries</button><button class="btn" id="check">Check answers</button><button class="btn alt" id="reset" hidden>Try again</button><span id="saved"></span></div></div>`;
    const first = document.body.querySelector("script");
    while (root.firstChild) document.body.insertBefore(root.firstChild, first);
    const tk = $("tk"), score = $("score"), check = $("check"), reset = $("reset"), saved = $("saved"), bar = $("bar"), dlg = $("dlg");

    function gen(sd) {
      seed = sd; const R = Math.random; Math.random = seeded(sd);
      try { parts = typeof cfg.parts === "function" ? cfg.parts() : cfg.parts; } finally { Math.random = R; }
      flat = []; parts.forEach(p => p.qs.forEach(q => flat.push(q)));
    }
    function qHtml(q, i) {
      const n = `<span class="n">${i + 1}.</span>`, fb = `<div class="fb"></div>`;
      if (q.t === "pick") return `<div class="q" id="q${i}">${n}${q.pre} <button class="bl empty" data-b="${i}" aria-label="Blank ${i + 1}: tap to pick">tap to pick</button>${q.post && !/^[.,?!]/.test(q.post) ? " " : ""}${q.post || ""}<div class="chips">${q.bank.map(w => `<button data-i="${i}" data-w="${esc(w)}">${w}</button>`).join("")}</div>${fb}</div>`;
      if (q.t === "write") return `<div class="q" id="q${i}">${n}${q.pre} <input class="bl wr" data-wi="${i}" ${q.num ? 'inputmode="numeric"' : 'autocapitalize="off"'} autocomplete="off" spellcheck="false" style="width:${q.w || "8em"}" aria-label="Answer ${i + 1}"> ${q.post || ""}${fb}</div>`;
      if (q.t === "choice" || q.t === "tf") { const o = q.t === "tf" ? ["True", "False"] : q.opts; return `<div class="q" id="q${i}">${n}${q.q}<div class="tf">${o.map((x, j) => `<button data-i="${i}" data-c="${j}">${x}</button>`).join("")}</div>${fb}</div>`; }
      if (q.t === "multi") return `<div class="q multi" id="q${i}">${n}${q.q}<div class="chips">${q.opts.map((x, j) => `<button data-i="${i}" data-m="${j}">${x}</button>`).join("")}</div>${fb}</div>`;
      return `<div class="q custom" id="q${i}" data-i="${i}">${n}${q.body}${fb}</div>`;
    }
    function render() {
      let k = 0;
      tk.innerHTML = parts.map(p => `<h2>${p.title}</h2>${p.hint ? `<p class="hint">${p.hint}</p>` : ""}${p.html || ""}<div>${p.qs.map(q => qHtml(q, k++)).join("")}</div>`).join("");
    }
    const correct = q => q.t === "tf" ? (q.ans ? 0 : 1) : q.ans;
    const need = q => q.need || q.ans.length;
    const customVals = el => [...el.querySelectorAll("input,select")].map(x => x.type === "radio" || x.type === "checkbox" ? x.checked : x.value);
    function isAnswered(i) {
      const q = flat[i], a = ans[i];
      if (q.t === "multi") return Array.isArray(a) && a.length === need(q);
      if (q.t === "custom") { if (q.answered) return q.answered($("q" + i)); return Array.isArray(a) && a.some(v => v === true || (typeof v === "string" && v.trim())); }
      return a !== undefined && a !== "";
    }
    function count() {
      const n = flat.filter((_, i) => isAnswered(i)).length;
      if (!checked) score.textContent = `${n} of ${flat.length} answered`;
      if (!checked && !restoring) try { localStorage.setItem(PK, JSON.stringify({ seed, ans })); } catch (e) {}
    }
    function apply(i) {
      const q = flat[i], a = ans[i], el = $("q" + i); if (!el || a === undefined) return;
      if (q.t === "pick") { const bl = el.querySelector(".bl"); bl.textContent = a; bl.classList.remove("empty"); el.querySelectorAll(".chips button").forEach(x => x.classList.toggle("on", x.dataset.w === a)); }
      else if (q.t === "write") el.querySelector(".wr").value = a;
      else if (q.t === "choice" || q.t === "tf") el.querySelectorAll(".tf button").forEach(x => x.classList.toggle("on", +x.dataset.c === a));
      else if (q.t === "multi") el.querySelectorAll(".chips button").forEach(x => x.classList.toggle("on", a.includes(+x.dataset.m)));
      else el.querySelectorAll("input,select").forEach((x, j) => { if (x.type === "radio" || x.type === "checkbox") x.checked = !!a[j]; else x.value = a[j] ?? ""; });
    }

    tk.addEventListener("click", e => {
      if (checked) return; const b = e.target.closest("button"); if (!b) return;
      const q = b.closest(".q"), i = +b.dataset.i;
      if (b.dataset.b !== undefined) {
        const was = q.classList.contains("pick");
        document.querySelectorAll(".q.pick").forEach(x => { x.classList.remove("pick"); x.querySelector(".bl").classList.remove("open"); });
        if (!was) { q.classList.add("pick"); b.classList.add("open"); }
        return;
      }
      if (b.dataset.w !== undefined) {
        ans[i] = b.dataset.w; apply(i); q.classList.remove("pick"); q.querySelector(".bl").classList.remove("open");
        const nx = document.querySelector(`#q${i + 1} .bl.empty`); if (nx) nx.click();
        count(); return;
      }
      if (b.dataset.c !== undefined) { ans[i] = +b.dataset.c; apply(i); count(); return; }
      if (b.dataset.m !== undefined) {
        const m = +b.dataset.m, a = (ans[i] || []).slice(), k = a.indexOf(m);
        if (k >= 0) a.splice(k, 1); else if (a.length < need(flat[i])) a.push(m);
        ans[i] = a; apply(i); count();
      }
    });
    const onInput = e => {
      if (checked) return; const t = e.target;
      if (t.classList.contains("wr")) { const i = +t.dataset.wi; if (t.value.trim()) ans[i] = t.value; else delete ans[i]; count(); return; }
      const q = t.closest(".q.custom"); if (q) { ans[+q.dataset.i] = customVals(q); count(); }
    };
    tk.addEventListener("input", onInput); tk.addEventListener("change", onInput);

    function grade(i) {
      const q = flat[i], a = ans[i], el = $("q" + i), fb = el.querySelector(".fb"); let s = 0, msg = "";
      if (q.t === "pick") { s = a === q.ans ? 1 : 0; msg = `The answer is “${q.ans}.”`; }
      else if (q.t === "write") { const ok = [].concat(q.ans); s = ok.some(x => norm(x, q.num) === norm(a, q.num)) ? 1 : 0; msg = `The answer is “${ok[0]}.”`; }
      else if (q.t === "choice" || q.t === "tf") { s = a === correct(q) ? 1 : 0; msg = `The answer is “${q.t === "tf" ? (q.ans ? "True" : "False") : q.opts[q.ans]}.”`; }
      else if (q.t === "multi") { const set = new Set(a || []); s = set.size === q.ans.length && q.ans.every(x => set.has(x)) ? 1 : 0; msg = `The answers are ${q.ans.map(x => q.opts[x]).join(", ")}.`; }
      else { const r = q.check(el) || {}; s = r.s || 0; msg = [r.tip, q.key].filter(Boolean).join(" "); }
      el.className = el.className.replace(/\s*\b(ok|bad|pick)\b/g, "") + (s === 1 ? " ok" : " bad");
      fb.textContent = s === 1 ? "✓ Correct!" : (s > 0 ? "½ Almost! " : "✗ ") + msg + (q.why && q.t !== "custom" ? " " + q.why : "");
      el.querySelectorAll("button,input,select").forEach(x => x.disabled = true);
      return s;
    }
    function doCheck() {
      checked = true; try { localStorage.removeItem(PK); } catch (e) {}
      document.querySelectorAll(".q.pick").forEach(x => x.classList.remove("pick"));
      let right = 0; const wrong = [];
      flat.forEach((_, i) => { const s = grade(i); right += s; if (s < 1) wrong.push(i + 1); });
      const total = flat.length, pct = right / total, pp = Math.round(pct * 100); lastWrong = wrong;
      score.innerHTML = `<span class="big">${pp}%</span> ${pct === 1 ? "Perfect! \u{1F389}" : pct >= .8 ? "Great job!" : pct >= .6 ? "Good try!" : "Keep practicing!"}${wrong.length ? ' <button class="seew" id="seew">See what’s wrong</button>' : ""}`;
      check.hidden = true; reset.hidden = false;
      const rec = { score: right, total, at: Date.now(), missed: wrong.join(", ") };
      hist.unshift(rec); try { localStorage.setItem(cfg.key, JSON.stringify(hist.slice(0, 30))); } catch (e) {}
      showHist(); saved.textContent = "Score saved ✓";
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function openDlg(t, msg, nums, ok, no) {
      $("dt").textContent = t; $("dm").textContent = msg;
      $("dl").innerHTML = nums.map(n => `<button data-go="q${n - 1}">#${n}</button>`).join("");
      $("dok").hidden = !ok; $("dok").textContent = ok || ""; $("dno").textContent = no; dlg.hidden = false; $("dno").focus();
    }
    const closeD = () => { dlg.hidden = true; };
    check.addEventListener("click", () => {
      const m = flat.map((_, i) => i).filter(i => !isAnswered(i)).map(i => i + 1);
      if (m.length) openDlg(`You skipped ${m.length} question${m.length > 1 ? "s" : ""}`, "Tap a number to go back to it:", m, "Check anyway", "Go back");
      else openDlg("Did you check your work?", `You answered all ${flat.length} questions. Go back and look over your answers before you check.`, [], "Yes, check my answers", "Let me look again");
    });
    score.addEventListener("click", e => { if (e.target.closest("#seew")) openDlg(`${lastWrong.length} to fix`, "Tap a number to see the question and the right answer:", lastWrong, "", "Close"); });
    $("dno").addEventListener("click", closeD);
    dlg.addEventListener("click", e => { if (e.target === dlg) closeD(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !dlg.hidden) closeD(); });
    $("dok").addEventListener("click", () => { closeD(); doCheck(); });
    $("dl").addEventListener("click", e => {
      const b = e.target.closest("[data-go]"); if (!b) return; closeD(); const el = $(b.dataset.go);
      el.scrollIntoView({ behavior: "smooth", block: "center" }); el.classList.add("flash"); setTimeout(() => el.classList.remove("flash"), 1600);
      const inp = el.querySelector("input:not(:disabled)"); if (inp && !checked) setTimeout(() => inp.focus({ preventScroll: true }), 500);
    });
    reset.addEventListener("click", () => {
      checked = false; ans = {}; try { localStorage.removeItem(PK); } catch (e) {}
      gen(Date.now() | 0); render(); count(); check.hidden = false; reset.hidden = true; saved.textContent = ""; window.scrollTo({ top: 0 });
    });

    let hist = [];
    try { hist = JSON.parse(localStorage.getItem(cfg.key) || "[]"); } catch (e) {}
    const htab = $("htab"), histEl = $("hist");
    function showHist() {
      htab.textContent = hist.length ? `Past tries (${Math.min(hist.length, 15)})` : "Past tries"; $("hnone").hidden = !!hist.length;
      $("hlist").innerHTML = hist.slice(0, 15).map(r => {
        const d = new Date(r.at), pp = Math.round((+r.score || 0) / (+r.total || 1) * 100);
        const when = `${esc(d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" }))} ${esc(d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }))}`;
        return `<li>${r.missed ? `<details><summary><span class="s">${pp}%</span><span class="t">${when}</span></summary><div class="miss">Missed #${esc(r.missed)}</div></details>` : `<div class="row1"><span class="s">${pp}%</span><span class="t">${r.at ? "All right! · " + when : "All right!"}</span></div>`}</li>`;
      }).join("");
    }
    htab.addEventListener("click", () => { const open = histEl.hidden; histEl.hidden = !open; bar.classList.toggle("hopen", open); htab.classList.toggle("on", open); htab.setAttribute("aria-expanded", String(open)); });
    showHist();

    let prog = null; try { prog = JSON.parse(localStorage.getItem(PK) || "null"); } catch (e) {}
    gen(prog && prog.seed ? prog.seed : (Date.now() | 0)); render();
    if (prog && prog.ans) { restoring = true; ans = prog.ans; Object.keys(ans).forEach(k => { if (flat[k]) apply(+k); else delete ans[k]; }); restoring = false; if (Object.keys(ans).length) saved.textContent = "Welcome back! Your answers were saved."; }
    count();
    // Like Map Skills: the bar shows only the count until you scroll to the end.
    const atEnd = () => { const d = document.documentElement; bar.classList.toggle("end", scrollY + innerHeight >= d.scrollHeight - 120); };
    addEventListener("scroll", atEnd, { passive: true }); addEventListener("resize", atEnd); setTimeout(atEnd, 0);
  };
  if (window.TEST) window.TestKit(window.TEST);
})();
