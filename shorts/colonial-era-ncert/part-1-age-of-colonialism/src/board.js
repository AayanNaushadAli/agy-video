import { clamp, lerp, range, easeInOut, springOut } from './collage.js';

export const DURATION = 44.0;

// Camera smoothly glides across 3 editorial stations on the warm paper desk.
// Screen center maps (cam.x, cam.y) -> (540, 780) via src/main.js.
// Using cam.y = 860 keeps board_y 200..1520 cleanly inside the upper/middle Safe Zone,
// leaving the bottom band open for YouTube Shorts UI & the creator's own voice captions.
export const CAM = [
  // Station 1: What Is Colonialism? (0.0 - 14.0s)
  { t: 0.00,  x: 600,  y: 860, zoom: 1.00, rot:  0.0 },
  { t: 6.50,  x: 600,  y: 860, zoom: 1.02, rot: -0.3 },
  { t: 13.40, x: 600,  y: 860, zoom: 1.00, rot:  0.0 },

  // Pan to Station 2: Why Europe Expanded (14.0 - 28.5s)
  { t: 14.55, x: 1950, y: 860, zoom: 1.00, rot:  0.3 },
  { t: 21.50, x: 1950, y: 860, zoom: 1.03, rot:  0.0 },
  { t: 27.90, x: 1950, y: 860, zoom: 1.00, rot: -0.2 },

  // Pan to Station 3: Civilising Mission Myth vs. Reality (28.5 - 44.0s)
  { t: 29.05, x: 3300, y: 860, zoom: 1.00, rot: -0.3 },
  { t: 36.50, x: 3300, y: 860, zoom: 1.03, rot:  0.0 },
  { t: 41.50, x: 3300, y: 880, zoom: 1.04, rot:  0.0 },
  { t: 44.00, x: 3300, y: 880, zoom: 1.04, rot:  0.0 },
];

export function buildBoard(board) {
  board.innerHTML = `
    <style>
      .ev-card {
        position: absolute;
        background: #FAF6EE;
        border: 2px solid rgba(25, 23, 20, 0.16);
        border-radius: 10px;
        padding: 20px 24px;
        box-shadow: 0 14px 28px rgba(38, 28, 16, 0.14);
      }
      .ev-card.red-left { border-left: 8px solid #D93829; }
      .ev-card.yellow-left { border-left: 8px solid #E5B800; }
      .ev-card.ink-left { border-left: 8px solid #191714; }
      .ev-kicker {
        font-family: 'Mono', monospace;
        font-size: 20px;
        letter-spacing: 1.4px;
        color: #9A2B1F;
        margin-bottom: 6px;
        font-weight: 700;
      }
      .ev-title {
        font-family: 'Display', sans-serif;
        font-size: 32px;
        line-height: 1.15;
        color: #191714;
        margin-bottom: 4px;
      }
      .ev-sub {
        font-family: 'Body', sans-serif;
        font-size: 24px;
        line-height: 1.3;
        color: #4A4238;
      }
      .sharpie-svg {
        position: absolute;
        pointer-events: none;
        overflow: visible;
      }
      .stamp-box {
        position: absolute;
        border: 5px solid #D93829;
        color: #D93829;
        background: rgba(250, 246, 238, 0.95);
        font-family: 'Mono', monospace;
        font-weight: 700;
        letter-spacing: 2px;
        padding: 14px 26px;
        border-radius: 8px;
        box-shadow: 0 10px 24px rgba(217, 56, 41, 0.18);
      }
    </style>

    <!-- ================================================================ -->
    <!-- STATION 1: WHAT IS COLONIALISM? (center x:600, y:860)            -->
    <!-- ================================================================ -->
    <div id="s1-chip" class="chip" style="left:120px;top:215px;">NCERT CH.4 // TOPIC 01: AGE OF COLONIALISM</div>

    <div class="serif-block" style="left:120px;top:292px;width:960px;font-size:62px;">
      <div class="serif-line">Not just conquest —</div><br>
      <div class="serif-line">a <span class="hl-sweep">total system<span id="hl-1" class="hl-bar"></span></span> of control.</div>
    </div>

    <!-- Sticker Cutouts -->
    <div id="s1-ship" class="cutout" style="left:105px;top:510px;width:540px;">
      <img src="./assets/cutouts/galleon_ship.png" alt="15th century galleon ship">
    </div>
    <div id="s1-globe" class="cutout" style="left:675px;top:450px;width:355px;">
      <img src="./assets/cutouts/antique_globe.png" alt="Antique globe and dividers">
    </div>

    <!-- 3 Stacked Definition Cards -->
    <div id="s1-c1" class="ev-card ink-left" style="left:120px;top:925px;width:960px;">
      <div class="ev-kicker">PILLAR 01 // POLITICAL CONTROL</div>
      <div class="ev-title">One country takes control of another region</div>
    </div>

    <div id="s1-c2" class="ev-card yellow-left" style="left:120px;top:1060px;width:960px;">
      <div class="ev-kicker">PILLAR 02 // SETTLEMENTS</div>
      <div class="ev-title">Establishing permanent settlements &amp; forts</div>
    </div>

    <div id="s1-c3" class="ev-card red-left" style="left:120px;top:1195px;width:960px;">
      <div class="ev-kicker">PILLAR 03 // IMPOSED RULE</div>
      <div class="ev-title">Forcing foreign political, economic &amp; cultural systems</div>
    </div>

    <!-- Timeline Footnote Strip -->
    <div id="s1-timeline" class="ev-card" style="left:120px;top:1345px;width:960px;background:#191714;color:#FAF6EE;padding:22px 26px;">
      <div style="font-family:'Mono',monospace;font-size:21px;color:#FFE14D;letter-spacing:1.2px;margin-bottom:6px;">HISTORICAL SHIFT</div>
      <div style="font-family:'Display',sans-serif;font-size:29px;line-height:1.25;">
        1st Millennium BCE Empires &rarr; <span style="color:#FFE14D;">15th Century Europe</span><br>
        <span style="font-family:'Body',sans-serif;font-size:22px;color:#D6CFC2;">Spain &bull; Portugal &bull; Britain &bull; France &bull; Netherlands</span>
      </div>
    </div>

    <!-- ================================================================ -->
    <!-- STATION 2: WHY EUROPE EXPANDED (center x:1950, y:860)            -->
    <!-- ================================================================ -->
    <div id="s2-chip" class="chip yellow" style="left:1470px;top:215px;">4 DRIVERS OF EUROPEAN EXPANSION</div>

    <div class="serif-block" style="left:1470px;top:292px;width:960px;font-size:60px;">
      <div class="serif-line">Why Europe raced</div><br>
      <div class="serif-line">to <span class="hl-sweep">conquer the world<span id="hl-2" class="hl-bar"></span></span>.</div>
    </div>

    <div id="s2-chest" class="cutout" style="left:1955px;top:495px;width:475px;">
      <img src="./assets/cutouts/resource_plunder.png" alt="Cargo chest and spices">
    </div>

    <div id="s2-d1" class="ev-card ink-left" style="left:1470px;top:510px;width:455px;">
      <div class="ev-kicker">01 // POLITICAL RIVALRY</div>
      <div class="ev-title" style="font-size:29px;">Power &amp; Territory Race</div>
      <div class="ev-sub">Global influence among European rivals</div>
    </div>

    <div id="s2-d2" class="ev-card red-left" style="left:1470px;top:715px;width:455px;">
      <div class="ev-kicker">02 // ECONOMIC GAIN</div>
      <div class="ev-title" style="font-size:29px;">Resources, Markets &amp; Plunder</div>
      <div class="ev-sub">New trade routes &amp; wealth extraction</div>
    </div>

    <!-- Hand-drawn Sharpie Red Underline + Callout Bracket under Driver 2 -->
    <svg class="sharpie-svg" style="left:1470px;top:815px;width:455px;height:60px;" viewBox="0 0 455 60">
      <path id="s2-circle" d="M 22 22 Q 115 16 205 22 T 310 20" fill="none" stroke="#D93829" stroke-width="5.5" stroke-linecap="round"
        stroke-dasharray="420" stroke-dashoffset="420" />
    </svg>

    <div id="s2-d3" class="ev-card yellow-left" style="left:1470px;top:950px;width:960px;">
      <div class="ev-kicker">03 // RELIGIOUS MOTIVATION</div>
      <div class="ev-title">Converting indigenous populations to Christianity</div>
    </div>

    <div id="s2-d4" class="ev-card ink-left" style="left:1470px;top:1100px;width:960px;">
      <div class="ev-kicker">04 // SCIENTIFIC INQUIRY</div>
      <div class="ev-title">Exploring unknown lands &amp; mapping geography</div>
    </div>

    <div id="s2-warn" class="stamp-box" style="left:1470px;top:1265px;width:960px;text-align:center;font-size:23px;">
      CONQUEST METHOD: MASSACRE &amp; ENSLAVEMENT OF NATIVE POPULATIONS
    </div>

    <!-- ================================================================ -->
    <!-- STATION 3: CIVILISING MISSION MYTH VS REALITY (x:3300, y:860)    -->
    <!-- ================================================================ -->
    <div id="s3-chip" class="chip red" style="left:2820px;top:215px;">MYTH VS. REALITY // FIG. 4.3</div>

    <div class="serif-block" style="left:2820px;top:292px;width:960px;font-size:58px;">
      <div class="serif-line">The 'Civilising Mission'</div><br>
      <div class="serif-line">was a <span class="hl-sweep">cover for exploitation<span id="hl-3" class="hl-bar"></span></span>.</div>
    </div>

    <!-- Masking-taped Archival Card (Punch 1892 style engraving) -->
    <div id="s3-archival" class="archival-card" style="left:2820px;top:495px;width:445px;">
      <div class="tape" style="left:26px;top:-16px;transform:rotate(-8deg);"></div>
      <div class="tape" style="right:26px;top:-16px;transform:rotate(7deg);"></div>
      <img src="./assets/cutouts/colonial_magnate.png" alt="1892 Punch cartoon style magnate with telegraph wire" style="background:#F7F2E8;padding:12px;">
      <div style="font-family:'Mono',monospace;font-size:19px;color:#4A4238;margin-top:12px;letter-spacing:0.8px;">
        1892 SATIRE // TELEGRAPH CONTROL
      </div>
    </div>

    <!-- Claim Card (Right Top) -->
    <div id="s3-claim" class="ev-card yellow-left" style="left:3305px;top:495px;width:475px;">
      <div class="ev-kicker" style="color:#8A6D00;">COLONISERS CLAIMED</div>
      <div class="ev-title" style="font-size:31px;">"Bringing Progress"</div>
      <div class="ev-sub" style="margin-top:8px;">
        Natives were falsely <strong>demonised</strong> as <em>'savage'</em>, <em>'primitive'</em>, or <em>'barbaric'</em>.
      </div>
    </div>

    <!-- Reality Card (Right Bottom) -->
    <div id="s3-reality" class="ev-card red-left" style="left:3305px;top:760px;width:475px;">
      <div class="ev-kicker">THE ACTUAL REALITY</div>
      <div class="ev-title" style="font-size:30px;">Loss &amp; Exploitation</div>
      <div class="ev-sub" style="margin-top:8px;line-height:1.42;">
        &bull; Loss of independence<br>
        &bull; Resource plunder<br>
        &bull; Traditional life destroyed<br>
        &bull; Foreign values imposed
      </div>
    </div>

    <!-- Sharpie Dashed Arrow from Magnate to Reality -->
    <svg class="sharpie-svg" style="left:3222px;top:792px;width:90px;height:100px;" viewBox="0 0 90 100">
      <path id="s3-arrow" d="M 6 52 Q 40 20 74 44" fill="none" stroke="#D93829" stroke-width="5" stroke-linecap="round"
        stroke-dasharray="120" stroke-dashoffset="120" />
      <path id="s3-arrowhead" d="M 61 33 L 77 45 L 59 53" fill="none" stroke="#D93829" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0" />
    </svg>

    <!-- Bottom Verdict + Post-WWII Decolonisation Stamp -->
    <div id="s3-verdict" class="ev-card" style="left:2820px;top:1145px;width:960px;background:#191714;color:#FAF6EE;">
      <div style="font-family:'Mono',monospace;font-size:20px;color:#FFE14D;letter-spacing:1.2px;margin-bottom:6px;">WHO REALLY BENEFITED?</div>
      <div style="font-family:'Display',sans-serif;font-size:30px;line-height:1.25;">
        New economies &amp; tech connected the world &mdash; <span style="color:#FFE14D;">but benefits went mostly to colonisers.</span>
      </div>
    </div>

    <div id="s3-endstamp" class="stamp-box" style="left:2860px;top:1315px;width:880px;text-align:center;font-size:25px;">
      POST-WWII (MID-20TH CENTURY): RAPID DECOLONISATION &amp; INDEPENDENCE
    </div>
  `;
}

function popIn(el, t, start, dur = 0.45, baseRot = 0, slideY = 26) {
  const k = range(t, start, start + dur);
  const s = k === 0 ? 0.85 : lerp(0.85, 1.0, springOut(k));
  const y = lerp(slideY, 0, easeInOut(k));
  el.style.opacity = clamp(k * 2.5);
  el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${s.toFixed(4)}) rotate(${baseRot}deg)`;
}

export function updateBoard(board, t) {
  // ---- STATION 1 (0 - 14s) ----
  const shipDrift = Math.sin(t * 1.4) * 5;
  const globeDrift = Math.cos(t * 1.1) * 5;

  const s1Ship = board.querySelector('#s1-ship');
  const s1Globe = board.querySelector('#s1-globe');
  const kShip = range(t, 0.15, 0.70);
  s1Ship.style.opacity = clamp(kShip * 2);
  s1Ship.style.transform = `translate3d(0, ${(lerp(36, 0, easeInOut(kShip)) + shipDrift).toFixed(1)}px, 0) rotate(${(-3 + Math.sin(t * 0.9) * 0.8).toFixed(2)}deg)`;

  const kGlobe = range(t, 0.85, 1.45);
  s1Globe.style.opacity = clamp(kGlobe * 2);
  s1Globe.style.transform = `translate3d(0, ${(lerp(36, 0, easeInOut(kGlobe)) + globeDrift).toFixed(1)}px, 0) rotate(${(3.5 + Math.cos(t * 0.8) * 0.8).toFixed(2)}deg)`;

  board.querySelector('#hl-1').style.transform = `scaleX(${easeInOut(range(t, 0.6, 1.6))})`;

  popIn(board.querySelector('#s1-c1'), t, 2.2, 0.45, -0.4);
  popIn(board.querySelector('#s1-c2'), t, 4.1, 0.45,  0.3);
  popIn(board.querySelector('#s1-c3'), t, 6.0, 0.45, -0.3);
  popIn(board.querySelector('#s1-timeline'), t, 8.6, 0.55, 0.0);

  // ---- STATION 2 (14.0 - 28.5s) ----
  const s2Chest = board.querySelector('#s2-chest');
  const kChest = range(t, 14.3, 15.0);
  s2Chest.style.opacity = clamp(kChest * 2);
  s2Chest.style.transform = `translate3d(0, ${(lerp(40, 0, easeInOut(kChest)) + Math.sin(t * 1.3) * 4).toFixed(1)}px, 0) rotate(${(2.5 + Math.sin(t * 0.8) * 0.7).toFixed(2)}deg)`;

  board.querySelector('#hl-2').style.transform = `scaleX(${easeInOut(range(t, 14.7, 15.7))})`;

  popIn(board.querySelector('#s2-d1'), t, 17.5, 0.45, -0.5);
  popIn(board.querySelector('#s2-d2'), t, 19.8, 0.45,  0.4);
  const kCircle = easeInOut(range(t, 20.6, 21.6));
  board.querySelector('#s2-circle').style.strokeDashoffset = (420 * (1 - kCircle)).toFixed(1);

  popIn(board.querySelector('#s2-d3'), t, 22.4, 0.45, -0.3);
  popIn(board.querySelector('#s2-d4'), t, 24.4, 0.45,  0.3);
  popIn(board.querySelector('#s2-warn'), t, 26.2, 0.45, -0.6);

  // ---- STATION 3 (28.5 - 44.0s) ----
  board.querySelector('#hl-3').style.transform = `scaleX(${easeInOut(range(t, 29.2, 30.3))})`;
  popIn(board.querySelector('#s3-archival'), t, 29.0, 0.55, -2.0);
  popIn(board.querySelector('#s3-claim'), t, 30.4, 0.45, 0.8);
  popIn(board.querySelector('#s3-reality'), t, 33.8, 0.45, -0.6);

  const kArr = easeInOut(range(t, 34.4, 35.3));
  board.querySelector('#s3-arrow').style.strokeDashoffset = (120 * (1 - kArr)).toFixed(1);
  board.querySelector('#s3-arrowhead').style.opacity = kArr > 0.82 ? clamp((kArr - 0.82) * 6) : 0;

  popIn(board.querySelector('#s3-verdict'), t, 37.0, 0.50, 0.0);
  popIn(board.querySelector('#s3-endstamp'), t, 39.8, 0.50, -1.2);
}
