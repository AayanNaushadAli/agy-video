import { clamp, lerp, range, easeInOut } from './collage.js';
import { charSvg, walkAngles, bubbleSvg } from './comic.js';

export const DURATION = 30.77;

export const CAM = [
  // Station 1: Questioning an Unjust Law (0.00 - 13.13)
  { t: 0.00,  x: 540,  y: 740, zoom: 1.00, rot: 0.0 },
  { t: 5.54,  x: 540,  y: 740, zoom: 1.02, rot: -0.2 },
  { t: 12.70, x: 540,  y: 740, zoom: 1.00, rot: 0.0 },

  // Station 2: Stage 5 Social Contract & Human Rights (13.13 - 21.39)
  { t: 13.55, x: 1990, y: 740, zoom: 1.00, rot: 0.2 },
  { t: 20.90, x: 1990, y: 740, zoom: 1.01, rot: 0.0 },

  // Station 3: Stage 6 Universal Ethical Principles (21.39 - 30.77)
  { t: 21.80, x: 3440, y: 740, zoom: 1.00, rot: -0.2 },
  { t: 29.80, x: 3440, y: 740, zoom: 1.01, rot: 0.0 },
  { t: 30.77, x: 3440, y: 740, zoom: 1.01, rot: 0.0 },
];

export function buildBoard(board) {
  board.innerHTML = `
    <!-- ===== STATION 1: LAW VS HUMAN LIFE (x:540, y:740) ===== -->
    <div class="lvl-badge plum" style="left:60px;top:90px;">KOHLBERG // PART 03</div>
    <div class="comic-head" style="left:60px;top:175px;width:960px;font-size:48px;">
      Level 3: <span class="tag-green">Post-Conventional</span>
    </div>

    <div class="comic-panel" style="left:60px;top:315px;width:960px;height:560px;">
      <svg id="svg-k3-s1" viewBox="0 0 960 560" width="100%" height="100%">
        <rect x="0" y="455" width="960" height="105" fill="#D1FAE5"/>
        <line x1="0" y1="455" x2="960" y2="455" stroke="#11332B" stroke-width="4"/>
        <g id="k3-s1-actors"></g>
      </svg>
    </div>

    <div class="summary-strip" style="left:60px;top:920px;width:960px;">
      <div style="font-family:Pixel;font-size:24px;color:#7E22CE;margin-bottom:6px;">PRINCIPLED MORALITY (RARE!)</div>
      <div style="font-size:28px;font-weight:600;line-height:1.25;">
        Rules se upar uthkar inner ethics aur human dignity dekhna.
      </div>
    </div>

    <!-- ===== STATION 2: STAGE 5 SOCIAL CONTRACT (x:1990, y:740) ===== -->
    <div class="lvl-badge" style="left:1510px;top:90px;">LEVEL 3 // STAGE 5</div>
    <div class="comic-head" style="left:1510px;top:175px;width:960px;font-size:48px;">
      <span class="tag-green">Social Contract</span> &amp; Rights
    </div>

    <div class="comic-panel" style="left:1510px;top:315px;width:960px;height:560px;">
      <svg id="svg-k3-s2" viewBox="0 0 960 560" width="100%" height="100%">
        <rect x="0" y="455" width="960" height="105" fill="#D1FAE5"/>
        <line x1="0" y1="455" x2="960" y2="455" stroke="#11332B" stroke-width="4"/>
        <rect x="460" y="90" width="420" height="275" rx="18" fill="#ECFDF5" stroke="#11332B" stroke-width="4"/>
        <text x="670" y="150" text-anchor="middle" font-family="Pixel" font-size="26" fill="#059669">DEMOCRATIC LAWS</text>
        <text x="670" y="210" text-anchor="middle" font-family="Pop" font-size="24" font-weight="bold" fill="#11332B">Laws serve humans,</text>
        <text x="670" y="250" text-anchor="middle" font-family="Pop" font-size="24" font-weight="bold" fill="#11332B">not vice versa!</text>
        <text x="670" y="305" text-anchor="middle" font-family="Pop" font-size="22" fill="#EA580C">Unfair laws can change ✓</text>
        <g id="k3-s2-actors"></g>
      </svg>
    </div>

    <div class="summary-strip" style="left:1510px;top:920px;width:960px;">
      <div style="font-family:Pixel;font-size:24px;color:#059669;margin-bottom:6px;">HUMAN RIGHTS &gt; RIGID RULES</div>
      <div style="font-size:28px;font-weight:600;line-height:1.25;">
        Greater good aur basic rights ke liye law update hote hain.
      </div>
    </div>

    <!-- ===== STATION 3: STAGE 6 UNIVERSAL ETHICS (x:3440, y:740) ===== -->
    <div class="lvl-badge plum" style="left:2960px;top:90px;">LEVEL 3 // STAGE 6 (RAREST)</div>
    <div class="comic-head" style="left:2960px;top:175px;width:960px;font-size:48px;">
      Universal <span class="tag-orange">Principles</span>
    </div>

    <div class="comic-panel" style="left:2960px;top:315px;width:960px;height:560px;">
      <svg id="svg-k3-s3" viewBox="0 0 960 560" width="100%" height="100%">
        <rect x="0" y="455" width="960" height="105" fill="#D1FAE5"/>
        <line x1="0" y1="455" x2="960" y2="455" stroke="#11332B" stroke-width="4"/>
        <!-- Glowing conscience sun/heart -->
        <circle cx="675" cy="215" r="105" fill="#FEF3C7" stroke="#F97316" stroke-width="6"/>
        <text x="675" y="195" text-anchor="middle" font-family="Pixel" font-size="26" fill="#EA580C">CONSCIENCE</text>
        <text x="675" y="235" text-anchor="middle" font-family="Pop" font-size="24" font-weight="bold" fill="#11332B">Human Life</text>
        <text x="675" y="268" text-anchor="middle" font-family="Pop" font-size="24" font-weight="bold" fill="#11332B">Above All!</text>
        <g id="k3-s3-actors"></g>
      </svg>
    </div>

    <div class="summary-strip" style="left:2960px;top:920px;width:960px;">
      <div style="font-family:Pixel;font-size:24px;color:#7E22CE;margin-bottom:6px;">AATMA KI AAWAAZ // STAGE 6</div>
      <div style="font-size:28px;font-weight:600;line-height:1.25;">
        Gandhi / MLK style justice: chahe khud saza bhugatni pade!
      </div>
    </div>
  `;
}

export function updateBoard(board, t, rawWords = []) {
  const isSpk = (name) => rawWords.some(w => w.spk === name && t >= w.s && t <= w.e + 0.06);

  if (t <= 14.0) {
    const walkP = easeInOut(range(t, 0.2, 2.5));
    const hx = lerp(120, 290, walkP);
    const w = t < 2.5 ? walkAngles(t * 9.5, 22) : { legL: 0, legR: 0, armL: 0, armR: -80, bob: 0 };
    board.querySelector('#k3-s1-actors').innerHTML = `
      <g transform="translate(${hx.toFixed(1)},455)">
        ${charSvg({ coat: '#EA580C', coatDark: '#C2410C', legL: w.legL, legR: w.legR, armL: w.armL, armR: w.armR, bob: w.bob, mouth: isSpk('HEINZ') ? 'talk' : 'smile' })}
      </g>
      <g transform="translate(660,455)">
        ${charSvg({ coat: '#059669', coatDark: '#047857', longHair: true, glasses: true, flip: true, armR: -65, mouth: isSpk('SABA') ? 'talk' : 'smile' })}
      </g>
      ${bubbleSvg({ x: 110, y: 110, w: 320, h: 62, text: 'Agar law hi galat ho toh?!', bg: '#FEF3C7', tail: 'left', opacity: range(t, 0.6, 1.3) * (1 - range(t, 5.2, 5.8)) })}
      ${bubbleSvg({ x: 460, y: 110, w: 330, h: 62, text: 'Inner Ethics sabse upar!', bg: '#D1FAE5', tail: 'right', opacity: range(t, 5.8, 6.6) })}
    `;
  }

  if (t >= 12.6 && t <= 22.0) {
    const walkP = easeInOut(range(t, 13.4, 17.5));
    const sx = lerp(110, 310, walkP);
    const w = t < 17.5 ? walkAngles(t * 9.5, 22) : { legL: 0, legR: 0, armL: 0, armR: -70, bob: 0 };
    board.querySelector('#k3-s2-actors').innerHTML = `
      <g transform="translate(${sx.toFixed(1)},455)">
        ${charSvg({ coat: '#059669', coatDark: '#047857', longHair: true, glasses: true, legL: w.legL, legR: w.legR, armL: w.armL, armR: w.armR, bob: w.bob })}
      </g>
    `;
  }

  if (t >= 20.8) {
    const walkP = easeInOut(range(t, 21.6, 26.5));
    const sx = lerp(120, 360, walkP);
    const w = t < 26.5 ? walkAngles(t * 9.5, 22) : { legL: 0, legR: 0, armL: -120, armR: -120, bob: 0 };
    board.querySelector('#k3-s3-actors').innerHTML = `
      <g transform="translate(${sx.toFixed(1)},455)">
        ${charSvg({ coat: '#7E22CE', coatDark: '#581C87', longHair: true, glasses: true, legL: w.legL, legR: w.legR, armL: w.armL, armR: w.armR, bob: w.bob })}
      </g>
    `;
  }
}
