import { clamp, lerp, range, easeInOut, springOut } from './collage.js';
import { storyKidSvg, walkAngles } from './presenter.js';

export const DURATION = 29.71;

export const CAM = [
  // Station 1: Cookie Steal & Stairs Slip - Immanent Justice (0.00 - 14.71)
  { t: 0.00,  x: 540,  y: 740, zoom: 1.00, rot: 0.0 },
  { t: 7.20,  x: 540,  y: 740, zoom: 1.02, rot: -0.2 },
  { t: 14.30, x: 540,  y: 740, zoom: 1.00, rot: 0.0 },

  // Station 2: Adult Authority & Unilateral Respect (14.71 - 21.74)
  { t: 15.10, x: 1900, y: 740, zoom: 1.00, rot: 0.2 },
  { t: 21.30, x: 1900, y: 740, zoom: 1.01, rot: 0.0 },

  // Station 3: Expiatory Punishment (21.74 - 29.71)
  { t: 22.15, x: 3300, y: 740, zoom: 1.00, rot: -0.2 },
  { t: 28.80, x: 3300, y: 740, zoom: 1.02, rot: 0.0 },
  { t: 29.71, x: 3300, y: 740, zoom: 1.02, rot: 0.0 },
];

export function buildBoard(board) {
  board.innerHTML = `
    <!-- ===== STATION 1: COOKIE & STAIRS SLIP (x:540, y:740) ===== -->
    <div class="glass-pill coral" style="left:60px;top:95px;">PIAGET MORAL THEORY // PART 02</div>
    <div class="hero-title" style="left:60px;top:170px;width:960px;font-size:52px;">
      <span class="accent-coral">Immanent Justice</span> Kya Hai?
    </div>

    <div class="story-panel" style="left:60px;top:315px;width:960px;height:520px;">
      <svg id="svg-pm2-s1" viewBox="0 0 960 520" width="100%" height="100%">
        <!-- Cookie table left -->
        <rect x="65" y="345" width="150" height="18" rx="6" fill="#475569" stroke="#0F172A" stroke-width="3"/>
        <rect x="95" y="280" width="68" height="65" rx="10" fill="#2EC4B6" stroke="#0F172A" stroke-width="3"/>
        <text x="129" y="320" text-anchor="middle" font-family="Mono" font-size="14" font-weight="bold" fill="#0F172A">COOKIES</text>
        <!-- Stairs on right -->
        <path d="M 380,460 L 490,460 L 490,400 L 600,400 L 600,340 L 710,340 L 710,280 L 890,280" fill="none" stroke="#94A3B8" stroke-width="10" stroke-linejoin="round"/>
        <line x1="0" y1="460" x2="960" y2="460" stroke="rgba(148,163,184,0.35)" stroke-width="3"/>
        <g id="pm2-s1-actors"></g>
      </svg>
    </div>

    <div class="story-panel" id="pm2-justice-box" style="left:430px;top:875px;width:590px;padding:26px;border-color:rgba(46,196,182,0.55);opacity:0;">
      <div style="font-family:Mono;font-size:20px;color:#2EC4B6;margin-bottom:8px;">IMMANENT JUSTICE (AGES 5-9)</div>
      <div style="font-family:Display;font-size:32px;line-height:1.2;color:#F8FAFC;">
        "Rule toda → Nature ne saza di!"<br><span style="color:#FF8A6F;font-size:24px;">Automatic punishment belief.</span>
      </div>
    </div>

    <!-- ===== STATION 2: ADULT AUTHORITY (x:1900, y:740) ===== -->
    <div class="glass-pill" style="left:1420px;top:95px;">HETERONOMOUS STAGE // AUTHORITY</div>
    <div class="hero-title" style="left:1420px;top:170px;width:960px;font-size:52px;">
      Unilateral <span class="accent-mint">Adult Respect</span>
    </div>

    <div class="story-panel" style="left:1420px;top:315px;width:960px;height:520px;">
      <svg id="svg-pm2-s2" viewBox="0 0 960 520" width="100%" height="100%">
        <line x1="0" y1="455" x2="960" y2="455" stroke="rgba(148,163,184,0.35)" stroke-width="3"/>
        <g id="pm2-s2-actors"></g>
      </svg>
    </div>

    <div class="story-panel" style="left:1790px;top:875px;width:590px;padding:26px;border-color:rgba(46,196,182,0.55);">
      <div style="font-family:Mono;font-size:20px;color:#2EC4B6;margin-bottom:8px;">MORAL REALISM BELIEF</div>
      <div style="font-family:Display;font-size:32px;line-height:1.2;color:#F8FAFC;">
        Bina sawal ke obey karna,<br><span style="color:#94A3B8;font-size:25px;">aur punishment ko hi justice maanna.</span>
      </div>
    </div>

    <!-- ===== STATION 3: EXPIATORY PUNISHMENT (x:3300, y:740) ===== -->
    <div class="glass-pill coral" style="left:2820px;top:95px;">PUNISHMENT TYPE // AGES 5-9</div>
    <div class="hero-title" style="left:2820px;top:170px;width:960px;font-size:52px;">
      <span class="accent-coral">Expiatory</span> Punishment
    </div>

    <div class="story-panel" style="left:2820px;top:315px;width:960px;height:520px;">
      <svg id="svg-pm2-s3" viewBox="0 0 960 520" width="100%" height="100%">
        <rect x="45" y="60" width="415" height="390" rx="20" fill="rgba(255,107,74,0.18)" stroke="#FF6B4A" stroke-width="4"/>
        <text x="252" y="125" text-anchor="middle" font-family="Mono" font-size="22" font-weight="bold" fill="#FF8A6F">EXPIATORY (5-9 YRS)</text>
        <text x="252" y="190" text-anchor="middle" font-family="Display" font-size="30" font-weight="bold" fill="#F8FAFC">Harsh / Painful</text>
        <text x="252" y="235" text-anchor="middle" font-family="Display" font-size="30" font-weight="bold" fill="#F8FAFC">Punishment!</text>
        <text x="252" y="310" text-anchor="middle" font-family="sans-serif" font-size="22" fill="#CBD5E1">Saza milna zaroori hai,</text>
        <text x="252" y="345" text-anchor="middle" font-family="sans-serif" font-size="22" fill="#CBD5E1">chahe nuksaan fix ho ya nahi.</text>

        <rect x="500" y="60" width="415" height="390" rx="20" fill="rgba(46,196,182,0.08)" stroke="rgba(46,196,182,0.4)" stroke-width="3"/>
        <text x="707" y="125" text-anchor="middle" font-family="Mono" font-size="22" font-weight="bold" fill="#2EC4B6">RESTORATIVE (LATER)</text>
        <text x="707" y="190" text-anchor="middle" font-family="Display" font-size="30" font-weight="bold" fill="#94A3B8">Fix What Was</text>
        <text x="707" y="235" text-anchor="middle" font-family="Display" font-size="30" font-weight="bold" fill="#94A3B8">Broken</text>
        <text x="707" y="310" text-anchor="middle" font-family="sans-serif" font-size="22" fill="#64748B">Galti sudharne par dhyan</text>
        <text x="707" y="345" text-anchor="middle" font-family="sans-serif" font-size="22" fill="#64748B">(Autonomous stage)</text>
      </svg>
    </div>

    <div class="story-panel" style="left:3190px;top:875px;width:590px;padding:26px;border-color:rgba(255,107,74,0.55);">
      <div style="font-family:Mono;font-size:20px;color:#FF8A6F;margin-bottom:8px;">NEXT PART: AUTONOMOUS STAGE</div>
      <div style="font-family:Display;font-size:32px;line-height:1.2;color:#F8FAFC;">
        9+ saal ke baad soch badalti hai!<br><span style="color:#2EC4B6;font-size:24px;">Intention &gt; Outcome</span>
      </div>
    </div>
  `;
}

export function updateBoard(board, t) {
  // Station 1: Kid grabs cookie, runs to stairs, slips & lightning flashes!
  if (t <= 15.8) {
    const runP = easeInOut(range(t, 0.5, 4.2));
    const kx = lerp(190, 560, runP);
    const ky = kx < 490 ? 460 : 400;
    const slip = easeInOut(range(t, 4.3, 5.4));
    const fallRot = slip * 78;
    const w = t < 4.2 ? walkAngles(t * 13, 28) : { legL: 25, legR: -25, armL: -135, armR: -135, bob: 0 };
    const zapOp = range(t, 5.2, 5.8);

    board.querySelector('#pm2-s1-actors').innerHTML = `
      <g transform="translate(${kx.toFixed(1)},${ky.toFixed(1)}) rotate(${fallRot.toFixed(1)}, 0, -40)">
        ${storyKidSvg({ hoodie: '#FF6B4A', hoodieDark: '#C2410C', scale: 0.88, legL: w.legL, legR: w.legR, armL: w.armL, armR: w.armR, bob: w.bob, mouth: slip > 0.3 ? 'oops' : 'evil', brow: slip > 0.3 ? 'worried' : 'mischief' })}
      </g>
      ${zapOp > 0.05 ? `
        <g opacity="${zapOp.toFixed(2)}" transform="translate(515,120)">
          <polygon points="0,-55 -28,10 -4,10 -18,65 32,-12 4,-12" fill="#A78BFA" stroke="#F8FAFC" stroke-width="3"/>
          <text x="205" y="-5" text-anchor="middle" font-family="Display" font-size="30" font-weight="bold" fill="#A78BFA">SLIP! "Saza mil gayi!"</text>
        </g>` : ''}
    `;

    const jb = board.querySelector('#pm2-justice-box');
    if (jb) jb.style.opacity = range(t, 7.2, 8.2).toFixed(2);
  }

  // Station 2: Big rule scroll vs small kid nodding
  if (t >= 14.3 && t <= 22.8) {
    const walkP = easeInOut(range(t, 15.0, 18.0));
    const kx = lerp(220, 390, walkP);
    const w = t < 18.0 ? walkAngles(t * 9, 20) : { legL: 0, legR: 0, armL: 0, armR: 0, bob: 0 };
    board.querySelector('#pm2-s2-actors').innerHTML = `
      <g transform="translate(${kx.toFixed(1)},455)">
        ${storyKidSvg({ hoodie: '#38BDF8', hoodieDark: '#0284C7', scale: 0.82, legL: w.legL, legR: w.legR, armL: w.armL, armR: w.armR, bob: w.bob })}
      </g>
      <rect x="520" y="95" width="320" height="360" rx="18" fill="#1E293B" stroke="#2EC4B6" stroke-width="4"/>
      <text x="680" y="160" text-anchor="middle" font-family="Mono" font-size="24" font-weight="bold" fill="#2EC4B6">ADULT RULES</text>
      <text x="680" y="235" text-anchor="middle" font-family="Display" font-size="28" fill="#F8FAFC">• Obey Authority</text>
      <text x="680" y="295" text-anchor="middle" font-family="Display" font-size="28" fill="#F8FAFC">• Don't Question</text>
      <text x="680" y="355" text-anchor="middle" font-family="Display" font-size="28" fill="#FF8A6F">• Punish Mistakes</text>
    `;
  }
}
