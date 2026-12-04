import { clamp, lerp, range, easeInOut, springOut } from './collage.js';

export const DURATION = 34.90;

// Continuous virtual camera gliding across the physical evidence board
export const CAM = [
  { t: 0.00, x: 920,  y: 880,  zoom: 0.96, rot: 0.0 },
  { t: 4.30, x: 960,  y: 940,  zoom: 1.06, rot: -0.6 },
  { t: 7.45, x: 1030, y: 980,  zoom: 1.12, rot: -0.8 },
  { t: 8.60, x: 2480, y: 960,  zoom: 0.98, rot: 0.5 },
  { t: 17.20, x: 2520, y: 990,  zoom: 1.04, rot: 0.2 },
  { t: 18.30, x: 2520, y: 2920, zoom: 1.00, rot: -0.4 },
  { t: 25.20, x: 2520, y: 2960, zoom: 1.04, rot: 0.0 },
  { t: 26.40, x: 1120, y: 2940, zoom: 0.98, rot: 0.4 },
  { t: 32.80, x: 1100, y: 2900, zoom: 0.96, rot: 0.0 },
  { t: 34.90, x: 920,  y: 880,  zoom: 0.96, rot: 0.0 },
];

export function buildBoard(board) {
  board.innerHTML = `
    <!-- ===== STATION 1 & 2: EUROPE MAP + AI CHIP HOOK (around x:920, y:880) ===== -->
    <div class="archival-card" id="map-card" style="left:410px;top:360px;width:1020px;transform:rotate(-2deg);">
      <div class="tape" style="top:-16px;left:60px;transform:rotate(-8deg);"></div>
      <div class="tape" style="top:-16px;right:60px;transform:rotate(10deg);"></div>
      <img src="./assets/cutouts/europe_map.jpg" alt="Europe Map"/>
    </div>

    <!-- Red Sharpie circle + arrow over Netherlands (Veldhoven) -->
    <svg id="svg-s1" viewBox="0 0 1200 1200" style="position:absolute;left:360px;top:320px;width:1200px;height:1200px;pointer-events:none;overflow:visible;">
      <path id="nl-circle" d="M 465,455 C 515,410 580,422 590,472 C 600,522 540,565 478,548 C 420,530 422,490 465,455 Z"
            fill="none" stroke="#D93829" stroke-width="10" stroke-linecap="round" stroke-dasharray="520" stroke-dashoffset="520"/>
      <path id="nl-arrow" d="M 350,255 Q 400,355 460,425 M 428,420 L 465,429 L 454,392"
            fill="none" stroke="#D93829" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="400" stroke-dashoffset="400"/>
    </svg>

    <div class="cutout" id="chip-cutout" style="left:440px;top:270px;width:430px;">
      <img src="./assets/cutouts/ai_chip.png" alt="AI Chip"/>
    </div>

    <div class="serif-block" id="s1-title" style="left:870px;top:320px;width:540px;font-size:52px;">
      <div class="serif-line"><span class="hl-sweep">Every AI Chip<span class="hl-bar" id="hl-1"></span></span></div><br>
      <div class="serif-line">Starts Here.</div>
    </div>

    <div class="chip yellow" id="chip-nl" style="left:820px;top:850px;">PIN: VELDHOVEN, NL</div>
    <div class="chip red" id="chip-stop" style="left:540px;top:1140px;font-size:30px;">0% BACKUP SUPPLY</div>

    <!-- ===== STATION 3: ASML EUV MACHINE (around x:2480, y:980) ===== -->
    <div class="serif-block" id="s3-title" style="left:2020px;top:310px;width:920px;font-size:56px;">
      <div class="serif-line">Inside the <span class="hl-sweep">$350M<span class="hl-bar" id="hl-2"></span></span></div><br>
      <div class="serif-line">Laser Machine</div>
    </div>

    <div class="cutout" id="euv-cutout" style="left:2060px;top:560px;width:720px;">
      <img src="./assets/cutouts/euv_machine.png" alt="ASML EUV Machine"/>
    </div>

    <div class="chip" id="chip-asml" style="left:2560px;top:570px;">ASML // HIGH-NA EUV</div>
    <div class="chip yellow" id="chip-drops" style="left:2520px;top:1180px;">50,000 DROPS / SEC</div>

    <!-- ===== STATION 4: MOLTEN TIN & ATOMIC MIRRORS DIAGRAM (around x:2520, y:2940) ===== -->
    <div class="archival-card" id="physics-card" style="left:2040px;top:2410px;width:960px;padding:34px;transform:rotate(1deg);">
      <div class="tape" style="top:-16px;left:90px;transform:rotate(-5deg);"></div>
      <div class="tape" style="top:-16px;right:90px;transform:rotate(7deg);"></div>
      <div style="font-family:Mono;font-size:24px;color:#D93829;letter-spacing:2px;margin-bottom:14px;">EUV LIGHT ENGINE // STEP BY STEP</div>
      <div style="font-family:Editorial;font-size:46px;line-height:1.15;margin-bottom:24px;">
        <span class="hl-sweep">50,000 Tin Drops/Sec<span class="hl-bar" id="hl-3"></span></span> → Plasma
      </div>
      <svg viewBox="0 0 880 420" width="100%" style="background:#F4EFE6;border:2px solid #D9D0C1;border-radius:10px;">
        <!-- Grid -->
        <defs>
          <pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E2D9CA" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="880" height="420" fill="url(#g)"/>
        <!-- Laser Emitter -->
        <rect x="40" y="165" width="130" height="90" rx="10" fill="#191714"/>
        <text x="105" y="218" fill="#FAF6EE" font-family="monospace" font-size="20" text-anchor="middle">CO2 LASER</text>
        <!-- Laser beam -->
        <path id="beam-1" d="M 170,210 L 380,210" stroke="#D93829" stroke-width="7" stroke-dasharray="220" stroke-dashoffset="220"/>
        <!-- Tin droplet -> Plasma burst -->
        <circle id="tin-drop" cx="395" cy="210" r="22" fill="#9AA6B8" stroke="#191714" stroke-width="4"/>
        <circle id="plasma-ring" cx="395" cy="210" r="56" fill="none" stroke="#6C47FF" stroke-width="6" stroke-dasharray="14 10" opacity="0"/>
        <!-- EUV bounce off Curved Mirror -->
        <path id="beam-2" d="M 415,195 L 690,95 L 690,340" fill="none" stroke="#6C47FF" stroke-width="8" stroke-dasharray="600" stroke-dashoffset="600"/>
        <!-- Curved Bragg Mirror -->
        <path d="M 630,75 Q 695,115 745,75" fill="none" stroke="#191714" stroke-width="16" stroke-linecap="round"/>
        <path d="M 635,77 Q 695,114 740,77" fill="none" stroke="#7AD7F0" stroke-width="6" stroke-linecap="round"/>
        <text x="690" y="50" fill="#191714" font-family="monospace" font-size="20" text-anchor="middle" font-weight="bold">ATOMIC MIRROR</text>
        <!-- Target Wafer Pad -->
        <rect x="615" y="340" width="150" height="22" rx="6" fill="#2A4D7A"/>
        <text x="690" y="390" fill="#191714" font-family="monospace" font-size="18" text-anchor="middle">13.5 nm PRINT</text>
      </svg>
    </div>

    <div class="chip yellow" id="chip-mirror" style="left:2120px;top:3360px;">MIRROR: ATOMIC SMOOTHNESS</div>

    <!-- ===== STATION 5: SILICON WAFER + PAYOFF (around x:1120, y:2940) ===== -->
    <div class="serif-block" id="s5-title" style="left:650px;top:2310px;width:920px;font-size:52px;">
      <div class="serif-line">Billions of Circuits on</div><br>
      <div class="serif-line"><span class="hl-sweep">One Silicon Wafer<span class="hl-bar" id="hl-4"></span></span></div>
    </div>

    <div class="cutout" id="wafer-cutout" style="left:770px;top:2600px;width:680px;">
      <img src="./assets/cutouts/silicon_wafer.png" alt="Silicon Wafer"/>
    </div>

    <div class="chip" id="chip-nm" style="left:690px;top:3290px;">SCALE: 2 NANOMETERS</div>
    <div class="chip red" id="chip-keys" style="left:1080px;top:3290px;">KEYS TO THE AI AGE</div>
  `;
}

function animateChip(el, t, start, end, tilt = -2) {
  if (!el) return;
  const p = springOut(range(t, start, start + 0.45));
  const drift = Math.sin(t * 1.4 + start) * 5;
  el.style.opacity = String(clamp(p));
  el.style.transform = `translate3d(0, ${(1 - p) * 35 + drift}px, 0) scale(${lerp(0.84, 1, p)}) rotate(${tilt}deg)`;
}

export function updateBoard(board, t, cam) {
  // Subtle breathing on stickers & archival map
  const mapCard = board.querySelector('#map-card');
  if (mapCard) mapCard.style.transform = `rotate(${-2 + Math.sin(t * 0.8) * 0.4}deg)`;

  const chip = board.querySelector('#chip-cutout');
  if (chip) {
    const p = springOut(range(t, 0, 0.5));
    chip.style.transform = `translate3d(0, ${Math.sin(t * 1.6) * 7}px, 0) scale(${lerp(0.88, 1, p)}) rotate(${-5 + Math.sin(t * 1.1) * 1.2}deg)`;
  }

  // Highlight sweeps
  const hl1 = board.querySelector('#hl-1');
  if (hl1) hl1.style.transform = `scaleX(${easeInOut(range(t, 0.35, 1.35))})`;
  const hl2 = board.querySelector('#hl-2');
  if (hl2) hl2.style.transform = `scaleX(${easeInOut(range(t, 8.8, 10.2))})`;
  const hl3 = board.querySelector('#hl-3');
  if (hl3) hl3.style.transform = `scaleX(${easeInOut(range(t, 18.2, 19.8))})`;
  const hl4 = board.querySelector('#hl-4');
  if (hl4) hl4.style.transform = `scaleX(${easeInOut(range(t, 26.5, 28.0))})`;

  // Sharpie SVG draw-ons
  const nlArr = board.querySelector('#nl-arrow');
  if (nlArr) nlArr.setAttribute('stroke-dashoffset', String(400 * (1 - easeInOut(range(t, 1.6, 2.8)))));
  const nlCirc = board.querySelector('#nl-circle');
  if (nlCirc) nlCirc.setAttribute('stroke-dashoffset', String(520 * (1 - easeInOut(range(t, 2.4, 3.6)))));

  // Chips popping in on beat
  animateChip(board.querySelector('#chip-nl'), t, 2.8, 7.6, -2);
  animateChip(board.querySelector('#chip-stop'), t, 4.5, 7.8, 2);

  // Station 3 EUV machine
  const euv = board.querySelector('#euv-cutout');
  if (euv) {
    const p = springOut(range(t, 8.0, 8.75));
    euv.style.opacity = String(clamp(p));
    euv.style.transform = `translate3d(0, ${(1 - p) * 60 + Math.sin(t * 1.3) * 6}px, 0) scale(${lerp(0.9, 1, p)}) rotate(${1.5 + Math.sin(t * 0.9) * 0.6}deg)`;
  }
  animateChip(board.querySelector('#chip-asml'), t, 9.2, 17.5, 2.5);
  animateChip(board.querySelector('#chip-drops'), t, 14.2, 18.0, -2);

  // Station 4 Physics Diagram animations
  const b1 = board.querySelector('#beam-1');
  if (b1) b1.setAttribute('stroke-dashoffset', String(220 * (1 - easeInOut(range(t, 18.0, 19.0)))));
  const b2 = board.querySelector('#beam-2');
  if (b2) b2.setAttribute('stroke-dashoffset', String(600 * (1 - easeInOut(range(t, 21.4, 23.0)))));
  const plasma = board.querySelector('#plasma-ring');
  if (plasma) {
    const pp = clamp(range(t, 19.6, 20.4));
    plasma.setAttribute('opacity', String(pp));
    plasma.setAttribute('transform', `rotate(${(t * 90) % 360} 395 210)`);
  }
  const tin = board.querySelector('#tin-drop');
  if (tin) {
    const flat = range(t, 18.4, 19.6);
    tin.setAttribute('rx', String(22 + flat * 14));
    tin.setAttribute('fill', t > 19.8 ? '#FFD43B' : '#9AA6B8');
  }
  animateChip(board.querySelector('#chip-mirror'), t, 22.0, 26.0, -1.5);

  // Station 5 Silicon Wafer
  const wafer = board.querySelector('#wafer-cutout');
  if (wafer) {
    const p = springOut(range(t, 26.0, 26.8));
    wafer.style.opacity = String(clamp(p));
    wafer.style.transform = `scale(${lerp(0.85, 1, p)}) rotate(${(t - 26) * 4}deg)`;
  }
  animateChip(board.querySelector('#chip-nm'), t, 27.0, 34.9, -2);
  animateChip(board.querySelector('#chip-keys'), t, 30.2, 34.9, 2);
}
