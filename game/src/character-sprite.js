// character-sprite.js — draws the two people of Emberwick with canvas
// shapes alone: Wren, the young lantern-mender (red scarf, teal coat), and
// Tilda, the old clockmaker (wide hat, purple shawl). Both read by
// silhouette: Wren is small and quick, Tilda is round and slow.

import { GROUND_Y } from './game-state.js';

/** Draw Wren standing or walking at (x, groundY). */
export function drawWren(ctx, state) {
  const x = state.wrenX;
  const bob = state.walking ? Math.abs(Math.sin(state.walkPhase)) * 4 : 0;
  const y = GROUND_Y - bob;
  const facing = state.wrenFacing;
  ctx.save();
  ctx.translate(x, y);
  // Soft shadow on the cobbles.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 22, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  // Legs: two boots that alternate while she walks.
  const step = state.walking ? Math.sin(state.walkPhase) * 7 : 0;
  ctx.fillStyle = '#4a3226';
  roundRectPath(ctx, -9 + step, -26, 8, 26, 3);
  ctx.fill();
  roundRectPath(ctx, 1 - step, -26, 8, 26, 3);
  ctx.fill();
  // Teal coat, flaring at the hem.
  ctx.fillStyle = '#2e7d74';
  ctx.beginPath();
  ctx.moveTo(-13, -58);
  ctx.lineTo(13, -58);
  ctx.lineTo(17, -24);
  ctx.lineTo(-17, -24);
  ctx.closePath();
  ctx.fill();
  // Belt with a brass buckle, and her mender's satchel on the hip.
  ctx.fillStyle = '#6e4526';
  ctx.fillRect(-14, -34, 28, 5);
  ctx.fillStyle = '#c9a227';
  ctx.fillRect(-3, -35, 6, 7);
  ctx.fillStyle = '#8a5a2e';
  ctx.beginPath();
  ctx.ellipse(-facing * 15, -28, 7, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#5a3a1e';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-facing * 15, -36);
  ctx.lineTo(-facing * 15, -20);
  ctx.stroke();
  // Arms swing gently as she walks.
  const swing = state.walking ? Math.sin(state.walkPhase) * 5 : 0;
  ctx.strokeStyle = '#2e7d74';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-12, -54);
  ctx.lineTo(-18, -34 + swing);
  ctx.moveTo(12, -54);
  ctx.lineTo(18, -34 - swing);
  ctx.stroke();
  // Head: warm skin, dark hair in a bun, red scarf streaming behind.
  ctx.fillStyle = '#e8b88a';
  ctx.beginPath();
  ctx.arc(0, -70, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2a22';
  ctx.beginPath();
  ctx.arc(0, -73, 12, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-facing * 8, -82, 5, 0, Math.PI * 2);
  ctx.fill();
  // Eyes look where she walks.
  ctx.fillStyle = '#2c2430';
  ctx.beginPath();
  ctx.arc(facing * 4, -70, 1.8, 0, Math.PI * 2);
  ctx.fill();
  // Red scarf: knot at the neck, tail fluttering opposite her facing.
  ctx.fillStyle = '#c23b3b';
  ctx.beginPath();
  ctx.arc(0, -60, 6, 0, Math.PI * 2);
  ctx.fill();
  const flutter = Math.sin(state.elapsed * 3 + state.walkPhase) * 3;
  ctx.beginPath();
  ctx.moveTo(-facing * 2, -60);
  ctx.quadraticCurveTo(-facing * 18, -58 + flutter, -facing * 26, -50 + flutter);
  ctx.lineTo(-facing * 24, -44 + flutter);
  ctx.quadraticCurveTo(-facing * 12, -50, -facing * 2, -54);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/** Draw Tilda standing by her stall, at her fixed spot. */
export function drawTilda(ctx, state) {
  const x = 975;
  const y = GROUND_Y;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 30, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // Long purple shawl over a grey dress.
  ctx.fillStyle = '#5d4a7a';
  ctx.beginPath();
  ctx.moveTo(-20, -78);
  ctx.lineTo(20, -78);
  ctx.lineTo(28, -6);
  ctx.lineTo(-28, -6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7a639e';
  ctx.beginPath();
  ctx.moveTo(-20, -78);
  ctx.lineTo(20, -78);
  ctx.lineTo(14, -52);
  ctx.lineTo(-14, -52);
  ctx.closePath();
  ctx.fill();
  // Arms folded, hands tucked in the shawl.
  ctx.strokeStyle = '#5d4a7a';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-16, -72);
  ctx.quadraticCurveTo(-22, -52, -6, -46);
  ctx.moveTo(16, -72);
  ctx.quadraticCurveTo(22, -52, 6, -46);
  ctx.stroke();
  // Round face, silver hair, kind eyes behind small spectacles.
  ctx.fillStyle = '#eec39a';
  ctx.beginPath();
  ctx.arc(0, -90, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d8d2e0';
  ctx.beginPath();
  ctx.arc(0, -94, 13, Math.PI * 0.95, Math.PI * 2.05);
  ctx.fill();
  ctx.strokeStyle = '#8a6a2f';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(-5, -90, 4, 0, Math.PI * 2);
  ctx.arc(5, -90, 4, 0, Math.PI * 2);
  ctx.moveTo(-1, -90);
  ctx.lineTo(1, -90);
  ctx.stroke();
  ctx.fillStyle = '#2c2430';
  ctx.beginPath();
  ctx.arc(-5, -90, 1.4, 0, Math.PI * 2);
  ctx.arc(5, -90, 1.4, 0, Math.PI * 2);
  ctx.fill();
  // Wide-brimmed hat with a clock-hand feather.
  ctx.fillStyle = '#3f6ea3';
  ctx.beginPath();
  ctx.ellipse(0, -100, 24, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -104, 11, Math.PI, 0);
  ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(10, -112);
  ctx.lineTo(18, -122);
  ctx.stroke();
  // A pocket watch glints at her waist.
  const glint = 0.6 + 0.4 * Math.sin(state.elapsed * 2);
  ctx.fillStyle = `rgba(255, 226, 120, ${glint})`;
  ctx.beginPath();
  ctx.arc(-2, -40, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/** A name tag floating above a character, for the screenshots' legibility. */
export function drawNameTag(ctx, x, y, name) {
  ctx.save();
  ctx.font = 'bold 13px Georgia, serif';
  const w = ctx.measureText(name).width + 16;
  ctx.fillStyle = 'rgba(20, 16, 32, 0.72)';
  roundRectPath(ctx, x - w / 2, y, w, 22, 10);
  ctx.fill();
  ctx.fillStyle = '#ffe9b0';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(name, x, y + 12);
  ctx.restore();
}

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
