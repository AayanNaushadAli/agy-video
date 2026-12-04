import { buildCaptionChunks, renderCaptions, initSpeedLines, clamp } from './manga.js';
import { DURATION, PAGES, FLASH_AT } from './comic.js';

const layer = document.getElementById('panels-layer');
const speedSvg = document.getElementById('speed-lines');
const capEl = document.getElementById('cap-wrap');
const progEl = document.getElementById('progress-bar');
const flashEl = document.getElementById('flash');

initSpeedLines(speedSvg);

let wordChunks = [];
let activeIdx = -1;

window.DURATION = DURATION;

window.renderAt = (t) => {
  let idx = PAGES.findIndex(p => t >= p.start && t < p.end);
  if (idx < 0) idx = PAGES.length - 1;
  const page = PAGES[idx];

  if (idx !== activeIdx) {
    activeIdx = idx;
    layer.innerHTML = page.html;
  }

  const localT = Math.max(0, t - page.start);
  const res = page.update(layer, localT, t) || {};

  // Speed lines pulse on high-energy beats
  const spOp = res.speed ?? 0;
  speedSvg.style.opacity = String(spOp);
  speedSvg.style.transform = `scale(${1 + 0.04 * Math.sin(t * 28)}) rotate(${(t * 14) % 360}deg)`;

  // Impact flashes
  let fOp = 0;
  for (const ft of FLASH_AT) {
    const dt = t - ft;
    if (dt >= 0 && dt < 0.16) fOp = Math.max(fOp, (1 - dt / 0.16) * 0.45);
  }
  flashEl.style.opacity = String(fOp.toFixed(3));

  progEl.style.width = `${clamp(t / DURATION) * 100}%`;
  renderCaptions(capEl, wordChunks, t);
};

window.ready = (async () => {
  try {
    const r = await fetch('./audio/vo.words.json');
    if (r.ok) wordChunks = buildCaptionChunks(await r.json(), 3, 19);
  } catch (_) {}
  await document.fonts.ready;
  window.renderAt(0);
})();
