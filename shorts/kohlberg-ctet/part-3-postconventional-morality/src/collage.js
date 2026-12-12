// Shared CollageBoard camera, spring motion, parallax, SVG draw-on, and editorial captions.
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const range = (t, a, b) => clamp((t - a) / Math.max(1e-5, b - a));
export const easeInOut = t => {
  t = clamp(t);
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
};

export function springOut(t) {
  t = clamp(t);
  if (t === 0 || t === 1) return t;
  const c4 = (2 * Math.PI) / 3;
  return 1 + Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4);
}

// Smooth camera interpolation across keyframes: [{t, x, y, zoom, rot}]
export function sampleCamera(keys, t) {
  if (t <= keys[0].t) return keys[0];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (t <= b.t) {
      const k = easeInOut((t - a.t) / Math.max(1e-5, b.t - a.t));
      return {
        x: lerp(a.x, b.x, k),
        y: lerp(a.y, b.y, k),
        zoom: lerp(a.zoom ?? 1, b.zoom ?? 1, k),
        rot: lerp(a.rot ?? 0, b.rot ?? 0, k),
      };
    }
  }
  return keys[keys.length - 1];
}

const SMALL = new Set(['a', 'an', 'the', 'at', 'to', 'of', 'in', 'on', 'and', 'or', 'but', 'for', 'with', 'by', 'it', 'is', 'as', 'so']);

export function buildCaptionChunks(words, maxWords = 3, maxChars = 20) {
  const chunks = [];
  let cur = [];
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    cur.push(w);
    const text = cur.map(x => x.w).join(' ');
    const stop = /[.,?!;:]$/.test(w.w);
    const dangling = SMALL.has(w.w.toLowerCase()) && i + 1 < words.length && cur.length < maxWords + 1;
    if (stop || ((cur.length >= maxWords || text.length >= maxChars) && !dangling)) {
      chunks.push({
        start: cur[0].s,
        end: (i + 1 < words.length ? words[i + 1].s : cur[cur.length - 1].e + 0.35),
        words: cur,
      });
      cur = [];
    }
  }
  if (cur.length) chunks.push({ start: cur[0].s, end: cur[cur.length - 1].e + 0.4, words: cur });
  return chunks;
}

export function renderCaptions(capEl, chunks, t) {
  const active = chunks.find(c => t >= c.start && t < c.end);
  if (!active) {
    capEl.innerHTML = '';
    return;
  }
  const inner = active.words.map(w => {
    const clean = w.w.replace(/[.,;:]+$/, '');
    const isActive = t >= w.s && t <= w.e + 0.08;
    return `<span class="cap-word ${isActive ? 'active' : ''}">${clean}</span>`;
  }).join('');
  capEl.innerHTML = `<div class="cap-pill">${inner}</div>`;
}
