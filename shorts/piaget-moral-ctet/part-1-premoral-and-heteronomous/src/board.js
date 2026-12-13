import { clamp, lerp, range, easeInOut, springOut } from './collage.js';
import { storyKidSvg, walkAngles } from './presenter.js';

export const DURATION = 34.10;

export const CAM = [
  // Station 1: 15 Cups vs 1 Cup Story (0.00 - 16.30)
  { t: 0.00,  x: 540,  y: 740, zoom: 1.00, rot: 0.0 },
  { t: 8.60,  x: 540,  y: 740, zoom: 1.02, rot: -0.2 },
  { t: 15.80, x: 540,  y: 740, zoom: 1.00, rot: 0.0 },

  // Station 2: Pre-Moral / Anomy Stage 0-5 yrs (16.30 - 24.71)
  { t: 16.75, x: 1900, y: 740, zoom: 1.00, rot: 0.2 },
  { t: 24.20, x: 1900, y: 740, zoom: 1.01, rot: 0.0 },

  // Station 3: Heteronomous Morality / Moral Realism 5-9 yrs (24.71 - 34.10)
  { t: 25.15, x: 3300, y: 740, zoom: 1.00, rot: -0.2 },
  { t: 33.20, x: 3300, y: 740, zoom: 1.02, rot: 0.0 },
  { t: 34.10, x: 3300, y: 740, zoom: 1.02, rot: 0.0 },
];

export function buildBoard(board) {
  board.innerHTML = `
    <!-- ===== STATION 1: 15 CUPS VS 1 CUP STORY (x:540, y:740) ===== -->
    <div class="glass-pill coral" style="left:60px;top:95px;">PIAGET MORAL THEORY // PART 01</div>
    <div class="hero-title" style="left:60px;top:170px;width:960px;font-size:56px;">
      Kiski Galti <span class="accent-coral">Badi Hai?</span>
    </div>

    <!-- Split Animated Story Backdrop (top-right clear of presenter at bottom-left) -->
    <div class="story-panel" style="left:60px;top:315px;width:960px;height:520px;">
      <svg id="svg-pm1-s1" viewBox="0 0 960 520" width="100%" height="100%">
        <!-- Left Half: Rohan (15 Cups by Mistake) -->
        <rect x="0" y="0" width="478" height="520" fill="rgba(46,196,182,0.08)"/>
        <rect x="24" y="22" width="430" height="44" rx="10" fill="rgba(46,196,182,0.18)" stroke="#2EC4B6" stroke-width="2"/>
        <text x="239" y="51" text-anchor="middle" font-family="Mono, monospace" font-size="21" font-weight="bold" fill="#2EC4B6">ROHAN: 15 CUPS (BY MISTAKE)</text>
        <line x1="0" y1="455" x2="960" y2="455" stroke="rgba(148,163,184,0.35)" stroke-width="3"/>

        <!-- Right Half: Kabir (1 Cup on Purpose) -->
        <rect x="482" y="0" width="478" height="520" fill="rgba(255,107,74,0.10)"/>
        <rect x="506" y="22" width="430" height="44" rx="10" fill="rgba(255,107,74,0.22)" stroke="#FF6B4A" stroke-width="2"/>
        <text x="721" y="51" text-anchor="middle" font-family="Mono, monospace" font-size="21" font-weight="bold" fill="#FF8A6F">KABIR: 1 CUP (CHORI + IRADA)</text>
        <line x1="480" y1="0" x2="480" y2="520" stroke="rgba(248,250,252,0.18)" stroke-width="3" stroke-dasharray="10 10"/>

        <g id="pm1-s1-actors"></g>
      </svg>
    </div>

    <!-- Verdict box on right side above captions (clear of presenter on left!) -->
    <div class="story-panel" id="pm1-verdict" style="left:430px;top:875px;width:590px;padding:26px;border-color:rgba(255,107,74,0.55);opacity:0;">
      <div style="font-family:Mono;font-size:20px;color:#FF8A6F;margin-bottom:8px;">YOUNG KIDS' JUDGMENT (AGE 5-9)</div>
      <div style="font-family:Display;font-size:34px;line-height:1.2;color:#F8FAFC;">
        Outcome &gt; Intention!<br>
        <span style="color:#2EC4B6;font-size:26px;">"15 Cup = Bada Nuksaan = Zyada Doshi"</span>
      </div>
    </div>

    <!-- ===== STATION 2: PRE-MORAL / ANOMY STAGE 0-5 YRS (x:1900, y:740) ===== -->
    <div class="glass-pill" style="left:1420px;top:95px;">STAGE 01 // AGES 0 TO 5 YEARS</div>
    <div class="hero-title" style="left:1420px;top:170px;width:960px;font-size:54px;">
      Pre-Moral: <span class="accent-mint">Anomy Stage</span>
    </div>

    <div class="story-panel" style="left:1420px;top:315px;width:960px;height:520px;">
      <svg id="svg-pm1-s2" viewBox="0 0 960 520" width="100%" height="100%">
        <line x1="0" y1="450" x2="960" y2="450" stroke="rgba(148,163,184,0.35)" stroke-width="3"/>
        <g id="pm1-s2-actors"></g>
      </svg>
    </div>

    <div class="story-panel" style="left:1790px;top:875px;width:590px;padding:26px;border-color:rgba(46,196,182,0.55);">
      <div style="font-family:Mono;font-size:20px;color:#2EC4B6;margin-bottom:8px;">ANOMY = NO RULE AWARENESS</div>
      <div style="font-family:Display;font-size:32px;line-height:1.2;color:#F8FAFC;">
        Sirf feelings aur maza—<br><span style="color:#94A3B8;font-size:25px;">Rules ki samajh abhi nahi bani.</span>
      </div>
    </div>

    <!-- ===== STATION 3: HETERONOMOUS MORALITY 5-9 YRS (x:3300, y:740) ===== -->
    <div class="glass-pill coral" style="left:2820px;top:95px;">STAGE 02 // AGES 5 TO 9 YEARS</div>
    <div class="hero-title" style="left:2820px;top:170px;width:960px;font-size:52px;">
      <span class="accent-coral">Heteronomous</span> Morality
    </div>

    <div class="story-panel" style="left:2820px;top:315px;width:960px;height:520px;">
      <svg id="svg-pm1-s3" viewBox="0 0 960 520" width="100%" height="100%">
        <!-- Stone Rule Tablet -->
        <rect x="270" y="55" width="420" height="330" rx="26" fill="#1E293B" stroke="#FF6B4A" stroke-width="6"/>
        <text x="480" y="120" text-anchor="middle" font-family="Mono, monospace" font-size="24" font-weight="bold" fill="#FF8A6F">MORAL REALISM</text>
        <line x1="320" y1="145" x2="640" y2="145" stroke="rgba(255,107,74,0.4)" stroke-width="3"/>
        <text x="480" y="200" text-anchor="middle" font-family="Display, sans-serif" font-size="30" font-weight="bold" fill="#F8FAFC">1. Rules = Patthar ki Lakeer</text>
        <text x="480" y="255" text-anchor="middle" font-family="Display, sans-serif" font-size="28" font-weight="bold" fill="#2EC4B6">2. Fixed by Adults / Elders</text>
        <text x="480" y="310" text-anchor="middle" font-family="Display, sans-serif" font-size="28" font-weight="bold" fill="#F8FAFC">3. Zero Change Allowed!</text>
        <g id="pm1-s3-lock"></g>
      </svg>
    </div>

    <div class="story-panel" style="left:3190px;top:875px;width:590px;padding:26px;border-color:rgba(255,107,74,0.55);">
      <div style="font-family:Mono;font-size:20px;color:#FF8A6F;margin-bottom:8px;">HETERO = OTHER / AUTHORITY</div>
      <div style="font-family:Display;font-size:32px;line-height:1.2;color:#F8FAFC;">
        "Jo badon ne kaha, wahi final!"<br><span style="color:#2EC4B6;font-size:25px;">Rules cannot be changed.</span>
      </div>
    </div>
  `;
}

export function updateBoard(board, t) {
  // Station 1: Crashing 15 cups vs 1 intentional cup
  if (t <= 17.5) {
    const fall = easeInOut(range(t, 0.3, 2.2));
    const cupY = lerp(225, 435, fall);
    const cupRot = fall * 38;
    const kabirThrow = easeInOut(range(t, 4.5, 6.2));
    const singleCupY = lerp(285, 435, kabirThrow);

    // Draw 15 stacked/falling cups on left
    let cupsSvg = '';
    for (let i = 0; i < 15; i++) {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const cx = 250 + col * 36 + (fall * (col - 2) * 18);
      const cy = cupY - row * 26 + (fall * row * 18);
      cupsSvg += `<rect x="${cx.toFixed(1)}" y="${cy.toFixed(1)}" width="24" height="22" rx="4" fill="#F8FAFC" stroke="#0F172A" stroke-width="2.5" transform="rotate(${(cupRot * (i % 2 ? 1 : -1)).toFixed(1)} ${cx} ${cy})"/>`;
    }

    const wR = t < 1.2 ? walkAngles(t * 10, 22) : { legL: 0, legR: 0, armL: -40, armR: -80, bob: 0 };
    const rohanX = lerp(90, 185, range(t, 0, 1.2));

    board.querySelector('#pm1-s1-actors').innerHTML = `
      <g transform="translate(${rohanX.toFixed(1)},455)">
        ${storyKidSvg({ hoodie: '#2EC4B6', hoodieDark: '#0D9488', scale: 0.9, legL: wR.legL, legR: wR.legR, armL: wR.armL, armR: wR.armR, bob: wR.bob, mouth: fall > 0.4 ? 'oops' : 'smile', brow: fall > 0.4 ? 'worried' : 'neutral' })}
      </g>
      ${cupsSvg}
      ${fall > 0.7 ? `<text x="345" y="210" text-anchor="middle" font-family="Display" font-size="36" font-weight="bold" fill="#2EC4B6">CRASH! (×15)</text>` : ''}

      <g transform="translate(615,455)">
        ${storyKidSvg({ hoodie: '#FF6B4A', hoodieDark: '#C2410C', scale: 0.9, armR: -105, mouth: 'evil', brow: 'mischief' })}
      </g>
      <!-- Jam Jar + 1 cup -->
      <rect x="760" y="290" width="54" height="72" rx="10" fill="#A78BFA" stroke="#0F172A" stroke-width="3"/>
      <text x="787" y="335" text-anchor="middle" font-family="Mono" font-size="15" font-weight="bold" fill="#0F172A">JAM</text>
      <rect x="720" y="${singleCupY.toFixed(1)}" width="28" height="26" rx="5" fill="#FF6B4A" stroke="#0F172A" stroke-width="2.5" transform="rotate(${(kabirThrow * 65).toFixed(1)} 734 ${singleCupY})"/>
      ${kabirThrow > 0.7 ? `<text x="735" y="210" text-anchor="middle" font-family="Display" font-size="34" font-weight="bold" fill="#FF8A6F">SMASH! (×1)</text>` : ''}
    `;

    const verd = board.querySelector('#pm1-verdict');
    if (verd) verd.style.opacity = range(t, 8.6, 9.4).toFixed(2);
  }

  // Station 2: Toddler playing freely without rules (16.0..25.5)
  if (t >= 15.8 && t <= 25.8) {
    const walkP = easeInOut(range(t, 16.5, 23.0));
    const kx = lerp(180, 680, walkP);
    const w = walkAngles(t * 9, 22);
    board.querySelector('#pm1-s2-actors').innerHTML = `
      <rect x="520" y="370" width="75" height="75" rx="12" fill="#FF6B4A" stroke="#0F172A" stroke-width="3.5"/>
      <rect x="615" y="350" width="75" height="95" rx="12" fill="#2EC4B6" stroke="#0F172A" stroke-width="3.5"/>
      <g transform="translate(${kx.toFixed(1)},450)">
        ${storyKidSvg({ hoodie: '#A78BFA', hoodieDark: '#7C3AED', scale: 0.78, legL: w.legL, legR: w.legR, armL: w.armL, armR: w.armR, bob: w.bob })}
      </g>
      <rect x="260" y="95" width="440" height="76" rx="18" fill="rgba(15,23,42,0.85)" stroke="#2EC4B6" stroke-width="3"/>
      <text x="480" y="142" text-anchor="middle" font-family="Mono" font-size="26" font-weight="bold" fill="#2EC4B6">NO FIXED RULES YET (0-5 YRS)</text>
    `;
  }

  // Station 3: Padlock snapping onto Stone Rule Tablet (24.5..34.1)
  if (t >= 24.2) {
    const s = springOut(range(t, 25.2, 26.2));
    board.querySelector('#pm1-s3-lock').innerHTML = `
      <g transform="translate(480,435) scale(${s.toFixed(3)})">
        <path d="M -26,-10 L -26,-34 C -26,-54 26,-54 26,-34 L 26,-10" fill="none" stroke="#94A3B8" stroke-width="10"/>
        <rect x="-38" y="-12" width="76" height="58" rx="10" fill="#FF6B4A" stroke="#0F172A" stroke-width="4"/>
        <circle cx="0" cy="14" r="8" fill="#0F172A"/>
      </g>
    `;
  }
}
