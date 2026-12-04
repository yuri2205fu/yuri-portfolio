// v4 オープニング（2026-12-04 ユーザー承認の案 1。試作 _design/proto/opening2.html?o=1 から移植し、配色を O に置き換え）
// 点 → 輪 → FIND THE [REASON] / IT SELLS. → 図形（円 → 四角 → 三角 → 花）→ 点の集合 → 点の格子と波（SHAPE IT, THEN [PROVE] IT.）
// → 4 段の言葉が輪になって中央の点へ → 点が弾んで「Director.」の「.」に着地。作品は奥から飛んできてヒーローの壁に収まる。
// 中身（ヒーロー）は先に描画しておき、上に重ねた幕だけを動かす。初回のみ約 13 秒・2 回目以降（同じ訪問の中）は 0.6 秒の短縮版。
// reduced-motion では出さない。クリック・キー・スクロールで飛ばせる。外部ライブラリなし。
const Opening = (() => {
  const BEAT = 60 / 128, B = n => n * BEAT;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), seg = (t, a, b) => clamp((t - a) / (b - a)), lerp = (a, b, p) => a + (b - a) * p;
  const E = { out: p => 1 - (1 - p) ** 4, in: p => p ** 4, io: p => p < .5 ? 8 * p ** 4 : 1 - (-2 * p + 2) ** 4 / 2, o3: p => 1 - (1 - p) ** 3,
    c: p => p < .5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2, back: p => 1 + 2.2 * (p - 1) ** 3 + 1.2 * (p - 1) ** 2 };
  const vmax = () => Math.max(innerWidth, innerHeight), gut = () => Math.min(40, Math.max(16, innerWidth * .03));
  const KEY = "v4-opening-seen";

  function run(done) {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false; try { seen = sessionStorage.getItem(KEY) === "1"; } catch (e) {}
    const q = new URLSearchParams(location.search);
    if (q.has("t") || q.get("op") === "full") seen = false;        // 確認用：必ず初回版を出す
    if (q.get("op") === "short") seen = true;                       // 確認用：短縮版を出す
    // 案件ページの直リンク（採用担当に送る URL）は待たせない：短縮版にしてすぐ案件ページを開く
    if (/^#work\//.test(location.hash) && q.get("op") !== "full") seen = true;
    if (reduce) { done(); return; }
    try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
    document.body.classList.add("op-on");
    (seen ? short : full)(() => { document.body.classList.remove("op-on"); done(); });
  }

  // 2 回目以降：地の色の幕が、見出しの点へ向かって円で縮んで消える（0.6 秒）
  function short(done) {
    const st = document.createElement("div"); st.className = "op-stage"; st.setAttribute("aria-hidden", "true"); st.style.background = "var(--accent)";
    document.body.appendChild(st);
    const d = document.getElementById("hdot").getBoundingClientRect(), x = d.left + d.width / 2, y = d.top + d.height * .72, t0 = performance.now();
    (function f(now) {
      const k = E.io(clamp((now - t0) / 600));
      st.style.clipPath = `circle(${(1 - k) * vmax() * 1.5}px at ${x}px ${y}px)`;
      if (k < 1) requestAnimationFrame(f); else { st.remove(); done(); }
    })(t0);
  }

  function full(done) {
    const st = document.createElement("div"); st.className = "op-stage"; st.setAttribute("aria-hidden", "true"); document.body.appendChild(st);
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.setAttribute("width", 0); svg.setAttribute("height", 0); svg.setAttribute("aria-hidden", "true"); svg.style.position = "absolute";
    svg.innerHTML = [1, 2, 3].map(i => `<filter id="mb${i}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur id="mb${i}g" stdDeviation="0 0"/></filter>`).join("");
    document.body.appendChild(svg);
    const skip = document.createElement("button"); skip.type = "button"; skip.className = "op-skip"; skip.textContent = "Skip"; document.body.appendChild(skip);
    const fdot = document.createElement("div"); fdot.className = "op-fdot"; document.body.appendChild(fdot);
    // 四隅の表示（REEL・BPM・FRAME・タイムコード）は出さない（ユーザー決定 2026-12-04）
    const phraseHTML = (id, lines) => `<div class="cam" id="${id}">${lines.map(l => `<span class="ln">${l.map(w =>
      `<span class="bw"><span class="w"><span class="wi">${w.replace(/[\[\]]/g, "")}</span></span>${/^\[/.test(w) ? `<i class="bl"></i><i class="brr"></i>` : ""}</span>`).join("")}</span>`).join("")}</div>`;
    st.innerHTML = `<div class="L sA" id="op-a"><div class="ring" id="op-ring"></div>${[0, 1, 2, 3].map(i => `<div class="dotc" id="op-d${i}"></div>`).join("")}</div>
      <div class="L sB" id="op-b">${phraseHTML("op-p1", [["FIND", "THE", "[REASON]"], ["IT", "SELLS."]])}</div>
      <div class="L sD" id="op-c"><canvas id="op-cv"></canvas><div class="shp4" id="op-sh"><div class="bx">${[[0, 0], [50, 0], [100, 0], [0, 50], [100, 50], [0, 100], [50, 100], [100, 100]].map(([x, y]) => `<b style="left:${x}%;top:${y}%"></b>`).join("")}</div><div class="xh"></div></div><div class="rlab" id="op-rot"></div>${phraseHTML("op-p2", [["SHAPE", "IT,"], ["THEN", "[PROVE]", "IT."]])}</div>
      <div class="L sD" id="op-r"><div class="rings" id="op-rg"></div></div>
      <div class="L sK" id="op-k"></div>`;
    const $ = id => document.getElementById("op-" + id);
    const hero = document.querySelector(".hero"), h1 = hero.querySelector("h1"), hname = hero.querySelector(".name") || document.createElement("p"), hdot = document.getElementById("hdot");
    const cards = [...document.querySelectorAll("#wall img")], tch = [...h1.querySelectorAll(".ch")];
    hero.classList.add("op");
    const iris = (el, t, a, b) => { el.style.clipPath = `circle(${E.io(seg(t, a, b)) * vmax() * 1.5}px at 50% 50%)`; };
    function camera(cam, fe, kfs, appear, brAt, tb) {
      const bws = [...cam.querySelectorAll(".bw")], W = cam.offsetWidth, H = cam.offsetHeight, vw = innerWidth, vh = innerHeight;
      const sr = Math.min(1, (vw - gut() * 2) / W);
      const at = b => { let i = 0; while (i < kfs.length - 2 && b >= kfs[i + 1][0]) i++;
        const [a0, w0, s0] = kfs[i], [a1, w1, s1] = kfs[i + 1], p = E.c(seg(b, a0, a1));
        const P = (w, s) => { if (w < 0) return [W / 2, H / 2, gut() + W * sr / 2, vh / 2, s * sr];
          const e = bws[w]; return [e.offsetLeft + e.offsetWidth / 2, e.offsetTop + e.offsetHeight / 2, vw / 2, vh / 2, s]; };
        const A = P(w0, s0), Bq = P(w1, s1), v = A.map((x, k) => lerp(x, Bq[k], p));
        return [v[2] - v[0] * v[4], v[3] - v[1] * v[4], v[4]]; };
      const [x, y, s] = at(tb), [x2, y2, s2] = at(tb - (1 / 60) / BEAT);
      cam.style.transform = `translate(${x}px,${y}px) scale(${s})`;
      const bx = Math.min(30, Math.abs(x - x2) * .5 + Math.abs(s - s2) * W * .15), by = Math.min(10, Math.abs(y - y2) * .3);
      fe.setAttribute("stdDeviation", `${bx.toFixed(1)} ${by.toFixed(1)}`);
      cam.style.filter = bx + by > .4 ? `url(#${fe.parentNode.id})` : "none";
      bws.forEach((e, i) => { const q = E.out(seg(tb, appear[i], appear[i] + .3));
        e.querySelector(".wi").style.transform = `translateY(${(1 - q) * 105}%)`;
        e.querySelectorAll("i").forEach(br => { const k = E.out(seg(tb, brAt, brAt + .35)); br.style.opacity = k; br.style.transform = `scale(${lerp(1.7, 1, k)})`; }); });
    }
    const cv = $("cv"), cx = cv.getContext("2d"), fe1 = document.getElementById("mb1g"), fe2 = document.getElementById("mb2g"), fe3 = document.getElementById("mb3g");
    const seeds = cards.map((_, i) => ({ a: i * 2.399, r: .5 + (i * 37 % 100) / 100 * .6, z: (i * 53 % 100) / 100, rot: ((i * 71 % 80) - 40) }));
    const cs = getComputedStyle(document.documentElement), RED = cs.getPropertyValue("--accent").trim(), CREAM = cs.getPropertyValue("--bg").trim(), INK = cs.getPropertyValue("--ink").trim(), PINK = cs.getPropertyValue("--pink").trim();
    const rgb = h => { const n = parseInt(h.replace("#", ""), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
    const mix = (a, b, p) => { const A = rgb(a), Bc = rgb(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, Bc[i], p))).join(",")})`; };
    const TAU = Math.PI * 2;
    const SHP = [() => 1,
      th => Math.pow(Math.abs(Math.cos(th)) ** 4 + Math.abs(Math.sin(th)) ** 4, -.25) / 1.19,
      th => { const a = (((th + Math.PI / 2) % (TAU / 3)) + TAU / 3) % (TAU / 3) - Math.PI / 3; return .84 * (.5 / Math.cos(a)) + .16 * .62; },
      th => .66 + .34 * Math.sqrt(Math.abs(Math.cos(3 * th)))];
    const SCOL = [RED, CREAM, PINK, RED], SNAME = ["CIRCLE", "SQUARE", "TRIANGLE", "FLOWER"], MT = [[10.4, 10.8], [11.0, 11.4], [11.6, 12.0]];
    const rotAt = t => E.io(seg(t, B(10.1), B(12.0))) * 300 + E.io(seg(t, B(12.0), B(12.9))) * 24;
    const shapeFn = t => { const m = MT.map(([a, b]) => E.io(seg(t, B(a), B(b))));
      return { r: th => { let v = SHP[0](th); m.forEach((p, i) => { if (p > 0) v = lerp(v, SHP[i + 1](th), p); }); return v; },
        col: (c => `rgb(${c.map(Math.round).join(",")})`)(m.reduce((c, p, i) => p > 0 ? c.map((v, k) => lerp(v, rgb(SCOL[i + 1])[k], p)) : c, rgb(RED))), name: SNAME[m.filter(p => p > .5).length] }; };
    const path = (X, Y, S, rot, fn) => { cx.beginPath(); for (let i = 0; i <= 120; i++) { const th = i / 120 * TAU, rr = fn(th) * S; cx.lineTo(X + Math.cos(th + rot) * rr, Y + Math.sin(th + rot) * rr); } cx.closePath(); };
    const RW = [{ w: ["CREATIVE DIRECTION", "LANDING PAGES", "REELS & ADS"], o: 0, k: .40, fs: 40, dir: 1 },
      { w: ["INSIGHT", "SCRIPT", "STORYBOARD"], o: 1, k: .315, fs: 32, dir: -1 },
      { w: ["CVR", "CPA", "ROAS"], o: 0, k: .235, fs: 28, dir: 1 },
      { w: ["CODE", "DESIGN", "DATA"], o: 1, k: .16, fs: 22, dir: -1 }];
    let RG = null, CL = null, GR = null, tgt = null, dt = null;
    function buildRings() {
      const m = Math.min(innerWidth, innerHeight), sc = m / 900, box = $("rg");
      RG = RW.map(r => {
        let fz = Math.max(11, r.fs * sc); const R = r.k * m, C = TAU * R;
        const unit = []; r.w.forEach(w => { [...w].forEach(c => unit.push(c)); unit.push("•"); });
        const el = document.createElement("div"); el.className = "rw" + (r.o ? " o" : ""); el.style.fontSize = fz + "px"; box.appendChild(el);
        const mk = c => { const s = document.createElement("span"); s.className = c === "•" ? "sep" : "rc"; if (c !== "•") s.textContent = c; el.appendChild(s); return s; };
        const spans = unit.map(mk), uw = () => spans.reduce((a, s) => a + s.offsetWidth, 0) * 1.2;
        if (uw() > C) { fz *= C / uw() * .95; el.style.fontSize = fz + "px"; }
        const n = Math.max(1, Math.floor(C / uw())); for (let k = 1; k < n; k++) unit.forEach(c => spans.push(mk(c)));
        const ws = spans.map(s => s.offsetWidth), gap = (C - ws.reduce((a, b) => a + b, 0)) / spans.length;
        let acc = 0; const pos = ws.map(w => { const c = acc + w / 2; acc += w + gap; return c; });
        return { el, spans, ws, pos, R, C, fz, dir: r.dir, h: spans[0].offsetHeight };
      });
    }
    const P1 = 3.8, P2 = 14.4, DUR = B(27.72);
    function render(t) {
      const tb = t / BEAT, W = innerWidth, H = innerHeight, CX = W / 2, CY = H / 2, M = Math.min(W, H);
      if (!tgt) { tgt = cards.map(im => { const r = im.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
        hdot.style.transform = "none"; const r = hdot.getBoundingClientRect(), fs = parseFloat(getComputedStyle(h1).fontSize);
        dt = { x: r.left + r.width / 2, y: r.bottom - fs * .2, d: fs * .17 }; hdot.style.transform = ""; }
      const g = E.io(seg(t, B(.6), B(2.2)));
      [0, 1, 2, 3].forEach(i => { const d = $("d" + i), a = i * Math.PI / 2 + t * 1.6, r = (1 - g) * 80, sz = 14 + g * 14;
        d.style.width = d.style.height = sz + "px"; d.style.margin = `${-sz / 2}px 0 0 ${-sz / 2}px`;
        d.style.transform = `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) scale(${E.back(seg(t, B(i * .25), B(i * .25 + .7)))})`; });
      const rr = E.io(seg(t, B(2.2), B(3.6))) * M * .42, ring = $("ring");
      ring.style.width = ring.style.height = rr * 2 + "px"; ring.style.margin = `${-rr}px 0 0 ${-rr}px`; ring.style.opacity = rr > 2 ? 1 : 0;
      iris($("b"), t, B(3.2), B(4.4));
      camera($("p1"), fe1, [[0, 0, 5.5], [.6, 0, 2.6], [1.13, 0, 2.6], [1.63, 1, 2.4], [2.16, 1, 2.4], [2.66, 2, 2.2], [3.19, 2, 2.2], [3.89, -1, 1], [5.09, -1, 1], [5.79, 2, 8]].map(([b, w, s]) => [b + P1, w, s]),
        [0, 1.23, 2.26, 3.7, 4.1].map(b => b + P1), P1 + 4.4, tb);
      iris($("c"), t, B(9.1), B(10.0));
      const lay = $("c"), cream = t >= B(12.9);
      lay.style.background = cream ? CREAM : ""; lay.style.color = cream ? RED : "";
      const S = M * .2, sIn = E.back(seg(t, B(9.4), B(10.1))), rot = rotAt(t), rad = rot * Math.PI / 180, sf = shapeFn(t);
      const sh = $("sh"), boxOn = 1 - seg(t, B(12.0), B(12.3));
      sh.style.width = sh.style.height = S * 2 + "px"; sh.style.margin = `${-S}px 0 0 ${-S}px`;
      sh.style.transform = `rotate(${rot}deg) scale(${sIn})`; sh.style.opacity = t > B(9.4) ? boxOn : 0;
      const lb = $("rot"); lb.style.left = Math.min(CX + S * 1.2, W - 150) + "px"; lb.style.top = Math.max(60, CY - S * 1.7 - 44) + "px";
      lb.style.opacity = t > B(9.6) ? boxOn : 0;
      lb.innerHTML = `ROT ${(rot % 360).toFixed(1).padStart(5, "0")}°<span>SHAPE ${sf.name}</span>`;
      if (t > B(9.1) && t < B(21.6)) {
        const dpr = Math.min(2, devicePixelRatio || 1);
        if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
        cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H); cx.globalAlpha = 1;
        const fillA = 1 - seg(t, B(12.15), B(12.45));
        if (t < B(12.5) && fillA > 0) {
          const w = rot - rotAt(t - 1 / 60);
          for (let k = 4; k >= 1; k--) { const a = clamp(Math.abs(w) / 4) * .5 * (1 - k / 5); if (a < .02) continue;
            path(CX, CY, S * sIn * (1 + k * .03), rad - k * w * Math.PI / 180 * 1.6, sf.r); cx.strokeStyle = sf.col; cx.globalAlpha = a * fillA; cx.lineWidth = 1.2; cx.stroke(); }
          path(CX, CY, S * sIn, rad, sf.r); cx.fillStyle = sf.col; cx.globalAlpha = fillA; cx.fill(); cx.globalAlpha = 1;
        }
        if (t >= B(12.0)) {
          if (!CL) { CL = []; const c = S * .032; for (let i = 0; ; i++) { const rl = c * Math.sqrt(i); if (rl > S) break; const th = i * 2.39996; if (rl <= SHP[3](th) * S * .97) CL.push({ th, rl }); } CL.rd = c * .45; }
          if (!cream) {
            CL.forEach(p => { const q = E.back(seg(t, B(12.0) + p.rl / S * B(.3), B(12.3) + p.rl / S * B(.3)));
              if (q <= 0) return; cx.fillStyle = RED; cx.beginPath(); cx.arc(CX + Math.cos(p.th + rad) * p.rl, CY + Math.sin(p.th + rad) * p.rl, CL.rd * q, 0, TAU); cx.fill(); });
          } else {
            const gp = Math.max(26, M / 20);
            if (!GR) { const srt = CL.map(p => ({ x: CX + Math.cos(p.th + rad) * p.rl, y: CY + Math.sin(p.th + rad) * p.rl, a: Math.atan2(Math.sin(p.th + rad), Math.cos(p.th + rad)) })).sort((a, b) => a.a - b.a);
              GR = []; let mx = 0;
              for (let y = gp / 2; y < H; y += gp) for (let x = gp / 2; x < W; x += gp) { if (y < 52 || y > H - 52) continue;
                const a = Math.atan2(y - CY, x - CX), d = Math.hypot(x - CX, y - CY); mx = Math.max(mx, d);
                GR.push({ x, y, d, s: srt[clamp(Math.floor((a + Math.PI) / TAU * srt.length), 0, srt.length - 1)] }); }
              GR.mx = mx; }
            const r0 = gp * .08, T = t - B(14.0), amp = E.io(seg(t, B(14.0), B(16.0))), bIn = seg(t, B(14.0), B(14.8));
            const bandX = (y, ph) => W * (-.15 + 1.3 * ((T * .17 + ph) % 1)) + W * .13 * Math.sin(y / H * 3.4 + T * 1.4);
            GR.forEach(p => { const a0 = B(12.9) + p.d / GR.mx * B(.35), q = E.o3(seg(t, a0, a0 + B(.75)));
              let x = lerp(p.s.x, p.x, q), y = lerp(p.s.y, p.y, q), r = lerp(CL.rd, r0, q), col = mix(RED, INK, clamp(q / .4));
              if (T > 0) { const z = Math.sin(p.x / W * 4.2 - T * 2.2 + p.y / H * 2.6) * amp; y += z * gp * .45; r *= 1 + .45 * z;
                const f = Math.max(...[0, .55].map(ph => clamp(1 - Math.abs(p.x - bandX(p.y, ph)) / (gp * 3)))) ** 1.6 * bIn, cr = Math.max(0, z) ** 4 * .55;
                r *= 1 + 1.1 * f; col = mix(INK, RED, Math.max(f ** .6, cr)); }
              cx.fillStyle = col; cx.beginPath(); cx.arc(x, y, Math.max(.5, r), 0, TAU); cx.fill(); });
          }
        }
      }
      camera($("p2"), fe2, [[0, 0, 4.5], [.6, 0, 2.4], [1.13, 0, 2.4], [1.63, 1, 2.4], [2.16, 1, 2.4], [2.66, 2, 2.2], [3.19, 2, 2.2], [3.69, 3, 2.2], [4.22, 3, 2.2], [4.92, -1, 1], [5.92, -1, 1], [6.62, 3, 7]].map(([b, w, s]) => [b + P2, w, s]),
        [0, 1.23, 2.26, 3.29, 4.7].map(b => b + P2), P2 + 5.0, tb);
      $("p2").style.opacity = t > B(P2 - .1) ? 1 : 0;
      iris($("r"), t, B(20.6), B(21.4));
      if (t > B(20.6)) {
        if (!RG) buildRings();
        const bend = E.io(seg(t, B(22.4), B(23.2))), col = seg(t, B(24.2), B(25.12)), cE = col * col, kS = 1 - cE;
        RG.forEach((r, i) => {
          const yRow = CY + (i - 1.5) * RG[0].fz * 1.8, ent = E.o3(seg(t, B(20.9 + i * .12), B(21.9 + i * .12)));
          const sh = r.dir * ((t - B(20.9)) * 70 * (M / 900) - (1 - ent) * W * .9 + cE * r.C * .7);
          r.el.style.opacity = ent * (1 - seg(col, .85, 1));
          r.spans.forEach((s, j) => { const u = (((r.pos[j] + sh) % r.C) + r.C) % r.C - r.C / 2; let x, y, a = 0;
            if (bend < .001) { x = CX + u; y = yRow; }
            else { const rho = r.R / bend, top = lerp(yRow, CY - r.R, bend); a = u / rho; x = CX + rho * Math.sin(a); y = top + rho * (1 - Math.cos(a)); }
            x = CX + (x - CX) * kS; y = CY + (y - CY) * kS;
            s.style.transform = `translate(${(x - r.ws[j] / 2).toFixed(1)}px,${(y - r.h / 2).toFixed(1)}px) rotate(${a.toFixed(4)}rad) scale(${kS.toFixed(3)})`; });
        });
        const eb = (1 - seg(t, B(20.9), B(21.8))) * 26; fe3.setAttribute("stdDeviation", `${eb.toFixed(1)} 0`);
        $("rg").style.filter = [eb > .4 ? "url(#mb3)" : "", cE > .02 ? `blur(${(cE * 4).toFixed(1)}px)` : ""].join(" ").trim() || "none";
      }
      const d0 = 55 * (M / 900), dIn = E.back(seg(t, B(23.0), B(23.5))), jp = seg(t, B(25.12), B(26.62)), landed = t >= B(26.62);
      if (t > B(23.0) && !landed) {
        const pos = j => [lerp(CX, dt.x, E.io(j)) + W * .14 * Math.sin(Math.PI * Math.min(1, j * 1.8)), lerp(CY, dt.y, j * j) - H * .3 * Math.sin(Math.PI * Math.min(1, j * 1.15))];
        const [x, y] = pos(jp), d = lerp(d0 * dIn, dt.d, E.io(jp)), [x2, y2] = pos(seg(t - 1 / 60, B(25.12), B(26.62)));
        const v = Math.hypot(x - x2, y - y2), ang = Math.atan2(y - y2, x - x2), str = Math.min(.9, v * .03);
        fdot.style.opacity = 1; fdot.style.width = fdot.style.height = d + "px";
        fdot.style.transform = `translate(${x - d / 2}px,${y - d / 2}px) rotate(${ang}rad) scale(${1 + str},${1 - str * .45})`;
      } else fdot.style.opacity = 0;
      iris($("k"), t, B(25.02), B(25.47));
      const c11 = Math.cos(11 * Math.PI / 180), s11 = Math.sin(11 * Math.PI / 180);
      cards.forEach((c, i) => { const s0 = seeds[i], T = tgt[i];
        const a = B(25.12) + s0.z * B(.7), p = seg(t, a, a + B(1.7)), q = E.o3(p);
        const sx = CX + Math.cos(s0.a) * s0.r * W * .45, sy = CY + Math.sin(s0.a) * s0.r * H * .45;
        const dx = (sx - T.x) * (1 - q), dy = (sy - T.y) * (1 - q), lx = c11 * dx - s11 * dy, ly = s11 * dx + c11 * dy;
        c.style.transform = `translate3d(${lx}px,${ly}px,${lerp(-3200, 0, q)}px) rotateZ(${s0.rot * (1 - q)}deg)`;
        c.style.opacity = p <= 0 ? 0 : Math.min(1, p * 4); });
      const sq = Math.sin(Math.PI * seg(t, B(26.62), B(27.12)));
      tch.forEach((c, i) => { if (c === hdot) { c.style.opacity = landed ? 1 : 0; c.style.transform = landed ? `scale(${1 + sq * .35},${1 - sq * .3})` : "none"; return; }
        const d = (i * 7 % tch.length) * .015, q = E.io(seg(t, B(25.52) + d, B(26.32) + d)); c.style.transform = `translateY(${(1 - q) * 110}%)`; });
      h1.style.fontStretch = `${lerp(110, 75, E.io(seg(t, B(25.62), B(26.52))))}%`;
      h1.querySelectorAll(".kl").forEach(l => l.style.clipPath = t > B(26.62) ? "none" : "");
      const nm = E.out(seg(t, B(26.22), B(26.82))); hname.style.opacity = nm; hname.style.transform = `translateY(${(1 - nm) * 12}px)`;
      skip.style.opacity = 1 - seg(t, B(25.72), B(26.72));      // 着地の前に Skip を消して、ヒーローに重ねない
    }
    let t0 = null, over = false;
    function finish() {
      if (over) return; over = true;
      hero.classList.remove("op"); cards.forEach(c => c.style.cssText = ""); tch.forEach(c => c.style.cssText = "");
      hname.style.cssText = ""; h1.style.fontStretch = ""; h1.querySelectorAll(".kl").forEach(l => l.style.clipPath = "");
      [st, svg, skip, fdot].forEach(el => el.remove());
      removeEventListener("keydown", onKey); removeEventListener("pointerdown", finish, true); removeEventListener("wheel", finish); removeEventListener("touchmove", finish);
      done();
    }
    // 飛ばす手段：幕のクリック・Skip・キー（Esc／Enter／Space／Tab）・ホイール・タッチ（brief：クリック・キー・スクロール）
    const onKey = e => { if (["Escape", "Enter", " ", "Tab"].includes(e.key)) { e.preventDefault(); finish(); } };
    skip.onclick = finish; addEventListener("pointerdown", finish, true);   // 幕の上に持ち上げたヒーローの文字・壁をクリックしても飛ばせるよう、画面全体で受ける
    addEventListener("keydown", onKey); addEventListener("wheel", finish, { passive: true }); addEventListener("touchmove", finish, { passive: true });
    skip.focus({ preventScroll: true });
    // 確認用：?t=秒 でその時刻に止める（撮影用。通常の閲覧では使わない）
    const FIX = new URLSearchParams(location.search).get("t");
    document.fonts.ready.then(() => {
      if (over) return;   // フォントを待つ間に飛ばされたときは描かない（消した幕に触らない）
      if (FIX !== null) { render(Math.min(+FIX, DUR)); if (+FIX >= DUR) finish(); return; }
      (function frame(now) { if (over) return; if (t0 === null) t0 = now; const t = (now - t0) / 1000; render(Math.min(t, DUR)); if (t < DUR) requestAnimationFrame(frame); else finish(); })(performance.now());
    });
  }
  return { run };
})();
