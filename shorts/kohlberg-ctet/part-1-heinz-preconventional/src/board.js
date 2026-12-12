import { clamp, lerp, range, easeInOut, springOut } from './collage.js';
import { charSvg, walkAngles, bubbleSvg } from './comic.js';

export const DURATION = 29.81;

export const CAM = [
  // Station 1: Heinz Dilemma Comic Panel (0.00 - 14.21)
  { t: 0.00,  x: 540,  y: 740, zoom: 1.00, rot: 0.0 },
  { t: 7.35,  x: 540,  y: 740, zoom: 1.02, rot: -0.2 },
  { t: 13.80, x: 540,  y: 740, zoom: 1.00, rot: 0.0 },

  // Station 2: Level 1 Stage 1 - Obedience & Punishment (14.21 - 22.78)
  { t: 14.60, x: 1990, y: 740, zoom: 1.00, rot: 0.2 },
  { t: 22.30, x: 1990, y: 740, zoom: 1.01, rot: 0.0 },

  // Station 3: Level 1 Stage 2 - Tit for Tat / Self-Interest (22.78 - 29.81)
  { t: 23.15, x: 3440, y: 740, zoom: 1.00, rot: -0.2 },
  { t: 29.00, x: 3440, y: 740, zoom: 1.01, rot: 0.0 },
  { t: 29.81, x: 3440, y: 740, zoom: 1.01, rot: 0.0 },
];

export function buildBoard(board) {
  board.innerHTML = `
    <!-- ===== STATION 1: HEINZ DILEMMA (x:540, y:740) ===== -->
    <div class="lvl-badge orange" style="left:60px;top:90px;">KOHLBERG // PART 01</div>
    <div class="comic-head" style="left:60px;top:175px;width:960px;font-size:52px;">
      The <span class="tag-orange">Heinz Dilemma</span>
    </div>

    <div class="comic-panel" style="left:60px;top:315px;width:960px;height:560px;">
      <svg id="svg-k1-s1" viewBox="0 0 960 560" width="100%" height="100%">
        <rect x="0" y="455" width="960" height="105" fill="#D1FAE5"/>
        <line x1="0" y1="455" x2="960" y2="455" stroke="#11332B" stroke-width="4"/>
        <!-- Chemist Counter -->
        <rect x="610" y="330" width="230" height="125" rx="8" fill="#FEF3C7" stroke="#11332B" stroke-width="4"/>
        <rect x="680" y="260" width="85" height="70" rx="10" fill="#10B981" stroke="#11332B" stroke-width="3.5"/>
        <text x="722" y="302" text-anchor="middle" font-family="Pixel" font-size="22" fill="#FFFFFF">10× ₹</text>
        <text x="725" y="395" text-anchor="middle" font-family="Pop" font-size="20" font-weight="bold" fill="#11332B">CHEMIST SHOP</text>
        <g id="k1-s1-actors"></g>
      </svg>
    </div>

    <div class="summary-strip" id="k1-s1-note" style="left:60px;top:920px;width:960px;opacity:0;">
      <div style="font-family:Pixel;font-size:24px;color:#EA580C;margin-bottom:6px;">KEY RULE // REASONING MATTERS</div>
      <div style="font-size:28px;font-weight:600;line-height:1.25;">
        Kohlberg didn't judge "Yes" or "No" — he studied <span style="color:#059669;">WHY</span> you decided!
      </div>
    </div>

    <!-- ===== STATION 2: LEVEL 1 STAGE 1 (x:1990, y:740) ===== -->
    <div class="lvl-badge" style="left:1510px;top:90px;">LEVEL 1: PRE-CONVENTIONAL (4-10 YRS)</div>
    <div class="comic-head" style="left:1510px;top:175px;width:960px;font-size:48px;">
      Stage 1: <span class="tag-orange">Punishment</span> Fear
    </div>

    <div class="comic-panel" style="left:1510px;top:315px;width:960px;height:560px;">
      <svg id="svg-k1-s2" viewBox="0 0 960 560" width="100%" height="100%">
        <rect x="0" y="455" width="960" height="105" fill="#D1FAE5"/>
        <line x1="0" y1="455" x2="960" y2="455" stroke="#11332B" stroke-width="4"/>
        <!-- Jail bars on right -->
        <rect x="655" y="140" width="230" height="315" rx="14" fill="#F1F5F9" stroke="#11332B" stroke-width="5"/>
        <line x1="705" y1="140" x2="705" y2="455" stroke="#11332B" stroke-width="6"/>
        <line x1="765" y1="140" x2="765" y2="455" stroke="#11332B" stroke-width="6"/>
        <line x1="825" y1="140" x2="825" y2="455" stroke="#11332B" stroke-width="6"/>
        <text x="770" y="120" text-anchor="middle" font-family="Pixel" font-size="26" fill="#EA580C">JAIL / SAZA!</text>
        <g id="k1-s2-actors"></g>
      </svg>
    </div>

    <div class="summary-strip" style="left:1510px;top:920px;width:960px;">
      <div style="font-family:Pixel;font-size:24px;color:#059669;margin-bottom:6px;">STAGE 1: OBEDIENCE &amp; PUNISHMENT</div>
      <div style="font-size:28px;font-weight:600;line-height:1.25;">
        "Rule mat todo, warna police pakad legi!" (External fear)
      </div>
    </div>

    <!-- ===== STATION 3: LEVEL 1 STAGE 2 (x:3440, y:740) ===== -->
    <div class="lvl-badge plum" style="left:2960px;top:90px;">LEVEL 1: PRE-CONVENTIONAL (4-10 YRS)</div>
    <div class="comic-head" style="left:2960px;top:175px;width:960px;font-size:48px;">
      Stage 2: <span class="tag-green">Tit for Tat</span> Deal
    </div>

    <div class="comic-panel" style="left:2960px;top:315px;width:960px;height:560px;">
      <svg id="svg-k1-s3" viewBox="0 0 960 560" width="100%" height="100%">
        <rect x="0" y="455" width="960" height="105" fill="#D1FAE5"/>
        <line x1="0" y1="455" x2="960" y2="455" stroke="#11332B" stroke-width="4"/>
        <!-- Exchange arrows -->
        <path d="M 350,210 Q 480,145 610,210" fill="none" stroke="#10B981" stroke-width="7" stroke-linecap="round"/>
        <polygon points="615,212 595,196 598,220" fill="#10B981"/>
        <path d="M 610,285 Q 480,350 350,285" fill="none" stroke="#F97316" stroke-width="7" stroke-linecap="round"/>
        <polygon points="345,283 365,299 362,275" fill="#F97316"/>
        <rect x="375" y="218" width="210" height="58" rx="14" fill="#11332B"/>
        <text x="480" y="255" text-anchor="middle" font-family="Pixel" font-size="24" fill="#A7F3D0">WHAT'S IN IT 4 ME?</text>
        <g id="k1-s3-actors"></g>
      </svg>
    </div>

    <div class="summary-strip" style="left:2960px;top:920px;width:960px;">
      <div style="font-family:Pixel;font-size:24px;color:#7E22CE;margin-bottom:6px;">STAGE 2: INSTRUMENTAL EXCHANGE</div>
      <div style="font-size:28px;font-weight:600;line-height:1.25;">
        "Main madad karunga toh mujhe kya milega?" (Self-Interest)
      </div>
    </div>
  `;
}

export function updateBoard(board, t, rawWords = []) {
  const isSpk = (name) => rawWords.some(w => w.spk === name && t >= w.s && t <= w.e + 0.06);

  // Station 1: Heinz walks to counter pleading with chemist
  if (t <= 15.0) {
    const walkP = easeInOut(range(t, 0.2, 2.5));
    const hx = lerp(110, 290, walkP);
    const wH = t < 2.5 ? walkAngles(t * 10, 24) : { legL: 0, legR: 0, armL: -25, armR: -85, bob: 0 };
    board.querySelector('#k1-s1-actors').innerHTML = `
      <g transform="translate(${hx.toFixed(1)},455)">
        ${charSvg({ coat: '#EA580C', coatDark: '#C2410C', legL: wH.legL, legR: wH.legR, armL: wH.armL, armR: wH.armR, bob: wH.bob, mouth: isSpk('HEINZ') ? 'talk' : 'sad' })}
      </g>
      <g transform="translate(520,455)">
        ${charSvg({ coat: '#059669', coatDark: '#047857', longHair: true, glasses: true, flip: true, armR: -65, mouth: isSpk('SABA') ? 'talk' : 'smile' })}
      </g>
      ${bubbleSvg({ x: hx - 20, y: 120, w: 300, h: 64, text: 'Chori karoon ya nahi?!', bg: '#FEF3C7', tail: 'left', opacity: range(t, 0.8, 1.4) * (1 - range(t, 7.0, 7.5)) })}
      ${bubbleSvg({ x: 310, y: 85, w: 340, h: 64, text: 'Reason sabse zaroori hai!', bg: '#D1FAE5', tail: 'right', opacity: range(t, 7.5, 8.2) })}
    `;
    const note = board.querySelector('#k1-s1-note');
    if (note) note.style.opacity = range(t, 8.0, 8.8).toFixed(2);
  }

  // Station 2: Police warning / jail fear
  if (t >= 13.5 && t <= 23.5) {
    const stepBack = easeInOut(range(t, 14.5, 18.0));
    const hx = lerp(380, 220, stepBack);
    const w = t < 18.0 ? walkAngles(t * 9, 20) : { legL: 0, legR: 0, armL: -110, armR: -110, bob: 0 };
    board.querySelector('#k1-s2-actors').innerHTML = `
      <g transform="translate(${hx.toFixed(1)},455)">
        ${charSvg({ coat: '#EA580C', coatDark: '#C2410C', legL: w.legL, legR: w.legR, armL: w.armL, armR: w.armR, bob: w.bob, mouth: 'sad' })}
      </g>
      <g transform="translate(500,455)">
        ${charSvg({ coat: '#1E293B', coatDark: '#0F172A', flip: true, armR: -95, mouth: isSpk('SABA') ? 'talk' : 'smile' })}
      </g>
      ${bubbleSvg({ x: 160, y: 120, w: 280, h: 62, text: 'Police pakad legi!', bg: '#FEE2E2', tail: 'left', opacity: range(t, 16.0, 16.8) })}
    `;
  }

  // Station 3: Tit for Tat deal
  if (t >= 22.0) {
    const walkP = easeInOut(range(t, 23.0, 26.5));
    const hx = lerp(140, 265, walkP);
    const w = t < 26.5 ? walkAngles(t * 9, 20) : { legL: 0, legR: 0, armL: 0, armR: -70, bob: 0 };
    board.querySelector('#k1-s3-actors').innerHTML = `
      <g transform="translate(${hx.toFixed(1)},455)">
        ${charSvg({ coat: '#EA580C', coatDark: '#C2410C', legL: w.legL, legR: w.legR, armL: w.armL, armR: w.armR, bob: w.bob, mouth: isSpk('HEINZ') ? 'talk' : 'smile' })}
      </g>
      <g transform="translate(700,455)">
        ${charSvg({ coat: '#7E22CE', coatDark: '#581C87', flip: true, armR: -70 })}
      </g>
    `;
  }
}
