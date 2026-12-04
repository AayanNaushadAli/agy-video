// Shared manga-pulse motion, comic speed lines, and narration captions.
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const range = (t, a, b) => clamp((t - a) / Math.max(1e-5, b - a));
export const easeOut = t => 1 - (1 - clamp(t)) ** 3;
export const easeInOut = t => {
  t = clamp(t);
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
};

export function springSlam(t) {
  t = clamp(t);
  if (t === 0 || t === 1) return t;
  const c4 = (2 * Math.PI) / 3;
  return 1 + Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4);
}

const SMALL = new Set(['a', 'an', 'the', 'at', 'to', 'of', 'in', 'on', 'and', 'or', 'but', 'for', 'with', 'by', 'it', 'is', 'as', 'so']);

export function buildCaptionChunks(words, maxWords = 3, maxChars = 19) {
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
  capEl.innerHTML = `<div class="cap-box">${inner}</div>`;
}

export function initSpeedLines(svg) {
  const cx = 540, cy = 840;
  let paths = '';
  for (let i = 0; i < 42; i++) {
    const a = (i / 42) * Math.PI * 2;
    const r0 = 420 + (i % 3) * 55;
    const r1 = 1150;
    const x0 = cx + Math.cos(a) * r0;
    const y0 = cy + Math.sin(a) * r0;
    const x1 = cx + Math.cos(a) * r1;
    const y1 = cy + Math.sin(a) * r1;
    const w = (i % 4 === 0) ? 7 : 3.5;
    paths += `<line x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#111114" stroke-width="${w}" stroke-linecap="round"/>`;
  }
  svg.innerHTML = paths;
}
