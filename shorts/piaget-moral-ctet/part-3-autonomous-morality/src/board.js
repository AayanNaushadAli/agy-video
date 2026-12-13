import { clamp, lerp, range, easeInOut, springOut } from './collage.js';
import { storyKidSvg, walkAngles } from './presenter.js';

export const DURATION = 33.31;

export const CAM = [
  // Station 1: Justice Scale Tips to Intention > Outcome (0.00 - 16.05)
  { t: 0.00,  x: 540,  y: 740, zoom: 1.00, rot: 0.0 },
  { t: 7.80,  x: 540,  y: 740, zoom: 1.02, rot: -0.2 },
  { t: 15.60, x: 540,  y: 740, zoom: 1.00, rot: 0.0 },

  // Station 2: Flexible Rules Changed Together by Kids (16.05 - 24.35)
  { t: 16.45, x: 1900, y: 740, zoom: 1.00, rot: 0.2 },
  { t: 23.90, x: 1900, y: 740, zoom: 1.01, rot: 0.0 },

  // Station 3: Peer Play + Reciprocity & Fairness (24.35 - 33.31)
  { t: 24.75, x: 3300, y: 740, zoom: 1.00, rot: -0.2 },
  { t: 32.30, x: 3300, y: 740, zoom: 1.02, rot: 0.0 },
  { t: 33.31, x: 3300, y: 740, zoom: 1.02, rot: 0.0 },
];

export function buildBoard(board) {
  board.innerHTML = `
    <!-- ===== STATION 1: BALANCE SCALE INTENTION > OUTCOME (x:540, y:740) ===== -->
    <div class="glass-pill" style="left:60px;top:95px;">PIAGET MORAL THEORY // PART 03</div>
    <div class="hero-title" style="left:60px;top:170px;width:960px;font-size:50px;">
      <span class="accent-mint">Autonomous</span> Morality (9–10+ Yrs)
    </div>

    <div class="story-panel" style="left:60px;top:315px;width:960px;height:520px;">
      <svg id="svg-pm3-s1" viewBox="0 0 960 520" width="100%" height="100%">
        <!-- Balance Scale Pillar -->
        <rect x="468" y="130" width="24" height="310" rx="8" fill="#475569" stroke="#0F172A" stroke-width="3"/>
        <rect x="360" y="425" width="240" height="28" rx="10" fill="#334155" stroke="#0F172A" stroke-width="3"/>
        <g id="pm3-scale"></g>
      </svg>
    </div>

    <div class="story-panel" id="pm3-rel-box" style="left:430px;top:875px;width:590px;padding:26px;border-color:rgba(46,196,182,0.55);opacity:0;">
      <div style="font-family:Mono;font-size:20px;color:#2EC4B6;margin-bottom:8px;">MORAL RELATIVISM (AGES 9-10+)</div>
      <div style="font-family:Display;font-size:32px;line-height:1.2;color:#F8FAFC;">
        Intention &gt; Outcome!<br><span style="color:#FF8A6F;font-size:24px;">"1 Cup Chori = Bada Crime!"</span>
      </div>
    </div>

    <!-- ===== STATION 2: FLEXIBLE RULES / SOCIAL AGREEMENT (x:1900, y:740) ===== -->
    <div class="glass-pill" style="left:1420px;top:95px;">MUTUAL CONSENT // FLEXIBLE RULES</div>
    <div class="hero-title" style="left:1420px;top:170px;width:960px;font-size:50px;">
      Rules = <span class="accent-mint">Aapsi Agreement</span>
    </div>

    <div class="story-panel" style="left:1420px;top:315px;width:960px;height:520px;">
      <svg id="svg-pm3-s2" viewBox="0 0 960 520" width="100%" height="100%">
        <line x1="0" y1="455" x2="960" y2="455" stroke="rgba(148,163,184,0.35)" stroke-width="3"/>
        <rect x="240" y="55" width="480" height="165" rx="18" fill="#1E293B" stroke="#2EC4B6" stroke-width="4"/>
        <text x="480" y="110" text-anchor="middle" font-family="Mono" font-size="22" font-weight="bold" fill="#2EC4B6">PLAYGROUND RULEBOOK</text>
        <text id="pm3-rule-txt" x="480" y="168" text-anchor="middle" font-family="Display" font-size="30" font-weight="bold" fill="#F8FAFC">New Rule Agreed Together! ✓</text>
        <g id="pm3-s2-actors"></g>
      </svg>
    </div>

    <div class="story-panel" style="left:1790px;top:875px;width:590px;padding:26px;border-color:rgba(46,196,182,0.55);">
      <div style="font-family:Mono;font-size:20px;color:#2EC4B6;margin-bottom:8px;">RULES ARE HUMAN-MADE</div>
      <div style="font-family:Display;font-size:32px;line-height:1.2;color:#F8FAFC;">
        Sabki marzi aur fairness se<br><span style="color:#94A3B8;font-size:25px;">rules badal sakte hain!</span>
      </div>
    </div>

    <!-- ===== STATION 3: PEER PLAY + RECIPROCITY (x:3300, y:740) ===== -->
    <div class="glass-pill coral" style="left:2820px;top:95px;">HOW SHIFT HAPPENS // KEY DRIVERS</div>
    <div class="hero-title" style="left:2820px;top:170px;width:960px;font-size:50px;">
      Peer Play &amp; <span class="accent-mint">Reciprocity</span>
    </div>

    <div class="story-panel" style="left:2820px;top:315px;width:960px;height:520px;">
      <svg id="svg-pm3-s3" viewBox="0 0 960 520" width="100%" height="100%">
        <line x1="0" y1="455" x2="960" y2="455" stroke="rgba(148,163,184,0.35)" stroke-width="3"/>
        <g id="pm3-s3-chips"></g>
        <g id="pm3-s3-actors"></g>
      </svg>
    </div>

    <div class="story-panel" style="left:3190px;top:875px;width:590px;padding:26px;border-color:rgba(46,196,182,0.55);">
      <div style="font-family:Mono;font-size:20px;color:#2EC4B6;margin-bottom:8px;">RESTORATIVE JUSTICE &amp; FAIRNESS</div>
      <div style="font-family:Display;font-size:32px;line-height:1.2;color:#F8FAFC;">
        Barabari + Mutual Respect =<br><span style="color:#FF8A6F;font-size:25px;">True Moral Maturity!</span>
      </div>
    </div>
  `;
}

export function updateBoard(board, t) {
  // Station 1: Scale tilts from -16 deg (15 cups) to +18 deg (1 cup bad intention!)
  if (t <= 17.0) {
    const swing = easeInOut(range(t, 1.5, 4.8));
    const tilt = lerp(-16, 18, swing);
    const rad = (tilt * Math.PI) / 180;
    const dx = Math.cos(rad) * 255;
    const dy = Math.sin(rad) * 255;

    board.querySelector('#pm3-scale').innerHTML = `
      <line x1="${(480 - dx).toFixed(1)}" y1="${(150 - dy).toFixed(1)}" x2="${(480 + dx).toFixed(1)}" y2="${(150 + dy).toFixed(1)}"
            stroke="#F8FAFC" stroke-width="10" stroke-linecap="round"/>
      <circle cx="480" cy="150" r="14" fill="#2EC4B6" stroke="#0F172A" stroke-width="4"/>

      <!-- Left Pan: 15 Cups Mistake -->
      <g transform="translate(${(480 - dx).toFixed(1)},${(150 - dy).toFixed(1)})">
        <line x1="0" y1="0" x2="0" y2="95" stroke="#94A3B8" stroke-width="4"/>
        <rect x="-115" y="95" width="230" height="72" rx="14" fill="#1E293B" stroke="#2EC4B6" stroke-width="3.5"/>
        <text x="0" y="128" text-anchor="middle" font-family="Mono" font-size="18" font-weight="bold" fill="#2EC4B6">15 CUPS (MISTAKE)</text>
        <text x="0" y="153" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#CBD5E1">Forgiven ✓</text>
      </g>

      <!-- Right Pan: 1 Cup Intention -->
      <g transform="translate(${(480 + dx).toFixed(1)},${(150 + dy).toFixed(1)})">
        <line x1="0" y1="0" x2="0" y2="95" stroke="#94A3B8" stroke-width="4"/>
        <rect x="-115" y="95" width="230" height="72" rx="14" fill="#FF6B4A" stroke="#0F172A" stroke-width="3.5"/>
        <text x="0" y="128" text-anchor="middle" font-family="Mono" font-size="18" font-weight="bold" fill="#0F172A">1 CUP (INTENTION)</text>
        <text x="0" y="153" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#0F172A">Heavier Guilt!</text>
      </g>
    `;

    const rb = board.querySelector('#pm3-rel-box');
    if (rb) rb.style.opacity = range(t, 7.8, 8.6).toFixed(2);
  }

  // Station 2: Kids walking together to playground rulebook
  if (t >= 15.6 && t <= 25.0) {
    const walkP = easeInOut(range(t, 16.5, 20.5));
    const k1x = lerp(140, 350, walkP);
    const k2x = lerp(820, 610, walkP);
    const w = walkAngles(t * 9.5, 22);
    board.querySelector('#pm3-s2-actors').innerHTML = `
      <g transform="translate(${k1x.toFixed(1)},455)">
        ${storyKidSvg({ hoodie: '#2EC4B6', hoodieDark: '#0D9488', scale: 0.84, legL: w.legL, legR: w.legR, armL: w.armL, armR: -65, bob: w.bob })}
      </g>
      <g transform="translate(${k2x.toFixed(1)},455)">
        ${storyKidSvg({ hoodie: '#A78BFA', hoodieDark: '#7C3AED', scale: 0.84, flip: true, legL: w.legL, legR: w.legR, armL: w.armL, armR: -65, bob: w.bob })}
      </g>
    `;
  }

  // Station 3: Reciprocity chips + kids walking together
  if (t >= 23.8) {
    const chips = [
      { label: '1. PEER INTERACTION', x: 45, y: 45, at: 24.4 },
      { label: '2. LESS EGOCENTRISM', x: 345, y: 45, at: 25.6 },
      { label: '3. RECIPROCITY & FAIRNESS', x: 645, y: 45, at: 26.8 },
    ];
    board.querySelector('#pm3-s3-chips').innerHTML = chips
      .map(c => {
        const s = springOut(range(t, c.at, c.at + 0.45));
        if (s <= 0.02) return '';
        return `
          <g transform="translate(${c.x},${c.y}) scale(${s.toFixed(3)})">
            <rect width="270" height="62" rx="14" fill="#0F172A" stroke="#2EC4B6" stroke-width="3"/>
            <text x="135" y="38" text-anchor="middle" font-family="Mono" font-size="16" font-weight="bold" fill="#2EC4B6">${c.label}</text>
          </g>
        `;
      })
      .join('');

    const walkP = easeInOut(range(t, 24.5, 31.0));
    const kx = lerp(180, 640, walkP);
    const w = t < 31.0 ? walkAngles(t * 9.5, 22) : { legL: 0, legR: 0, armL: -115, armR: -115, bob: 0 };
    board.querySelector('#pm3-s3-actors').innerHTML = `
      <g transform="translate(${kx.toFixed(1)},455)">
        ${storyKidSvg({ hoodie: '#2EC4B6', hoodieDark: '#0D9488', scale: 0.86, legL: w.legL, legR: w.legR, armL: w.armL, armR: w.armR, bob: w.bob })}
      </g>
      <g transform="translate(${(kx + 85).toFixed(1)},455)">
        ${storyKidSvg({ hoodie: '#FF6B4A', hoodieDark: '#C2410C', scale: 0.86, legL: w.legL, legR: w.legR, armL: w.armL, armR: w.armR, bob: w.bob })}
      </g>
    `;
  }
}
