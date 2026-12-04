// 案件ページの開閉と専用URL（#work/<id>）をまとめて扱う
const Router = (() => {
  let opts = null, current = null;
  const byId = id => WORKS.find(w => w.id === id);
  function sync(origin) {
    const m = location.hash.match(/^#work\/(.+)$/);
    const w = m && byId(decodeURIComponent(m[1]));
    if (w) { if (current !== w) { current = w; opts.open(w, origin || null); } }
    else if (current) { current = null; opts.close(); }
  }
  return {
    init(o) { opts = o; addEventListener("hashchange", () => sync()); sync(); },
    // origin: クリック位置など、開く演出に使う情報
    open(w, origin) { history.pushState(null, "", "#work/" + w.id); sync(origin); },
    close() { history.pushState(null, "", location.pathname + location.search); sync(); },
  };
})();

// 案件ページで共通に使う小さな部品
const Parts = {
  esc: s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])),
  has: a => Array.isArray(a) && a.length > 0,
  isCase: w => Parts.has(w.role) || Parts.has(w.reels) || Parts.has(w.ads) || Parts.has(w.lp?.pages) || !!w.lp?.embed || Parts.has(w.banners) || Parts.has(w.youtube) || Parts.has(w.shorts?.items) || Parts.has(w.steps?.items) || Parts.has(w.pairs) || !!w.site,
  video(r, cls = "") {
    return `<video class="${cls}" src="${r.src}" poster="${r.poster || ""}" muted loop playsinline autoplay preload="metadata" aria-label="リール動画"></video>`;
  },
  // 音声のオン・オフ切り替え
  bindSound(root) {
    root.querySelectorAll("[data-sound]").forEach(b => {
      const v = root.querySelector(b.dataset.sound);
      b.onclick = () => { v.muted = !v.muted; if (!v.muted) v.play(); b.textContent = v.muted ? "音声をオン" : "音声をオフ"; b.setAttribute("aria-pressed", String(!v.muted)); };
    });
  },
  stopMedia(root) { root.querySelectorAll("video").forEach(v => v.pause()); },
};
