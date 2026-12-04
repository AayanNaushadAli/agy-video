import { buildCaptionChunks, renderCaptions, clamp, sampleCamera } from './collage.js';
import { DURATION, CAM, buildBoard, updateBoard } from './board.js';

const boardEl = document.getElementById('board');
const capEl = document.getElementById('cap-wrap');
const progEl = document.getElementById('progress-bar');

let wordChunks = [];

buildBoard(boardEl);

window.DURATION = DURATION;

window.renderAt = (t) => {
  const cam = sampleCamera(CAM, t);
  // Position board so (cam.x, cam.y) lands at screen center (540, 820) — above caption band
  const tx = 540 - cam.x * cam.zoom;
  const ty = 780 - cam.y * cam.zoom;
  boardEl.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${cam.zoom.toFixed(4)}) rotate(${cam.rot.toFixed(3)}deg)`;

  updateBoard(boardEl, t, cam);
  progEl.style.width = `${clamp(t / DURATION) * 100}%`;
  renderCaptions(capEl, wordChunks, t);
};

window.ready = (async () => {
  try {
    const r = await fetch('./audio/vo.words.json');
    if (r.ok) wordChunks = buildCaptionChunks(await r.json(), 3, 20);
  } catch (_) {}
  await document.fonts.ready;
  // Wait for all board images to finish decoding
  const imgs = Array.from(boardEl.querySelectorAll('img'));
  await Promise.all(imgs.map(img => img.complete ? Promise.resolve() : new Promise(res => { img.onload = res; img.onerror = res; })));
  window.renderAt(0);
})();
