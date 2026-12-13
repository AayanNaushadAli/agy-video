// Botanical Comic-Storybook characters & props for Kohlberg Moral Development.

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

export function charSvg({
  coat = '#EA580C',
  coatDark = '#C2410C',
  hair = '#1E293B',
  skin = '#ECC09B',
  scale = 1,
  flip = false,
  legL = 0,
  legR = 0,
  armL = 0,
  armR = 0,
  bob = 0,
  mouth = 'smile', // 'smile' | 'talk' | 'sad'
  glasses = false,
  longHair = false,
} = {}) {
  const sx = (flip ? -1 : 1) * scale;
  const mouthPath =
    mouth === 'talk'
      ? `<ellipse cx="8" cy="-167" rx="6" ry="7.5" fill="#7F1D1D" stroke="#11332B" stroke-width="2.5"/>`
      : mouth === 'sad'
      ? `<path d="M 0,-163 Q 8,-171 16,-163" fill="none" stroke="#11332B" stroke-width="3" stroke-linecap="round"/>`
      : `<path d="M 0,-169 Q 8,-161 16,-169" fill="none" stroke="#11332B" stroke-width="3" stroke-linecap="round"/>`;

  return `
    <g transform="translate(0,${bob.toFixed(1)}) scale(${sx.toFixed(3)},${scale.toFixed(3)})">
      <ellipse cx="0" cy="${(4 - bob).toFixed(1)}" rx="34" ry="8" fill="rgba(17,51,43,0.16)"/>
      <g transform="translate(-8,-138) rotate(${armL.toFixed(1)})">
        <rect x="-7" y="0" width="14" height="54" rx="7" fill="${coatDark}" stroke="#11332B" stroke-width="3.2"/>
        <circle cx="0" cy="56" r="7.5" fill="${skin}" stroke="#11332B" stroke-width="3"/>
      </g>
      <g transform="translate(-10,-72) rotate(${legL.toFixed(1)})">
        <rect x="-8" y="0" width="16" height="58" rx="7" fill="#1E293B" stroke="#11332B" stroke-width="3.2"/>
        <path d="M -9,56 L 16,56 Q 22,56 22,65 L -9,65 Z" fill="#FFFFFF" stroke="#11332B" stroke-width="3"/>
      </g>
      <g transform="translate(8,-72) rotate(${legR.toFixed(1)})">
        <rect x="-8" y="0" width="16" height="58" rx="7" fill="#334155" stroke="#11332B" stroke-width="3.2"/>
        <path d="M -9,56 L 16,56 Q 22,56 22,65 L -9,65 Z" fill="#FFFFFF" stroke="#11332B" stroke-width="3"/>
      </g>
      <path d="M -23,-146 C -23,-154 23,-154 23,-146 L 26,-76 C 26,-69 -26,-69 -26,-76 Z"
            fill="${coat}" stroke="#11332B" stroke-width="3.5"/>
      ${longHair ? `<path d="M -30,-182 C -38,-145 -32,-125 -18,-120 L -6,-160 Z" fill="${hair}" stroke="#11332B" stroke-width="3"/>` : ''}
      <circle cx="0" cy="-182" r="30" fill="${skin}" stroke="#11332B" stroke-width="3.5"/>
      <path d="M -30,-184 C -32,-216 4,-224 26,-204 C 31,-199 31,-190 27,-186 C 14,-198 -8,-198 -22,-180 Z"
            fill="${hair}" stroke="#11332B" stroke-width="3.2"/>
      ${glasses ? `<circle cx="3" cy="-182" r="8" fill="none" stroke="#11332B" stroke-width="2.2"/><circle cx="17" cy="-182" r="8" fill="none" stroke="#11332B" stroke-width="2.2"/>` : ''}
      <circle cx="3" cy="-182" r="3.2" fill="#11332B"/>
      <circle cx="17" cy="-182" r="3.2" fill="#11332B"/>
      ${mouthPath}
      <g transform="translate(8,-136) rotate(${armR.toFixed(1)})">
        <rect x="-7" y="0" width="14" height="54" rx="7" fill="${coat}" stroke="#11332B" stroke-width="3.2"/>
        <circle cx="0" cy="56" r="7.5" fill="${skin}" stroke="#11332B" stroke-width="3"/>
      </g>
    </g>
  `;
}

export function bubbleSvg({ x = 0, y = 0, w = 260, h = 62, text = '', bg = '#FFFFFF', border = '#11332B', tail = 'left', opacity = 1 } = {}) {
  if (opacity <= 0.02) return '';
  const tailPath =
    tail === 'left'
      ? `M 30,${h} L 16,${h + 18} L 54,${h}`
      : `M ${w - 54},${h} L ${w - 16},${h + 18} L ${w - 30},${h}`;
  return `
    <g transform="translate(${x},${y})" opacity="${opacity.toFixed(2)}">
      <rect width="${w}" height="${h}" rx="16" fill="${bg}" stroke="${border}" stroke-width="3.5"/>
      <path d="${tailPath}" fill="${bg}" stroke="${border}" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="6" y="${h - 6}" width="${w - 12}" height="8" fill="${bg}"/>
      <text x="${w / 2}" y="${h / 2 + 7}" text-anchor="middle" font-family="Pop, sans-serif" font-size="20" font-weight="bold" fill="#11332B">${text}</text>
    </g>
  `;
}
