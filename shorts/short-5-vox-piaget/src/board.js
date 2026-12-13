import { clamp, lerp, range, easeInOut, springOut } from './collage.js';

export const DURATION = 44.66;

// Continuous virtual camera gliding across the 5-station Piaget evidence board
export const CAM = [
  { t: 0.00,  x: 920,  y: 880,  zoom: 0.96, rot: 0.0 },
  { t: 6.30,  x: 940,  y: 910,  zoom: 1.00, rot: -0.4 },
  { t: 9.40,  x: 960,  y: 940,  zoom: 1.04, rot: -0.7 },
  { t: 13.40, x: 960,  y: 940,  zoom: 1.04, rot: -0.5 },
  { t: 14.30, x: 2480, y: 890,  zoom: 0.96, rot: 0.4 },
  { t: 18.80, x: 2500, y: 900,  zoom: 1.00, rot: 0.1 },
  { t: 19.65, x: 3980, y: 890,  zoom: 0.98, rot: -0.3 },
  { t: 23.65, x: 3980, y: 910,  zoom: 1.02, rot: 0.0 },
  { t: 24.55, x: 2500, y: 2860, zoom: 0.96, rot: 0.4 },
  { t: 28.60, x: 2500, y: 2880, zoom: 1.02, rot: -0.2 },
  { t: 33.10, x: 2500, y: 2880, zoom: 1.04, rot: 0.0 },
  { t: 34.00, x: 1020, y: 2860, zoom: 0.96, rot: 0.4 },
  { t: 39.00, x: 1020, y: 2880, zoom: 1.00, rot: 0.0 },
  { t: 43.20, x: 1020, y: 2860, zoom: 0.98, rot: 0.0 },
  { t: 44.66, x: 920,  y: 880,  zoom: 0.96, rot: 0.0 },
];

export function buildBoard(board) {
  board.innerHTML = `
    <!-- ===== STATION 1: PARIS 1920 IQ LAB + THE PATTERN (around x:920, y:900) ===== -->
    <div class="archival-card" id="lab-card" style="left:450px;top:705px;width:930px;padding:26px;transform:rotate(-1.2deg);">
      <div class="tape" style="top:-16px;left:70px;transform:rotate(-7deg);"></div>
      <div class="tape" style="top:-16px;right:70px;transform:rotate(8deg);"></div>
      <div style="font-family:Mono;font-size:22px;color:#D93829;letter-spacing:2px;margin-bottom:10px;">ARCHIVAL NOTE // PARIS, 1920</div>
      <div style="font-family:Editorial;font-size:34px;line-height:1.15;margin-bottom:16px;">
        Binet IQ Test Error Log — Same Age, <span style="color:#D93829;">Same Mistake</span>
      </div>
      <svg viewBox="0 0 860 360" width="100%" style="background:#F4EFE6;border:2px solid #D9D0C1;border-radius:10px;">
        <defs>
          <pattern id="lab-grid" width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#E2D9CA" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="860" height="360" fill="url(#lab-grid)"/>
        <!-- Column headers -->
        <text x="150" y="48" fill="#191714" font-family="monospace" font-size="22" font-weight="bold" text-anchor="middle">AGE 4</text>
        <text x="430" y="48" fill="#191714" font-family="monospace" font-size="22" font-weight="bold" text-anchor="middle">AGE 6</text>
        <text x="710" y="48" fill="#191714" font-family="monospace" font-size="22" font-weight="bold" text-anchor="middle">AGE 8</text>
        <line x1="290" y1="24" x2="290" y2="330" stroke="#D5C9B5" stroke-width="2" stroke-dasharray="6 6"/>
        <line x1="570" y1="24" x2="570" y2="330" stroke="#D5C9B5" stroke-width="2" stroke-dasharray="6 6"/>
        <!-- Identical error clusters per age -->
        <g font-family="monospace" font-size="22" fill="#3D362D">
          <text x="85" y="110">Q3: ✗ Type A</text>
          <text x="85" y="160">Q4: ✗ Type A</text>
          <text x="85" y="210">Q7: ✗ Type A</text>
          <text x="85" y="260">Q9: ✗ Type A</text>

          <text x="365" y="110">Q3: ✓</text>
          <text x="365" y="160">Q5: ✗ Type B</text>
          <text x="365" y="210">Q6: ✗ Type B</text>
          <text x="365" y="260">Q8: ✗ Type B</text>

          <text x="645" y="110">Q3: ✓</text>
          <text x="645" y="160">Q5: ✓</text>
          <text x="645" y="210">Q8: ✓</text>
          <text x="645" y="260">Q12: ✗ Type C</text>
        </g>
        <!-- Sharpie highlight circles & pattern arrow -->
        <rect id="err-box-1" x="62" y="80" width="190" height="200" rx="14" fill="none" stroke="#D93829" stroke-width="6" stroke-dasharray="800" stroke-dashoffset="800"/>
        <rect id="err-box-2" x="342" y="130" width="190" height="150" rx="14" fill="none" stroke="#D93829" stroke-width="6" stroke-dasharray="700" stroke-dashoffset="700"/>
        <path id="err-arrow" d="M 255,180 Q 300,155 338,195 M 316,198 L 341,197 L 333,173"
              fill="none" stroke="#D93829" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="220" stroke-dashoffset="220"/>
      </svg>
    </div>

    <div class="cutout" id="piaget-cutout" style="left:445px;top:220px;width:335px;">
      <img src="./assets/cutouts/piaget_portrait.png" alt="Jean Piaget"/>
    </div>

    <div class="serif-block" id="s1-title" style="left:820px;top:255px;width:560px;font-size:48px;">
      <div class="serif-line">Paris, 1920:</div><br>
      <div class="serif-line"><span class="hl-sweep">Bizarre Mistakes<span class="hl-bar" id="hl-1"></span></span></div><br>
      <div class="serif-line">Weren't Random.</div>
    </div>

    <div class="chip yellow" id="chip-iq" style="left:840px;top:545px;">BINET IQ TESTS</div>
    <div class="chip red" id="chip-pattern" style="left:510px;top:1270px;font-size:28px;">SAME AGE = SAME PATTERN</div>

    <!-- ===== STATION 2: THE 4 STAGES STAIRCASE (around x:2480, y:890) ===== -->
    <div class="serif-block" id="s2-title" style="left:2000px;top:255px;width:960px;font-size:50px;">
      <div class="serif-line">Kids Build Reality in</div><br>
      <div class="serif-line"><span class="hl-sweep">Four Cognitive Stages<span class="hl-bar" id="hl-2"></span></span></div>
    </div>

    <div class="archival-card" id="stages-card" style="left:2010px;top:490px;width:940px;padding:30px;transform:rotate(0.8deg);">
      <div class="tape" style="top:-16px;left:85px;transform:rotate(-5deg);"></div>
      <div class="tape" style="top:-16px;right:85px;transform:rotate(6deg);"></div>
      <div style="font-family:Mono;font-size:22px;color:#D93829;letter-spacing:2px;margin-bottom:14px;">PIAGET'S THEORY // COGNITIVE STAGES</div>
      <svg viewBox="0 0 880 540" width="100%" style="background:#F4EFE6;border:2px solid #D9D0C1;border-radius:10px;">
        <defs>
          <pattern id="st-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E2D9CA" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="880" height="540" fill="url(#st-grid)"/>
        <!-- 4 ascending step cards -->
        <g id="st-step-1" opacity="0.25">
          <rect x="40" y="380" width="195" height="115" rx="10" fill="#FFE14D" stroke="#191714" stroke-width="4"/>
          <text x="58" y="418" font-family="monospace" font-size="18" font-weight="bold" fill="#D93829">01 // 0–2 YRS</text>
          <text x="58" y="452" font-family="Georgia, serif" font-size="22" font-weight="bold" fill="#191714">Sensorimotor</text>
          <text x="58" y="478" font-family="sans-serif" font-size="16" fill="#3D362D">Senses &amp; Peekaboo</text>
        </g>
        <g id="st-step-2" opacity="0.25">
          <rect x="245" y="275" width="195" height="115" rx="10" fill="#FAF6EE" stroke="#191714" stroke-width="4"/>
          <text x="263" y="313" font-family="monospace" font-size="18" font-weight="bold" fill="#D93829">02 // 2–7 YRS</text>
          <text x="263" y="347" font-family="Georgia, serif" font-size="22" font-weight="bold" fill="#191714">Preoperational</text>
          <text x="263" y="373" font-family="sans-serif" font-size="16" fill="#3D362D">Symbols &amp; Egocentrism</text>
        </g>
        <g id="st-step-3" opacity="0.25">
          <rect x="450" y="170" width="195" height="115" rx="10" fill="#FAF6EE" stroke="#191714" stroke-width="4"/>
          <text x="468" y="208" font-family="monospace" font-size="18" font-weight="bold" fill="#D93829">03 // 7–11 YRS</text>
          <text x="468" y="242" font-family="Georgia, serif" font-size="22" font-weight="bold" fill="#191714">Concrete</text>
          <text x="468" y="268" font-family="sans-serif" font-size="16" fill="#3D362D">Logic &amp; Conservation</text>
        </g>
        <g id="st-step-4" opacity="0.25">
          <rect x="655" y="65" width="195" height="115" rx="10" fill="#191714" stroke="#191714" stroke-width="4"/>
          <text x="673" y="103" font-family="monospace" font-size="18" font-weight="bold" fill="#FFE14D">04 // 12+ YRS</text>
          <text x="673" y="137" font-family="Georgia, serif" font-size="22" font-weight="bold" fill="#FAF6EE">Formal</text>
          <text x="673" y="163" font-family="sans-serif" font-size="16" fill="#E6DEC8">Abstract "What If?"</text>
        </g>
        <path id="stages-arrow" d="M 80,350 Q 320,210 640,95 M 608,88 L 645,93 L 621,123"
              fill="none" stroke="#D93829" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="700" stroke-dashoffset="700"/>
      </svg>
    </div>

    <div class="chip" id="chip-mini" style="left:2040px;top:1210px;">NOT MINI ADULTS</div>

    <!-- ===== STATION 3: STAGE 1 SENSORIMOTOR (around x:3980, y:900) ===== -->
    <div class="chip yellow" id="chip-st1" style="left:3530px;top:255px;">STAGE 01 // 0–2 YEARS</div>

    <div class="serif-block" id="s3-title" style="left:3530px;top:345px;width:920px;font-size:50px;">
      <div class="serif-line"><span class="hl-sweep">Object Permanence:<span class="hl-bar" id="hl-3"></span></span></div><br>
      <div class="serif-line">Hidden Toy ≠ Gone</div>
    </div>

    <div class="cutout" id="peekaboo-cutout" style="left:3550px;top:605px;width:860px;">
      <img src="./assets/cutouts/peekaboo_toy.png" alt="Hidden Toy & Blocks"/>
    </div>

    <svg id="svg-s3" viewBox="0 0 960 720" style="position:absolute;left:3500px;top:560px;width:960px;height:720px;pointer-events:none;overflow:visible;">
      <path id="bear-circle" d="M 555,145 C 660,95 795,125 815,235 C 830,335 710,385 590,340 C 485,300 480,185 555,145 Z"
            fill="none" stroke="#D93829" stroke-width="10" stroke-linecap="round" stroke-dasharray="900" stroke-dashoffset="900"/>
    </svg>

    <div class="chip red" id="chip-exists" style="left:3780px;top:1235px;font-size:28px;">STILL EXISTS UNDER BLANKET</div>

    <!-- ===== STATION 4: STAGE 2 -> 3 JUICE & LOGIC CLICKS (around x:2500, y:2860) ===== -->
    <div class="chip" id="chip-st2" style="left:2030px;top:2200px;">STAGE 02 → 03 // AGES 2–11</div>

    <div class="serif-block" id="s4-title" style="left:2030px;top:2290px;width:940px;font-size:48px;">
      <div class="serif-line">Tall Glass ≠ More Juice:</div><br>
      <div class="serif-line"><span class="hl-sweep">When Logic Clicks<span class="hl-bar" id="hl-4"></span></span></div>
    </div>

    <div class="cutout" id="juice-cutout" style="left:2120px;top:2530px;width:740px;">
      <img src="./assets/cutouts/juice_glasses.png" alt="Conservation Juice Glasses"/>
    </div>

    <svg id="svg-s4" viewBox="0 0 900 720" style="position:absolute;left:2050px;top:2500px;width:900px;height:720px;pointer-events:none;overflow:visible;">
      <path id="tall-arrow" d="M 790,110 Q 745,165 715,205 M 712,172 L 711,210 L 748,200"
            fill="none" stroke="#D93829" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="280" stroke-dashoffset="280"/>
      <!-- Equals sign drawn when logic clicks at age 7 -->
      <path id="eq-1" d="M 415,435 L 485,435" fill="none" stroke="#1E7D4B" stroke-width="16" stroke-linecap="round" stroke-dasharray="80" stroke-dashoffset="80"/>
      <path id="eq-2" d="M 415,470 L 485,470" fill="none" stroke="#1E7D4B" stroke-width="16" stroke-linecap="round" stroke-dasharray="80" stroke-dashoffset="80"/>
    </svg>

    <div class="chip red" id="chip-more" style="left:2560px;top:2530px;">AGE 4: "TALL = MORE!"</div>
    <div class="chip yellow" id="chip-conserve" style="left:2160px;top:3305px;font-size:28px;">AGE 7: = SAME VOLUME (CONSERVATION)</div>

    <!-- ===== STATION 5: STAGE 4 & LITTLE SCIENTISTS PAYOFF (around x:1020, y:2860) ===== -->
    <div class="chip yellow" id="chip-st4" style="left:550px;top:2200px;">STAGE 04 // 12+ YEARS</div>

    <div class="serif-block" id="s5-title" style="left:550px;top:2290px;width:940px;font-size:48px;">
      <div class="serif-line"><span class="hl-sweep">Little Scientists<span class="hl-bar" id="hl-5"></span></span></div><br>
      <div class="serif-line">Building the Mind.</div>
    </div>

    <div class="cutout" id="mind-cutout" style="left:655px;top:2510px;width:710px;">
      <img src="./assets/cutouts/scientist_mind.png" alt="Child Scientist Mind"/>
    </div>

    <div class="chip" id="chip-abstract" style="left:540px;top:3345px;">ABSTRACT "WHAT IF?"</div>
    <div class="chip red" id="chip-builders" style="left:990px;top:3345px;">ACTIVE EXPLORERS</div>
  `;
}

function animateChip(el, t, start, tilt = -2) {
  if (!el) return;
  const p = springOut(range(t, start, start + 0.45));
  const drift = Math.sin(t * 1.4 + start) * 5;
  el.style.opacity = String(clamp(p));
  el.style.transform = `translate3d(0, ${(1 - p) * 35 + drift}px, 0) scale(${lerp(0.84, 1, p)}) rotate(${tilt}deg)`;
}

export function updateBoard(board, t, cam) {
  // Station 1: Paris 1920 IQ Lab
  const labCard = board.querySelector('#lab-card');
  if (labCard) labCard.style.transform = `rotate(${-1.5 + Math.sin(t * 0.8) * 0.35}deg)`;

  const piaget = board.querySelector('#piaget-cutout');
  if (piaget) {
    const p = springOut(range(t, 0, 0.55));
    piaget.style.opacity = String(clamp(p));
    piaget.style.transform = `translate3d(0, ${Math.sin(t * 1.5) * 6}px, 0) scale(${lerp(0.88, 1, p)}) rotate(${-3 + Math.sin(t * 1.0) * 0.8}deg)`;
  }

  const hl1 = board.querySelector('#hl-1');
  if (hl1) hl1.style.transform = `scaleX(${easeInOut(range(t, 1.4, 2.8))})`;

  animateChip(board.querySelector('#chip-iq'), t, 3.6, 2);

  // Error boxes & pattern arrow on line 1 & 2 ("not random... same age, same mistakes")
  const eb1 = board.querySelector('#err-box-1');
  if (eb1) eb1.setAttribute('stroke-dashoffset', String(800 * (1 - easeInOut(range(t, 6.6, 8.2)))));
  const eb2 = board.querySelector('#err-box-2');
  if (eb2) eb2.setAttribute('stroke-dashoffset', String(700 * (1 - easeInOut(range(t, 9.4, 10.6)))));
  const ea = board.querySelector('#err-arrow');
  if (ea) ea.setAttribute('stroke-dashoffset', String(220 * (1 - easeInOut(range(t, 10.2, 11.2)))));

  animateChip(board.querySelector('#chip-pattern'), t, 10.0, -1.5);

  // Station 2: 4 Stages Staircase
  const stagesCard = board.querySelector('#stages-card');
  if (stagesCard) stagesCard.style.transform = `rotate(${0.8 + Math.sin(t * 0.7) * 0.3}deg)`;

  const hl2 = board.querySelector('#hl-2');
  if (hl2) hl2.style.transform = `scaleX(${easeInOut(range(t, 14.3, 15.8))})`;

  animateChip(board.querySelector('#chip-mini'), t, 14.8, -2);

  const stepStarts = [15.4, 16.2, 17.0, 17.8];
  stepStarts.forEach((st, idx) => {
    const g = board.querySelector(`#st-step-${idx + 1}`);
    if (g) g.setAttribute('opacity', String(lerp(0.25, 1, easeInOut(range(t, st, st + 0.55)))));
  });
  const sArr = board.querySelector('#stages-arrow');
  if (sArr) sArr.setAttribute('stroke-dashoffset', String(700 * (1 - easeInOut(range(t, 16.0, 18.4)))));

  // Station 3: Sensorimotor Object Permanence
  animateChip(board.querySelector('#chip-st1'), t, 19.1, -1.5);
  const hl3 = board.querySelector('#hl-3');
  if (hl3) hl3.style.transform = `scaleX(${easeInOut(range(t, 19.6, 21.0))})`;

  const peek = board.querySelector('#peekaboo-cutout');
  if (peek) {
    const p = springOut(range(t, 19.2, 19.9));
    peek.style.opacity = String(clamp(p));
    peek.style.transform = `translate3d(0, ${(1 - p) * 50 + Math.sin(t * 1.4) * 6}px, 0) scale(${lerp(0.88, 1, p)}) rotate(${-1.5 + Math.sin(t * 0.9) * 0.7}deg)`;
  }
  const bCirc = board.querySelector('#bear-circle');
  if (bCirc) bCirc.setAttribute('stroke-dashoffset', String(900 * (1 - easeInOut(range(t, 20.8, 22.3)))));
  animateChip(board.querySelector('#chip-exists'), t, 22.0, 1.5);

  // Station 4: Conservation & Logic Clicks
  animateChip(board.querySelector('#chip-st2'), t, 24.0, -1.5);
  const hl4 = board.querySelector('#hl-4');
  if (hl4) hl4.style.transform = `scaleX(${easeInOut(range(t, 29.2, 30.5))})`;

  const juice = board.querySelector('#juice-cutout');
  if (juice) {
    const p = springOut(range(t, 24.1, 24.8));
    juice.style.opacity = String(clamp(p));
    juice.style.transform = `translate3d(0, ${(1 - p) * 50 + Math.sin(t * 1.3) * 5}px, 0) scale(${lerp(0.88, 1, p)}) rotate(${1 + Math.sin(t * 0.8) * 0.5}deg)`;
  }

  const tArr = board.querySelector('#tall-arrow');
  if (tArr) tArr.setAttribute('stroke-dashoffset', String(280 * (1 - easeInOut(range(t, 25.0, 26.2)))));
  animateChip(board.querySelector('#chip-more'), t, 25.4, 2.5);

  // Logic clicks around 28.57s -> equals sign draws + conservation chip pops
  const eq1 = board.querySelector('#eq-1');
  if (eq1) eq1.setAttribute('stroke-dashoffset', String(80 * (1 - easeInOut(range(t, 29.0, 29.6)))));
  const eq2 = board.querySelector('#eq-2');
  if (eq2) eq2.setAttribute('stroke-dashoffset', String(80 * (1 - easeInOut(range(t, 29.4, 30.0)))));
  animateChip(board.querySelector('#chip-conserve'), t, 29.6, -1.5);

  // Station 5: Formal Operational & Little Scientists Payoff
  animateChip(board.querySelector('#chip-st4'), t, 33.4, -1.5);
  const hl5 = board.querySelector('#hl-5');
  if (hl5) hl5.style.transform = `scaleX(${easeInOut(range(t, 41.4, 43.0))})`;

  const mind = board.querySelector('#mind-cutout');
  if (mind) {
    const p = springOut(range(t, 33.6, 34.4));
    mind.style.opacity = String(clamp(p));
    mind.style.transform = `translate3d(0, ${(1 - p) * 55 + Math.sin(t * 1.5) * 6}px, 0) scale(${lerp(0.86, 1, p)}) rotate(${Math.sin(t * 0.9) * 1.1}deg)`;
  }

  animateChip(board.querySelector('#chip-abstract'), t, 34.4, -2);
  animateChip(board.querySelector('#chip-builders'), t, 39.8, 2);
}
