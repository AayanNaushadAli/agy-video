import { clamp, lerp, range, easeInOut, springSlam } from './manga.js';

export const DURATION = 35.29;
export const FLASH_AT = [0.0, 5.53, 12.32, 18.64, 21.35, 25.87, 30.81];

function slam(el, t, start, fromX = 0, fromY = 60, rot = 0) {
  if (!el) return;
  const p = springSlam(range(t, start, start + 0.36));
  const vis = t >= start ? 1 : 0;
  el.style.opacity = String(vis);
  el.style.transform = `translate3d(${lerp(fromX, 0, p)}px, ${lerp(fromY, 0, p)}px, 0) scale(${lerp(0.86, 1, p)}) rotate(${rot}deg)`;
}

function zoomImg(el, t, z0 = 1.0, z1 = 1.12, dur = 6.0) {
  if (!el) return;
  const z = lerp(z0, z1, easeInOut(range(t, 0, dur)));
  el.style.transform = `scale(${z.toFixed(4)})`;
}

export const PAGES = [
  // PAGE 1: HOOK (0.00 -> 5.53)
  {
    start: 0.00,
    end: 5.53,
    html: `
      <div class="comic-header red" id="p1-head" style="top:90px;left:76px;font-size:52px;transform:rotate(-2deg);">LIGHTNING LIES TO YOU</div>
      <div class="panel" id="p1-panel" style="top:240px;left:80px;width:920px;height:1050px;transform:rotate(1deg);">
        <img id="p1-img" src="./assets/panel_1.jpg" alt="Hook"/>
      </div>
      <div class="action-badge yellow" id="p1-b1" style="top:1140px;left:90px;">NOT FROM THE SKY?!</div>
      <div class="action-badge cyan" id="p1-b2" style="top:1210px;right:85px;">SHOOTS UPWARD ↑</div>
    `,
    update(layer, t) {
      slam(layer.querySelector('#p1-head'), t, 0.0, -40, -30, -2);
      slam(layer.querySelector('#p1-panel'), t, 0.0, 0, 30, 1);
      zoomImg(layer.querySelector('#p1-img'), t, 1.02, 1.14, 5.5);
      slam(layer.querySelector('#p1-b1'), t, 2.5, -60, 0, -3);
      slam(layer.querySelector('#p1-b2'), t, 3.6, 60, 0, 2);
      return { speed: t > 2.5 ? 0.25 : 0.1 };
    },
  },

  // PAGE 2: STEPPED LEADER (5.53 -> 12.32)
  {
    start: 5.53,
    end: 12.32,
    html: `
      <div class="comic-header dark" id="p2-head" style="top:90px;left:76px;font-size:46px;">STEP 1 // INVISIBLE FEELER</div>
      <div class="panel" id="p2-panel" style="top:245px;left:84px;width:912px;height:1010px;transform:rotate(-1.2deg);">
        <img id="p2-img" src="./assets/panel_2.jpg" alt="Stepped Leader"/>
      </div>
      <div class="action-badge yellow" id="p2-b1" style="top:1120px;left:95px;">STEPPED LEADER</div>
      <div class="action-badge" id="p2-b2" style="top:1205px;right:90px;">200,000 MPH ↓</div>
    `,
    update(layer, t) {
      slam(layer.querySelector('#p2-head'), t, 0.0, -50, 0, -1.5);
      slam(layer.querySelector('#p2-panel'), t, 0.05, 0, -70, -1.2);
      zoomImg(layer.querySelector('#p2-img'), t, 1.0, 1.16, 6.8);
      slam(layer.querySelector('#p2-b1'), t, 2.2, -50, 20, -2.5);
      slam(layer.querySelector('#p2-b2'), t, 4.4, 50, 20, 2);
      return { speed: 0.15 };
    },
  },

  // PAGE 3: SPLIT-PANEL CLIMAX — DOWNWARD MEETS UPWARD STREAMER (12.32 -> 21.35)
  {
    start: 12.32,
    end: 21.35,
    html: `
      <div class="comic-header cyan" id="p3-head" style="top:84px;left:76px;font-size:44px;">THE GROUND FIGHTS BACK</div>
      <div class="panel" id="p3-top" style="top:220px;left:80px;width:920px;height:470px;transform:rotate(-1deg);">
        <img id="p3-top-img" src="./assets/panel_2.jpg" alt="Top Bolt" style="object-position:center 65%;"/>
      </div>
      <div class="panel" id="p3-bot" style="top:725px;left:80px;width:920px;height:595px;transform:rotate(1deg);">
        <img id="p3-bot-img" src="./assets/panel_3.jpg" alt="Upward Streamer" style="object-position:center 45%;"/>
      </div>
      <div class="action-badge yellow" id="p3-b1" style="top:640px;left:110px;">UPWARD STREAMER ↑</div>
      <div class="action-badge" id="p3-b2" style="top:1190px;right:90px;font-size:46px;">CIRCUIT SNAPS SHUT!</div>
    `,
    update(layer, t) {
      slam(layer.querySelector('#p3-head'), t, 0.0, -40, 0, -1.5);
      slam(layer.querySelector('#p3-top'), t, 0.05, -70, 0, -1);
      slam(layer.querySelector('#p3-bot'), t, 0.28, 70, 40, 1);
      zoomImg(layer.querySelector('#p3-top-img'), t, 1.05, 1.18, 9.0);
      zoomImg(layer.querySelector('#p3-bot-img'), t, 1.02, 1.15, 9.0);
      slam(layer.querySelector('#p3-b1'), t, 3.2, -50, 20, -2);
      slam(layer.querySelector('#p3-b2'), t, 6.2, 60, 0, 2.5);
      return { speed: t > 6.2 ? 0.65 : 0.2 };
    },
  },

  // PAGE 4: RETURN STROKE & 54,000 F SHOCKWAVE (21.35 -> 30.81)
  {
    start: 21.35,
    end: 30.81,
    html: `
      <div class="comic-header red" id="p4-head" style="top:86px;left:76px;font-size:46px;">RETURN STROKE // IMPACT</div>
      <div class="panel" id="p4-panel" style="top:235px;left:76px;width:928px;height:1050px;">
        <img id="p4-img" src="./assets/panel_4.jpg" alt="Shockwave"/>
      </div>
      <div class="action-badge cyan" id="p4-b1" style="top:1060px;left:95px;">1/3 SPEED OF LIGHT</div>
      <div class="action-badge yellow" id="p4-b2" style="top:1175px;right:90px;font-size:46px;">54,000°F • 5× SUN!</div>
    `,
    update(layer, t) {
      const shakeX = Math.sin(t * 55) * 6 * Math.exp(-t * 0.4);
      const shakeY = Math.cos(t * 48) * 6 * Math.exp(-t * 0.4);
      slam(layer.querySelector('#p4-head'), t, 0.0, -40, 0, -1.5);
      const panel = layer.querySelector('#p4-panel');
      if (panel) {
        const p = springSlam(range(t, 0, 0.32));
        panel.style.transform = `translate3d(${shakeX.toFixed(1)}px, ${shakeY.toFixed(1)}px, 0) scale(${lerp(0.84, 1, p)}) rotate(-0.8deg)`;
      }
      zoomImg(layer.querySelector('#p4-img'), t, 1.0, 1.18, 9.4);
      slam(layer.querySelector('#p4-b1'), t, 2.2, -50, 0, -2);
      slam(layer.querySelector('#p4-b2'), t, 4.8, 50, 20, 2);
      return { speed: 0.72 };
    },
  },

  // PAGE 5: PAYOFF SPLASH (30.81 -> END)
  {
    start: 30.81,
    end: DURATION + 1,
    html: `
      <div class="panel" id="p5-panel" style="top:140px;left:86px;width:908px;height:1180px;transform:rotate(0.8deg);">
        <img id="p5-img" src="./assets/panel_3.jpg" alt="Earth Strikes Back"/>
      </div>
      <div class="comic-header" id="p5-head" style="top:96px;left:130px;font-size:54px;transform:rotate(-2deg);">EARTH STRIKES BACK!</div>
    `,
    update(layer, t) {
      slam(layer.querySelector('#p5-panel'), t, 0.0, 0, 50, 0.8);
      slam(layer.querySelector('#p5-head'), t, 0.15, -40, -20, -2);
      zoomImg(layer.querySelector('#p5-img'), t, 1.02, 1.12, 4.5);
      return { speed: 0.42 };
    },
  },
];
