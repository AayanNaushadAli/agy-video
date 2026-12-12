import { clamp, lerp, range, easeInOut } from './collage.js';
import { charSvg, walkAngles, bubbleSvg } from './comic.js';

export const DURATION = 33.01;

export const CAM = [
  // Station 1: 3 Levels = 6 Invariant Fixed Stages (0.00 - 16.46)
  { t: 0.00,  x: 540,  y: 740, zoom: 1.00, rot: 0.0 },
  { t: 8.53,  x: 540,  y: 740, zoom: 1.02, rot: -0.2 },
  { t: 16.00, x: 540,  y: 740, zoom: 1.00, rot: 0.0 },

  // Station 2: Carol Gilligan's Critique (16.46 - 23.21)
  { t: 16.90, x: 1990, y: 740, zoom: 1.00, rot: 0.2 },
  { t: 22.80, x: 1990, y: 740, zoom: 1.01, rot: 0.0 },

  // Station 3: Justice vs Care (23.21 - 33.01)
  { t: 23.60, x: 3440, y: 740, zoom: 1.00, rot: -0.2 },
  { t: 32.00, x: 3440, y: 740, zoom: 1.01, rot: 0.0 },
  { t: 33.01, x: 3440, y: 740, zoom: 1.01, rot: 0.0 },
];

export function buildBoard(board) {
  board.innerHTML = `
    <!-- ===== STATION 1: INVARIANT SEQUENCE & REASONING VS BEHAVIOR (x:540, y:740) ===== -->
    <div class="lvl-badge" style="left:60px;top:90px;">KOHLBERG // PART 04</div>
    <div class="comic-head" style="left:60px;top:175px;width:960px;font-size:48px;">
      Key Rules &amp; <span class="tag-orange">Critique</span>
    </div>

    <div class="comic-panel" style="left:60px;top:315px;width:960px;height:560px;">
      <svg id="svg-k4-s1" viewBox="0 0 960 560" width="100%" height="100%">
        <rect x="0" y="455" width="960" height="105" fill="#D1FAE5"/>
        <line x1="0" y1="455" x2="960" y2="455" stroke="#11332B" stroke-width="4"/>
        <!-- 3 Level Staircase -->
        <rect x="350" y="345" width="180" height="110" fill="#D1FAE5" stroke="#11332B" stroke-width="4"/>
        <text x="440" y="395" text-anchor="middle" font-family="Pixel" font-size="22" fill="#11332B">LEVEL 1 (1-2)</text>
        <rect x="530" y="245" width="180" height="210" fill="#FEF3C7" stroke="#11332B" stroke-width="4"/>
        <text x="620" y="295" text-anchor="middle" font-family="Pixel" font-size="22" fill="#EA580C">LEVEL 2 (3-4)</text>
        <rect x="710" y="145" width="190" height="310" fill="#F3E8FF" stroke="#11332B" stroke-width="4"/>
        <text x="805" y="195" text-anchor="middle" font-family="Pixel" font-size="22" fill="#7E22CE">LEVEL 3 (5-6)</text>
        <g id="k4-s1-actors"></g>
      </svg>
    </div>

    <div class="summary-strip" id="k4-s1-note" style="left:60px;top:920px;width:960px;">
      <div style="font-family:Pixel;font-size:24px;color:#EA580C;margin-bottom:6px;">FIXED ORDER + REASONING ≠ BEHAVIOR</div>
      <div style="font-size:28px;font-weight:600;line-height:1.25;">
        Stages skip nahi hoti, aur sahi soch hamesha action mein dikhe zaroori nahi!
      </div>
    </div>

    <!-- ===== STATION 2: CAROL GILLIGAN'S CRITIQUE (x:1990, y:740) ===== -->
    <div class="lvl-badge plum" style="left:1510px;top:90px;">FAMOUS CRITIQUE // GENDER BIAS</div>
    <div class="comic-head" style="left:1510px;top:175px;width:960px;font-size:48px;">
      <span class="tag-orange">Carol Gilligan</span>'s Question
    </div>

    <div class="comic-panel" style="left:1510px;top:315px;width:960px;height:560px;">
      <svg id="svg-k4-s2" viewBox="0 0 960 560" width="100%" height="100%">
        <rect x="0" y="455" width="960" height="105" fill="#D1FAE5"/>
        <line x1="0" y1="455" x2="960" y2="455" stroke="#11332B" stroke-width="4"/>
        <rect x="440" y="90" width="460" height="250" rx="18" fill="#FFF7ED" stroke="#EA580C" stroke-width="4"/>
        <text x="670" y="150" text-anchor="middle" font-family="Pixel" font-size="26" fill="#EA580C">KOHLBERG'S SAMPLE BIAS</text>
        <text x="670" y="210" text-anchor="middle" font-family="Pop" font-size="26" font-weight="bold" fill="#11332B">Studied mostly BOYS only!</text>
        <text x="670" y="260" text-anchor="middle" font-family="Pop" font-size="22" fill="#475569">Ignored female moral voice.</text>
        <g id="k4-s2-actors"></g>
      </svg>
    </div>

    <div class="summary-strip" style="left:1510px;top:920px;width:960px;">
      <div style="font-family:Pixel;font-size:24px;color:#7E22CE;margin-bottom:6px;">DIFFERENT VOICE, EQUAL MATURITY</div>
      <div style="font-size:28px;font-weight:600;line-height:1.25;">
        Gilligan ne dikhaya ki Empathy aur Care bhi utna hi mature hai!
      </div>
    </div>

    <!-- ===== STATION 3: ETHICS OF JUSTICE VS CARE (x:3440, y:740) ===== -->
    <div class="lvl-badge" style="left:2960px;top:90px;">TWO EQUAL MORAL VOICES</div>
    <div class="comic-head" style="left:2960px;top:175px;width:960px;font-size:48px;">
      <span class="tag-orange">Justice</span> vs. <span class="tag-green">Care</span>
    </div>

    <div class="comic-panel" style="left:2960px;top:315px;width:960px;height:560px;">
      <svg id="svg-k4-s3" viewBox="0 0 960 560" width="100%" height="100%">
        <!-- Left card: Kohlberg Justice -->
        <rect x="40" y="65" width="410" height="390" rx="20" fill="#FFF7ED" stroke="#EA580C" stroke-width="5"/>
        <text x="245" y="130" text-anchor="middle" font-family="Pixel" font-size="28" fill="#EA580C">KOHLBERG</text>
        <text x="245" y="185" text-anchor="middle" font-family="Head" font-size="34" fill="#11332B">Ethics of Justice</text>
        <text x="245" y="255" text-anchor="middle" font-family="Pop" font-size="23" fill="#334155">• Rules &amp; Rights</text>
        <text x="245" y="300" text-anchor="middle" font-family="Pop" font-size="23" fill="#334155">• Abstract Fairness</text>

        <!-- Right card: Gilligan Care -->
        <rect x="510" y="65" width="410" height="390" rx="20" fill="#ECFDF5" stroke="#10B981" stroke-width="5"/>
        <text x="715" y="130" text-anchor="middle" font-family="Pixel" font-size="28" fill="#059669">GILLIGAN</text>
        <text x="715" y="185" text-anchor="middle" font-family="Head" font-size="34" fill="#11332B">Ethics of Care</text>
        <text x="715" y="255" text-anchor="middle" font-family="Pop" font-size="23" fill="#334155">• Empathy &amp; Helping</text>
        <text x="715" y="300" text-anchor="middle" font-family="Pop" font-size="23" fill="#334155">• Relationships</text>

        <rect x="330" y="480" width="300" height="52" rx="14" fill="#11332B"/>
        <text x="480" y="514" text-anchor="middle" font-family="Pixel" font-size="24" fill="#A7F3D0">BOTH = EQUALLY MATURE ✓</text>
      </svg>
    </div>

    <div class="summary-strip" style="left:2960px;top:920px;width:960px;">
      <div style="font-family:Pixel;font-size:24px;color:#059669;margin-bottom:6px;">COMPLETE KOHLBERG SUMMARY</div>
      <div style="font-size:28px;font-weight:600;line-height:1.25;">
        3 Levels • 6 Stages • Heinz Dilemma • Gilligan's Ethics of Care!
      </div>
    </div>
  `;
}

export function updateBoard(board, t, rawWords = []) {
  const isSpk = (name) => rawWords.some(w => w.spk === name && t >= w.s && t <= w.e + 0.06);

  if (t <= 17.5) {
    const walkP = easeInOut(range(t, 0.2, 6.0));
    const kx = lerp(110, 440, walkP);
    const ky = kx < 350 ? 455 : 345;
    const w = t < 6.0 ? walkAngles(t * 9, 22) : { legL: 0, legR: 0, armL: 0, armR: -80, bob: 0 };
    board.querySelector('#k4-s1-actors').innerHTML = `
      <g transform="translate(${kx.toFixed(1)},${ky})">
        ${charSvg({ coat: '#059669', coatDark: '#047857', legL: w.legL, legR: w.legR, armL: w.armL, armR: w.armR, bob: w.bob, mouth: isSpk('SABA') ? 'talk' : 'smile' })}
      </g>
      ${bubbleSvg({ x: 40, y: 110, w: 320, h: 64, text: 'Soch vs Action alag?!', bg: '#FEF3C7', tail: 'left', opacity: range(t, 8.6, 9.4) })}
    `;
  }

  if (t >= 16.0 && t <= 24.0) {
    const walkP = easeInOut(range(t, 16.8, 20.5));
    const gx = lerp(120, 290, walkP);
    const w = t < 20.5 ? walkAngles(t * 9.5, 22) : { legL: 0, legR: 0, armL: 0, armR: -75, bob: 0 };
    board.querySelector('#k4-s2-actors').innerHTML = `
      <g transform="translate(${gx.toFixed(1)},455)">
        ${charSvg({ coat: '#7E22CE', coatDark: '#581C87', longHair: true, glasses: true, legL: w.legL, legR: w.legR, armL: w.armL, armR: w.armR, bob: w.bob })}
      </g>
    `;
  }
}
