import { buildCaptionChunks, renderCaptions, clamp, sampleCamera } from './collage.js';
import { DURATION, CAM, buildBoard, updateBoard } from './board.js';
import { renderPresenter } from './presenter.js';

const boardEl = document.getElementById('board');
const presEl = document.getElementById('presenter-layer');
const capEl = document.getElementById('cap-wrap');
const progEl = document.getElementById('progress-bar');

let wordChunks = [];
let rawWords = [];

buildBoard(boardEl);
window.DURATION = DURATION;

window.renderAt = (t) => {
  const cam = sampleCamera(CAM, t);
  const tx = 540 - cam.x * cam.zoom;
  const ty = 740 - cam.y * cam.zoom;
  boardEl.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${cam.zoom.toFixed(4)}) rotate(${cam.rot.toFixed(3)}deg)`;

  updateBoard(boardEl, t, cam);

  // Lip-sync + blink + pointing gesture for foreground presenter
  const isSpeaking = rawWords.some(w => t >= w.s && t <= w.e + 0.06);
  renderPresenter(presEl, t, isSpeaking);

  progEl.style.width = `${clamp(t / DURATION) * 100}%`;
  renderCaptions(capEl, wordChunks, t);
};

window.ready = (async () => {
  try {
    const r = await fetch('./audio/vo.words.json');
    if (r.ok) {
      rawWords = await r.json();
      wordChunks = buildCaptionChunks(rawWords, 3, 20);
    }
  } catch (_) {}
  await document.fonts.ready;
  window.renderAt(0);
})();
