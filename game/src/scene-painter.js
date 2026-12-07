// scene-painter.js — paints the village square of Emberwick at dusk:
// sky, moon, rooftops, cobblestones, the Grand Lantern, the firefly bush,
// Tilda's clock stall, the locked chest and the flower pots. Every brush
// stroke is canvas code; no image files are used.

import { GROUND_Y } from './game-state.js';

const SKY_TOP = '#1d2340';
const SKY_MID = '#4a3560';
const SKY_HORIZON = '#e8824a';

export function paintScene(ctx, state) {
  paintSky(ctx, state);
  paintRooftops(ctx);
  paintGround(ctx);
  paintFlowerPots(ctx, state);
  paintFireflyBush(ctx, state);
  paintGrandLantern(ctx, state);
  paintChest(ctx, state);
  paintClockStall(ctx, state);
}

function paintSky(ctx, state) {
  const sky = ctx.createLinearGradient(0, 0, 0, 430);
  sky.addColorStop(0, SKY_TOP);
  sky.addColorStop(0.55, SKY_MID);
  sky.addColorStop(1, SKY_HORIZON);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 430);
  paintStars(ctx, state);
  paintMoon(ctx);
}

function paintStars(ctx, state) {
  const t = state.elapsed;
  ctx.save();
  for (let i = 0; i < 70; i++) {
    // Fixed star field: positions from a tiny hash, twinkle from time.
    const x = ((i * 173 + 41) % 1280);
    const y = ((i * 97 + 13) % 260) + 8;
    const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.9 + i));
    ctx.globalAlpha = twinkle * (0.35 + ((i * 37) % 50) / 100);
    ctx.fillStyle = '#ffeecf';
    const r = 1 + ((i * 11) % 3) * 0.5;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function paintMoon(ctx) {
  ctx.save();
  ctx.fillStyle = '#fdf3d0';
  ctx.beginPath();
  ctx.arc(1090, 105, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8d9a8';
  ctx.beginPath();
  ctx.arc(1076, 96, 9, 0, Math.PI * 2);
  ctx.arc(1102, 118, 6, 0, Math.PI * 2);
  ctx.arc(1094, 84, 5, 0, Math.PI * 2);
  ctx.fill();
  // Crescent bite taken out of the moon's dark side.
  ctx.fillStyle = SKY_TOP;
  ctx.globalAlpha = 0.85;
  ctx.beginPath();
  ctx.arc(1112, 88, 40, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function paintRooftops(ctx) {
  ctx.save();
  ctx.fillStyle = '#241a33';
  const roofs = [
    [0, 330, 180, 90], [150, 300, 220, 120], [340, 335, 170, 85],
    [880, 320, 200, 100], [1050, 340, 230, 80],
  ];
  for (const [x, y, w, h] of roofs) {
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, y + 30);
    ctx.lineTo(x + w / 2, y);
    ctx.lineTo(x + w, y + 30);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
    ctx.fill();
    // One warm window per roof: the village is awake.
    ctx.fillStyle = '#ffca6a';
    ctx.fillRect(x + w / 2 - 9, y + 48, 18, 22);
    ctx.fillStyle = '#241a33';
  }
  // Chimney smoke curling up.
  ctx.strokeStyle = 'rgba(220, 210, 235, 0.35)';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(250, 300);
  ctx.quadraticCurveTo(262, 268, 248, 240);
  ctx.quadraticCurveTo(236, 214, 250, 190);
  ctx.stroke();
  ctx.restore();
}

function paintGround(ctx) {
  const ground = ctx.createLinearGradient(0, 400, 0, 720);
  ground.addColorStop(0, '#6b4a3a');
  ground.addColorStop(0.5, '#54402f');
  ground.addColorStop(1, '#3d2c21');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 400, 1280, 320);
  // Cobblestones: staggered rows of soft rounded stones.
  ctx.save();
  for (let row = 0; row < 7; row++) {
    const y = 430 + row * 40;
    const offset = row % 2 === 0 ? 0 : 42;
    for (let col = -1; col < 16; col++) {
      const x = offset + col * 84;
      const shade = 88 + ((row * 7 + col * 13) % 24);
      ctx.fillStyle = `rgb(${shade + 22}, ${shade - 6}, ${shade - 26})`;
      roundRect(ctx, x, y, 76, 32, 12);
      ctx.fill();
    }
  }
  ctx.restore();
  // Warm pool of light under the lantern.
  const pool = ctx.createRadialGradient(640, 560, 10, 640, 560, 260);
  pool.addColorStop(0, 'rgba(255, 196, 110, 0.20)');
  pool.addColorStop(1, 'rgba(255, 196, 110, 0)');
  ctx.fillStyle = pool;
  ctx.fillRect(380, 300, 520, 320);
}

function paintGrandLantern(ctx, state) {
  const x = 640;
  ctx.save();
  // Iron post, ending at the cobbles where Wren walks.
  ctx.fillStyle = '#2c2430';
  ctx.fillRect(x - 9, 300, 18, 200);
  ctx.fillStyle = '#3a3040';
  ctx.fillRect(x - 26, 492, 52, 16);
  ctx.fillRect(x - 16, 300, 32, 10);
  // Curled arm holding the lantern head.
  ctx.strokeStyle = '#2c2430';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(x, 310);
  ctx.quadraticCurveTo(x + 52, 300, x + 58, 262);
  ctx.stroke();
  // Lantern head: glass panes in a brass frame.
  const lit = state.lanternLit;
  if (lit) {
    const halo = ctx.createRadialGradient(x + 58, 232, 8, x + 58, 232, 190);
    halo.addColorStop(0, 'rgba(255, 214, 120, 0.75)');
    halo.addColorStop(0.5, 'rgba(255, 180, 80, 0.28)');
    halo.addColorStop(1, 'rgba(255, 180, 80, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(x - 140, 30, 400, 400);
  }
  ctx.fillStyle = '#8a6a2f';
  ctx.beginPath();
  ctx.moveTo(x + 30, 196);
  ctx.lineTo(x + 86, 196);
  ctx.lineTo(x + 78, 172);
  ctx.lineTo(x + 38, 172);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = lit ? '#ffe9a3' : '#5b5f6e';
  roundRect(ctx, x + 32, 196, 52, 66, 6);
  ctx.fill();
  if (lit) {
    // Fireflies swirling inside the lit glass.
    const t = state.elapsed;
    for (let i = 0; i < 6; i++) {
      const fx = x + 58 + Math.sin(t * 1.4 + i * 1.1) * 16;
      const fy = 229 + Math.cos(t * 1.1 + i * 2.3) * 20;
      ctx.fillStyle = '#fff6c8';
      ctx.beginPath();
      ctx.arc(fx, fy, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    // A flame where the wick burns.
    ctx.fillStyle = '#ffb347';
    ctx.beginPath();
    ctx.ellipse(x + 58, 252, 7, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (state.wickInstalled) {
    // The new wick waits, unlit, inside the dark glass.
    ctx.fillStyle = '#d8c9a3';
    ctx.fillRect(x + 54, 246, 8, 14);
  }
  ctx.fillStyle = '#8a6a2f';
  ctx.fillRect(x + 28, 262, 60, 8);
  ctx.restore();
}

function paintFireflyBush(ctx, state) {
  const x = 185;
  const y = 420;
  ctx.save();
  // Bush: layered dark-green blobs.
  const blobs = [
    [0, 0, 95], [-62, 26, 62], [62, 28, 60], [-28, -38, 58], [30, -34, 52],
  ];
  for (const [dx, dy, r] of blobs) {
    ctx.fillStyle = '#1e4d2a';
    ctx.beginPath();
    ctx.arc(x + dx, y + dy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  for (const [dx, dy, r] of blobs) {
    ctx.fillStyle = 'rgba(46, 110, 58, 0.55)';
    ctx.beginPath();
    ctx.arc(x + dx - 8, y + dy - 10, r * 0.62, 0, Math.PI * 2);
    ctx.fill();
  }
  // Fireflies: blinking gold dots drifting around the leaves.
  const t = state.elapsed;
  const count = state.jarFilled ? 4 : 14;
  for (let i = 0; i < count; i++) {
    const fx = x + Math.sin(t * 0.7 + i * 2.4) * 95;
    const fy = y - 20 + Math.cos(t * 0.9 + i * 1.7) * 48;
    const blink = 0.35 + 0.65 * Math.abs(Math.sin(t * 2.2 + i * 1.3));
    const halo = ctx.createRadialGradient(fx, fy, 0, fx, fy, 12);
    halo.addColorStop(0, `rgba(255, 240, 140, ${0.85 * blink})`);
    halo.addColorStop(1, 'rgba(255, 240, 140, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(fx - 12, fy - 12, 24, 24);
    ctx.fillStyle = `rgba(255, 246, 180, ${blink})`;
    ctx.beginPath();
    ctx.arc(fx, fy, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  if (state.honeyOnBush) {
    // A honey smear glistens on the leaves, drawing the fireflies low.
    ctx.fillStyle = '#d99a2b';
    ctx.beginPath();
    ctx.ellipse(x + 30, y + 42, 26, 9, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 220, 130, 0.8)';
    ctx.beginPath();
    ctx.ellipse(x + 24, y + 39, 12, 4, 0.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function paintChest(ctx, state) {
  const x = 812;
  const y = 440;
  ctx.save();
  // Wooden chest with iron bands; open once the key turns.
  ctx.fillStyle = '#6e4526';
  roundRect(ctx, x, y, 96, 62, 8);
  ctx.fill();
  ctx.fillStyle = state.chestOpen ? '#59371e' : '#7d5230';
  ctx.beginPath();
  ctx.arc(x + 48, y, 48, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#3c3a44';
  ctx.fillRect(x + 12, y - 2, 8, 66);
  ctx.fillRect(x + 76, y - 2, 8, 66);
  if (state.chestOpen) {
    // Blue-wrapped wick glowing faintly inside the open chest.
    ctx.fillStyle = '#2f4d6e';
    roundRect(ctx, x + 26, y + 18, 44, 26, 6);
    ctx.fill();
    ctx.fillStyle = '#7fb2e0';
    ctx.fillRect(x + 30, y + 24, 36, 4);
    ctx.fillRect(x + 30, y + 33, 36, 4);
  } else {
    // Brass padlock.
    ctx.fillStyle = '#c9a227';
    roundRect(ctx, x + 38, y + 22, 20, 18, 4);
    ctx.fill();
    ctx.strokeStyle = '#c9a227';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x + 48, y + 20, 8, Math.PI, 0);
    ctx.stroke();
  }
  ctx.restore();
}

function paintClockStall(ctx, state) {
  const x = 1000;
  const y = 420;
  ctx.save();
  // Striped awning over Tilda's clock stall.
  for (let i = 0; i < 7; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#a33d4e' : '#f2e3c8';
    ctx.fillRect(x - 90 + i * 26, y - 30, 26, 26);
  }
  ctx.fillStyle = '#6e4526';
  ctx.fillRect(x - 94, y - 4, 188, 10);
  ctx.fillRect(x - 88, y + 6, 8, 84);
  ctx.fillRect(x + 80, y + 6, 8, 84);
  // Clocks and gears for sale on the counter.
  drawClockFace(ctx, x - 58, y + 30, 20, state);
  drawClockFace(ctx, x + 6, y + 36, 14, state);
  drawGear(ctx, x + 52, y + 30, 16);
  drawGear(ctx, x + 72, y + 52, 10);
  ctx.restore();
}

function drawClockFace(ctx, x, y, r, state) {
  ctx.fillStyle = '#f2e3c8';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a6a2f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  const t = state.elapsed;
  const hourAngle = ((t * 0.02) % 12) / 12 * Math.PI * 2 - Math.PI / 2;
  const minAngle = ((t * 0.2) % 60) / 60 * Math.PI * 2 - Math.PI / 2;
  ctx.strokeStyle = '#2c2430';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + Math.cos(hourAngle) * r * 0.55, y + Math.sin(hourAngle) * r * 0.55);
  ctx.moveTo(x, y);
  ctx.lineTo(x + Math.cos(minAngle) * r * 0.85, y + Math.sin(minAngle) * r * 0.85);
  ctx.stroke();
}

function drawGear(ctx, x, y, r) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#c9a227';
  for (let i = 0; i < 8; i++) {
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-2.5, -r - 5, 5, 7);
  }
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#6e4526';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function paintFlowerPots(ctx, state) {
  const pots = [
    [392, 472, '#b45a3c'], [452, 482, '#3f6ea3'],
  ];
  for (const [x, y, color] of pots) {
    ctx.save();
    // Geraniums in bloom.
    ctx.strokeStyle = '#2e6e3a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x, y - 6);
    ctx.quadraticCurveTo(x - 6, y - 30, x - 14, y - 42);
    ctx.moveTo(x, y - 6);
    ctx.quadraticCurveTo(x + 8, y - 32, x + 16, y - 44);
    ctx.stroke();
    ctx.fillStyle = '#d94f6a';
    for (const [dx, dy] of [[-14, -44], [16, -46], [2, -52]]) {
      ctx.beginPath();
      ctx.arc(x + dx, y + dy, 7, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#f2c14e';
    ctx.beginPath();
    ctx.arc(x - 14, y - 44, 2.5, 0, Math.PI * 2);
    ctx.arc(x + 16, y - 46, 2.5, 0, Math.PI * 2);
    ctx.fill();
    // Terracotta pot.
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x - 22, y - 8);
    ctx.lineTo(x + 22, y - 8);
    ctx.lineTo(x + 16, y + 22);
    ctx.lineTo(x - 16, y + 22);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.fillRect(x - 22, y - 8, 44, 5);
    // A glint of brass where the key hides, until Wren finds it.
    if (!state.foundKey) {
      const t = state.elapsed;
      const glint = 0.5 + 0.5 * Math.sin(t * 2.5);
      ctx.fillStyle = `rgba(255, 226, 120, ${0.55 * glint})`;
      ctx.beginPath();
      ctx.arc(x + 26, y - 2, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

/** Rounded-rectangle path helper, shared by the painters above. */
export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
