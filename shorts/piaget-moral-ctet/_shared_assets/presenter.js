// Foreground Female Presenter ("Saba / Storyteller") + Background Story Characters
// Completely fresh Midnight Indigo + Coral/Mint modern animated style.

export function renderPresenter(container, t, isSpeaking = false) {
  const sway = Math.sin(t * 1.9) * 2.5;
  const bob = Math.sin(t * 3.1) * 3.5;
  // Natural eye blink every ~3.4s
  const blinkPhase = t % 3.4;
  const isBlink = blinkPhase > 3.22;
  // Lip sync open/close cadence while speaking
  const mouthOpen = isSpeaking ? 0.35 + 0.65 * Math.abs(Math.sin(t * 19)) : 0;
  // Gesture cycling: pointing up-right toward background story!
  const rightArmRot = -112 + Math.sin(t * 3.4) * 14;
  const leftArmRot = 18 + Math.sin(t * 2.5) * 10;

  const mouthSvg =
    mouthOpen > 0.25
      ? `<ellipse cx="0" cy="18" rx="10" ry="${(3 + mouthOpen * 7).toFixed(1)}" fill="#7F1D1D" stroke="#0F172A" stroke-width="2.5"/>
         <path d="M -6,15 Q 0,13 6,15" stroke="#F8FAFC" stroke-width="2" fill="none"/>`
      : `<path d="M -9,16 Q 0,24 9,16" fill="none" stroke="#0F172A" stroke-width="3" stroke-linecap="round"/>`;

  const eyeL = isBlink
    ? `<path d="M -22,-6 Q -14,-1 -6,-6" fill="none" stroke="#0F172A" stroke-width="3" stroke-linecap="round"/>`
    : `<circle cx="-14" cy="-6" r="4.8" fill="#0F172A"/><circle cx="-12.5" cy="-7.5" r="1.6" fill="#FFFFFF"/>`;
  const eyeR = isBlink
    ? `<path d="M 8,-6 Q 16,-1 24,-6" fill="none" stroke="#0F172A" stroke-width="3" stroke-linecap="round"/>`
    : `<circle cx="16" cy="-6" r="4.8" fill="#0F172A"/><circle cx="17.5" cy="-7.5" r="1.6" fill="#FFFFFF"/>`;

  container.innerHTML = `
    <svg viewBox="0 0 380 580" width="100%" height="100%">
      <!-- Soft studio rim glow behind presenter -->
      <ellipse cx="185" cy="360" rx="145" ry="200" fill="rgba(46, 196, 182, 0.14)"/>

      <g transform="translate(185,${(565 + bob).toFixed(1)}) rotate(${(sway * 0.4).toFixed(2)}, 0, -250)">
        <!-- Legs / Trousers (standing pose) -->
        <rect x="-42" y="-175" width="34" height="175" rx="14" fill="#1E293B" stroke="#0F172A" stroke-width="4"/>
        <rect x="8" y="-175" width="34" height="175" rx="14" fill="#273549" stroke="#0F172A" stroke-width="4"/>

        <!-- Left Arm (resting / gesturing gently) -->
        <g transform="translate(-62,-325) rotate(${leftArmRot.toFixed(1)})">
          <rect x="-14" y="0" width="28" height="125" rx="14" fill="#E05538" stroke="#0F172A" stroke-width="4"/>
          <circle cx="0" cy="132" r="14" fill="#EAB896" stroke="#0F172A" stroke-width="3.5"/>
        </g>

        <!-- Torso / Coral Blazer + Mint Top -->
        <path d="M -64,-340 C -66,-365 66,-365 64,-340 L 58,-168 C 58,-154 -58,-154 -58,-168 Z"
              fill="#FF6B4A" stroke="#0F172A" stroke-width="4.5" stroke-linejoin="round"/>
        <polygon points="-24,-356 24,-356 12,-215 -12,-215" fill="#2EC4B6" stroke="#0F172A" stroke-width="3.2"/>
        <!-- Blazer Lapels -->
        <polygon points="-24,-356 -48,-285 -12,-235" fill="#E05538" stroke="#0F172A" stroke-width="3"/>
        <polygon points="24,-356 48,-285 12,-235" fill="#E05538" stroke="#0F172A" stroke-width="3"/>

        <!-- Hair Back -->
        <path d="M -66,-430 C -78,-355 -68,-295 -46,-282 L 46,-282 C 68,-295 78,-355 66,-430 Z"
              fill="#1E1B24" stroke="#0F172A" stroke-width="4"/>

        <!-- Neck & Head -->
        <rect x="-18" y="-382" width="36" height="36" rx="10" fill="#E0AC88" stroke="#0F172A" stroke-width="3.5"/>
        <g transform="translate(0,-430) rotate(${(sway * 0.7).toFixed(2)})">
          <ellipse cx="0" cy="0" rx="54" ry="60" fill="#EAB896" stroke="#0F172A" stroke-width="4.5"/>
          <!-- Hair Front Wave -->
          <path d="M -54,-12 C -58,-72 28,-82 54,-36 C 58,-20 55,-6 48,2 C 26,-36 -20,-34 -48,0 Z"
                fill="#1E1B24" stroke="#0F172A" stroke-width="3.8" stroke-linejoin="round"/>
          <!-- Glasses -->
          <circle cx="-14" cy="-6" r="15" fill="rgba(255,255,255,0.12)" stroke="#F8FAFC" stroke-width="2.6"/>
          <circle cx="16" cy="-6" r="15" fill="rgba(255,255,255,0.12)" stroke="#F8FAFC" stroke-width="2.6"/>
          <line x1="1" y1="-6" x2="1" y2="-6" stroke="#F8FAFC" stroke-width="2.6"/>
          ${eyeL}
          ${eyeR}
          <path d="M -25,-25 Q -14,-30 -4,-25 M 6,-25 Q 16,-30 26,-25" fill="none" stroke="#1E1B24" stroke-width="3.2" stroke-linecap="round"/>
          ${mouthSvg}
        </g>

        <!-- Right Arm (Pointing up toward background story!) -->
        <g transform="translate(56,-320) rotate(${rightArmRot.toFixed(1)})">
          <rect x="-14" y="0" width="28" height="125" rx="14" fill="#FF6B4A" stroke="#0F172A" stroke-width="4"/>
          <circle cx="0" cy="130" r="14" fill="#EAB896" stroke="#0F172A" stroke-width="3.5"/>
          <!-- Pointing finger -->
          <rect x="-4" y="132" width="10" height="24" rx="5" fill="#EAB896" stroke="#0F172A" stroke-width="3"/>
        </g>

        <!-- Presenter Badge -->
        <rect x="-48" y="-205" width="96" height="28" rx="14" fill="#0B132B" stroke="#2EC4B6" stroke-width="2.5"/>
        <text x="0" y="-186" text-anchor="middle" font-family="Mono, monospace" font-size="14" font-weight="bold" fill="#2EC4B6">EXPLAINER</text>
      </g>
    </svg>
  `;
}

export function storyKidSvg({
  hoodie = '#38BDF8',
  hoodieDark = '#0284C7',
  skin = '#EAB896',
  scale = 1,
  flip = false,
  legL = 0,
  legR = 0,
  armL = 0,
  armR = 0,
  bob = 0,
  mouth = 'smile',
  brow = 'neutral',
} = {}) {
  const sx = (flip ? -1 : 1) * scale;
  const mouthPath =
    mouth === 'oops'
      ? `<ellipse cx="8" cy="-166" rx="7" ry="8" fill="#7F1D1D" stroke="#0F172A" stroke-width="2.6"/>`
      : mouth === 'evil'
      ? `<path d="M 0,-168 Q 9,-160 18,-170" fill="none" stroke="#0F172A" stroke-width="3" stroke-linecap="round"/>`
      : `<path d="M 0,-169 Q 8,-161 15,-168" fill="none" stroke="#0F172A" stroke-width="3" stroke-linecap="round"/>`;
  const browPath =
    brow === 'worried'
      ? `<path d="M -5,-188 L 5,-193 M 11,-193 L 21,-188" fill="none" stroke="#0F172A" stroke-width="2.8" stroke-linecap="round"/>`
      : brow === 'mischief'
      ? `<path d="M -5,-192 L 5,-187 M 11,-187 L 21,-192" fill="none" stroke="#0F172A" stroke-width="3" stroke-linecap="round"/>`
      : `<path d="M -4,-190 Q 1,-193 5,-190 M 11,-190 Q 15,-193 20,-190" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linecap="round"/>`;

  return `
    <g transform="translate(0,${bob.toFixed(1)}) scale(${sx.toFixed(3)},${scale.toFixed(3)})">
      <ellipse cx="0" cy="${(4 - bob).toFixed(1)}" rx="32" ry="7" fill="rgba(0,0,0,0.32)"/>
      <g transform="translate(-8,-138) rotate(${armL.toFixed(1)})">
        <rect x="-7" y="0" width="14" height="54" rx="7" fill="${hoodieDark}" stroke="#0F172A" stroke-width="3.2"/>
        <circle cx="0" cy="56" r="7.5" fill="${skin}" stroke="#0F172A" stroke-width="3"/>
      </g>
      <g transform="translate(-10,-72) rotate(${legL.toFixed(1)})">
        <rect x="-8" y="0" width="16" height="58" rx="7" fill="#1E293B" stroke="#0F172A" stroke-width="3.2"/>
        <path d="M -9,56 L 16,56 Q 22,56 22,65 L -9,65 Z" fill="#F8FAFC" stroke="#0F172A" stroke-width="3"/>
      </g>
      <g transform="translate(8,-72) rotate(${legR.toFixed(1)})">
        <rect x="-8" y="0" width="16" height="58" rx="7" fill="#334155" stroke="#0F172A" stroke-width="3.2"/>
        <path d="M -9,56 L 16,56 Q 22,56 22,65 L -9,65 Z" fill="#F8FAFC" stroke="#0F172A" stroke-width="3"/>
      </g>
      <path d="M -22,-146 C -22,-154 22,-154 22,-146 L 25,-76 C 25,-69 -25,-69 -25,-76 Z"
            fill="${hoodie}" stroke="#0F172A" stroke-width="3.5"/>
      <circle cx="0" cy="-182" r="30" fill="${skin}" stroke="#0F172A" stroke-width="3.5"/>
      <path d="M -30,-184 C -32,-216 4,-224 26,-204 C 31,-199 31,-190 27,-186 C 14,-198 -8,-198 -22,-180 Z"
            fill="#1E1B24" stroke="#0F172A" stroke-width="3.2"/>
      <circle cx="2" cy="-182" r="3.4" fill="#0F172A"/>
      <circle cx="16" cy="-182" r="3.4" fill="#0F172A"/>
      ${browPath}
      ${mouthPath}
      <g transform="translate(8,-136) rotate(${armR.toFixed(1)})">
        <rect x="-7" y="0" width="14" height="54" rx="7" fill="${hoodie}" stroke="#0F172A" stroke-width="3.2"/>
        <circle cx="0" cy="56" r="7.5" fill="${skin}" stroke="#0F172A" stroke-width="3"/>
      </g>
    </g>
  `;
}

export function walkAngles(phase, amp = 26) {
  const s = Math.sin(phase);
  return {
    legL: s * amp,
    legR: -s * amp,
    armL: -s * (amp * 0.85),
    armR: s * (amp * 0.85),
    bob: Math.abs(s) * -7,
  };
}
