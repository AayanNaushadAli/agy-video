import { buildCaptionChunks, clamp, sampleCamera } from './collage.js';
import { DURATION, CAM, buildBoard, updateBoard } from './board.js';

const boardEl = document.getElementById('board');
const capEl = document.getElementById('cap-wrap');
const progEl = document.getElementById('progress-bar');

let wordChunks = [];
let rawWords = [];

buildBoard(boardEl);
window.DURATION = DURATION;

function renderDialogueCaptions(chunks, t) {
  const active = chunks.find(c => t >= c.start && t < c.end);
  if (!active) {
    capEl.innerHTML = '';
    return;
  }
  const spk = active.words[0]?.spk || 'SABA';
  const spkLabel = spk === 'HEINZ' ? 'HEINZ / DEBATE' : 'SABA • GUIDE';
  const spkCls = spk === 'HEINZ' ? 'spk-tag heinz' : 'spk-tag';
  const inner = active.words
    .map(w => {
      const clean = w.w.replace(/[.,;:]+$/, '');
      const isActive = t >= w.s && t <= w.e + 0.08;
      return `<span class="cap-word ${isActive ? 'active' : ''}">${clean}</span>`;
    })
    .join('');
  capEl.innerHTML = `<div class="${spkCls}">${spkLabel}</div><div class="cap-pill">${inner}</div>`;
}

window.renderAt = (t) => {
  const cam = sampleCamera(CAM, t);
  const tx = 540 - cam.x * cam.zoom;
  const ty = 740 - cam.y * cam.zoom;
  boardEl.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${cam.zoom.toFixed(4)}) rotate(${cam.rot.toFixed(3)}deg)`;

  updateBoard(boardEl, t, rawWords);
  progEl.style.width = `${clamp(t / DURATION) * 100}%`;
  renderDialogueCaptions(wordChunks, t);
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
