import { clamp, lerp, range, easeInOut } from './collage.js';
import { charSvg, walkAngles, bubbleSvg } from './comic.js';

export const DURATION = 30.69;

export const CAM = [
  // Station 1: Society Debate Hook (0.00 - 14.69)
  { t: 0.00,  x: 540,  y: 740, zoom: 1.00, rot: 0.0 },
  { t: 6.80,  x: 540,  y: 740, zoom: 1.02, rot: -0.2 },
  { t: 14.20, x: 540,  y: 740, zoom: 1.00, rot: 0.0 },

  // Station 2: Stage 3 Good Boy / Good Girl (14.69 - 22.48)
  { t: 15.10, x: 1990, y: 740, zoom: 1.00, rot: 0.2 },
  { t: 22.00, x: 1990, y: 740, zoom: 1.01, rot: 0.0 },

  // Station 3: Stage 4 Law & Order (22.48 - 30.69)
  { t: 22.85, x: 3440, y: 740, zoom: 1.00, rot: -0.2 },
  { t: 29.80, x: 3440, y: 740, zoom: 1.01, rot: 0.0 },
  { t: 30.69, x: 3440, y: 740, zoom: 1.01, rot: 0.0 },
];

export function buildBoard(board) {
  board.innerHTML = `
    <!-- ===== STATION 1: SOCIETY APPROVAL DEBATE (x:540, y:740) ===== -->
    <div class="lvl-badge orange" style="left:60px;top:90px;">KOHLBERG // PART 02</div>
    <div class="comic-head" style="left:60px;top:175px;width:960px;font-size:50px;">
      Level 2: <span class="tag-green">Conventional</span> Morality
    </div>

    <div class="comic-panel" style="left:60px;top:315px;width:960px;height:560px;">
      <svg id="svg-k2-s1" viewBox="0 0 960 560" width="100%" height="100%">
        <rect x="0" y="455" width="960" height="105" fill="#D1FAE5"/>
        <line x1="0" y1="455" x2="960" y2="455" stroke="#11332B" stroke-width="4"/>
        <g id="k2-s1-actors"></g>
      </svg>
    </div>

    <div class="summary-strip" style="left:60px;top:920px;width:960px;">
      <div style="font-family:Pixel;font-size:24px;color:#059669;margin-bottom:6px;">AGES 10-13+ &amp; MOST ADULTS</div>
      <div style="font-size:28px;font-weight:600;line-height:1.25;">
        Faisle log kya kahenge aur rules ke hisaab se hote hain!
      </div>
    </div>

    <!-- ===== STATION 2: STAGE 3 GOOD BOY / GOOD GIRL (x:1990, y:740) ===== -->
    <div class="lvl-badge" style="left:1510px;top:90px;">LEVEL 2 // STAGE 3</div>
    <div class="comic-head" style="left:1510px;top:175px;width:960px;font-size:48px;">
      <span class="tag-green">Good Boy</span> / Good Girl
    </div>

    <div class="comic-panel" style="left:1510px;top:315px;width:960px;height:560px;">
      <svg id="svg-k2-s2" viewBox="0 0 960 560" width="100%" height="100%">
        <rect x="0" y="455" width="960" height="105" fill="#D1FAE5"/>
        <line x1="0" y1="455" x2="960" y2="455" stroke="#11332B" stroke-width="4"/>
        <rect x="330" y="65" width="300" height="72" rx="14" fill="#D1FAE5" stroke="#11332B" stroke-width="4"/>
        <text x="480" y="110" text-anchor="middle" font-family="Pixel" font-size="28" fill="#11332B">APPROVAL &amp; PRAISE ★</text>
        <g id="k2-s2-actors"></g>
      </svg>
    </div>

    <div class="summary-strip" style="left:1510px;top:920px;width:960px;">
      <div style="font-family:Pixel;font-size:24px;color:#059669;margin-bottom:6px;">INTERPERSONAL ACCORD</div>
      <div style="font-size:28px;font-weight:600;line-height:1.25;">
        Rishte bachana aur sabki nazron mein "Good" banna!
      </div>
    </div>

    <!-- ===== STATION 3: STAGE 4 LAW & ORDER (x:3440, y:740) ===== -->
    <div class="lvl-badge orange" style="left:2960px;top:90px;">LEVEL 2 // STAGE 4</div>
    <div class="comic-head" style="left:2960px;top:175px;width:960px;font-size:48px;">
      Maintaining <span class="tag-orange">Law &amp; Order</span>
    </div>

    <div class="comic-panel" style="left:2960px;top:315px;width:960px;height:560px;">
      <svg id="svg-k2-s3" viewBox="0 0 960 560" width="100%" height="100%">
        <rect x="0" y="455" width="960" height="105" fill="#D1FAE5"/>
        <line x1="0" y1="455" x2="960" y2="455" stroke="#11332B" stroke-width="4"/>
        <rect x="520" y="90" width="340" height="270" rx="20" fill="#11332B"/>
        <text x="690" y="155" text-anchor="middle" font-family="Pixel" font-size="28" fill="#A7F3D0">LAW &amp; DUTY</text>
        <text x="690" y="215" text-anchor="middle" font-family="Pop" font-size="24" fill="#FFFFFF">• Rules = Fixed</text>
        <text x="690" y="260" text-anchor="middle" font-family="Pop" font-size="24" fill="#FFFFFF">• Respect Authority</text>
        <text x="690" y="305" text-anchor="middle" font-family="Pop" font-size="24" fill="#F97316">• Prevent Chaos!</text>
        <g id="k2-s3-actors"></g>
      </svg>
    </div>

    <div class="summary-strip" style="left:2960px;top:920px;width:960px;">
      <div style="font-family:Pixel;font-size:24px;color:#EA580C;margin-bottom:6px;">SOCIAL ORDER ORIENTATION</div>
      <div style="font-size:28px;font-weight:600;line-height:1.25;">
        "Agar sab rules todenge toh society chalegi kaise?"
      </div>
    </div>
  `;
}

export function updateBoard(board, t, rawWords = []) {
  const isSpk = (name) => rawWords.some(w => w.spk === name && t >= w.s && t <= w.e + 0.06);

  if (t <= 15.5) {
    const walkP = easeInOut(range(t, 0.2, 3.0));
    const hx = lerp(120, 290, walkP);
    const w = t < 3.0 ? walkAngles(t * 9.5, 22) : { legL: 0, legR: 0, armL: 0, armR: -75, bob: 0 };
    board.querySelector('#k2-s1-actors').innerHTML = `
      <g transform="translate(${hx.toFixed(1)},455)">
        ${charSvg({ coat: '#EA580C', coatDark: '#C2410C', legL: w.legL, legR: w.legR, armL: w.armL, armR: w.armR, bob: w.bob, mouth: isSpk('HEINZ') ? 'talk' : 'smile' })}
      </g>
      <g transform="translate(650,455)">
        ${charSvg({ coat: '#059669', coatDark: '#047857', longHair: true, glasses: true, flip: true, armR: -65, mouth: isSpk('SABA') ? 'talk' : 'smile' })}
      </g>
      ${bubbleSvg({ x: 140, y: 110, w: 280, h: 62, text: 'Log kya kahenge?!', bg: '#FEF3C7', tail: 'left', opacity: range(t, 0.8, 1.5) * (1 - range(t, 6.5, 7.0)) })}
      ${bubbleSvg({ x: 470, y: 110, w: 320, h: 62, text: 'Samaj ke rules matter!', bg: '#D1FAE5', tail: 'right', opacity: range(t, 7.2, 8.0) })}
    `;
  }

  if (t >= 14.0 && t <= 23.2) {
    const walkP = easeInOut(range(t, 15.0, 18.5));
    const x1 = lerp(130, 320, walkP);
    const w = t < 18.5 ? walkAngles(t * 9.5, 22) : { legL: 0, legR: 0, armL: -120, armR: -120, bob: 0 };
    board.querySelector('#k2-s2-actors').innerHTML = `
      <g transform="translate(${x1.toFixed(1)},455)">
        ${charSvg({ coat: '#10B981', coatDark: '#059669', legL: w.legL, legR: w.legR, armL: w.armL, armR: w.armR, bob: w.bob })}
      </g>
      <g transform="translate(640,455)">
        ${charSvg({ coat: '#059669', coatDark: '#047857', longHair: true, flip: true, armR: -125 })}
      </g>
      ${bubbleSvg({ x: 350, y: 185, w: 260, h: 60, text: 'Wah! Kitna accha hai!', bg: '#D1FAE5', tail: 'right', opacity: range(t, 17.5, 18.3) })}
    `;
  }

  if (t >= 22.0) {
    const walkP = easeInOut(range(t, 22.8, 27.0));
    const kx = lerp(130, 310, walkP);
    const w = t < 27.0 ? walkAngles(t * 9.5, 22) : { legL: 0, legR: 0, armL: 0, armR: -65, bob: 0 };
    board.querySelector('#k2-s3-actors').innerHTML = `
      <g transform="translate(${kx.toFixed(1)},455)">
        ${charSvg({ coat: '#1E293B', coatDark: '#0F172A', legL: w.legL, legR: w.legR, armL: w.armL, armR: w.armR, bob: w.bob })}
      </g>
    `;
  }
}
