// render.js — draws one frame in order: the painted scene, the people,
// the objective line, the narration, the dialogue panel, the inventory
// strip, the hover label, and the title or win overlays on top.

import { GROUND_Y, objectiveText } from './game-state.js';
import { paintScene } from './scene-painter.js';
import { drawWren, drawTilda, drawNameTag } from './character-sprite.js';
import { drawInventoryStrip } from './inventory.js';
import { drawDialogueBox } from './dialogue-box.js';
import { drawHoverLabel } from './cursor-hints.js';
import { wrapText } from './dialogue-box.js';

export function renderFrame(ctx, state) {
  ctx.clearRect(0, 0, 1280, 720);
  paintScene(ctx, state);
  drawTilda(ctx, state);
  drawWren(ctx, state);
  drawNameTag(ctx, state.wrenX, GROUND_Y - 104, 'Wren');
  drawNameTag(ctx, 975, GROUND_Y - 140, 'Tilda');
  drawObjective(ctx, state);
  drawNarration(ctx, state);
  drawDialogueBox(ctx, state);
  drawInventoryStrip(ctx, state);
  drawHoverLabel(ctx, state);
  if (state.title) drawTitleScreen(ctx, state);
  if (state.won) drawWinBanner(ctx, state);
  if (state.won) drawCelebration(ctx, state);
}

function drawObjective(ctx, state) {
  ctx.save();
  ctx.font = 'bold 15px Georgia, serif';
  const text = objectiveText(state);
  const w = ctx.measureText(text).width + 32;
  ctx.fillStyle = 'rgba(20, 16, 32, 0.72)';
  ctx.beginPath();
  ctx.moveTo(16 + 8, 14);
  ctx.arcTo(16 + w, 14, 16 + w, 46, 8);
  ctx.arcTo(16 + w, 46, 16, 46, 8);
  ctx.arcTo(16, 46, 16, 14, 8);
  ctx.arcTo(16, 14, 16 + w, 14, 8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffe9b0';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('✦ ' + text, 28, 31);
  ctx.restore();
}

function drawNarration(ctx, state) {
  if (!state.narration || state.elapsed > state.narrationUntil) return;
  ctx.save();
  ctx.font = 'italic 16px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const lines = wrapText(ctx, state.narration, 760);
  const boxH = lines.length * 24 + 16;
  const y = 596 - boxH;
  ctx.fillStyle = 'rgba(20, 16, 32, 0.78)';
  ctx.beginPath();
  ctx.moveTo(640 - 400 + 10, y);
  ctx.arcTo(640 + 400, y, 640 + 400, y + boxH, 10);
  ctx.arcTo(640 + 400, y + boxH, 640 - 400, y + boxH, 10);
  ctx.arcTo(640 - 400, y + boxH, 640 - 400, y, 10);
  ctx.arcTo(640 - 400, y, 640 + 400, y, 10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f2e3c8';
  lines.forEach((line, i) => ctx.fillText(line, 640, y + 20 + i * 24));
  ctx.restore();
}

function drawTitleScreen(ctx, state) {
  ctx.save();
  ctx.fillStyle = 'rgba(16, 12, 28, 0.62)';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd76a';
  ctx.font = 'bold 58px Georgia, serif';
  ctx.fillText('The Lantern Keeper', 640, 250);
  ctx.fillStyle = '#f2e3c8';
  ctx.font = 'italic 24px Georgia, serif';
  ctx.fillText('of Emberwick', 640, 292);
  ctx.font = '17px Georgia, serif';
  ctx.fillStyle = '#d8c9a3';
  ctx.fillText('The Firefly Festival starts at nightfall — and the Grand Lantern has gone dark.', 640, 348);
  ctx.fillText('Click to walk. Talk to Tilda. Find the key, fetch the wick, catch the light.', 640, 378);
  const pulse = 0.6 + 0.4 * Math.sin(state.elapsed * 3);
  ctx.fillStyle = `rgba(255, 214, 106, ${pulse})`;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('— Click anywhere to begin —', 640, 448);
  ctx.restore();
}

function drawWinBanner(ctx, state) {
  ctx.save();
  const t = Math.min(1, state.celebration / 1.2);
  ctx.globalAlpha = t;
  // High on the screen, so the lit lantern stays visible below it.
  ctx.fillStyle = 'rgba(20, 16, 32, 0.82)';
  ctx.beginPath();
  ctx.moveTo(340 + 12, 56);
  ctx.arcTo(940, 56, 940, 186, 14);
  ctx.arcTo(940, 186, 340, 186, 14);
  ctx.arcTo(340, 186, 340, 56, 14);
  ctx.arcTo(340, 56, 940, 56, 14);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#ffd76a';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd76a';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('The festival is saved!', 640, 102);
  ctx.fillStyle = '#f2e3c8';
  ctx.font = '17px Georgia, serif';
  ctx.fillText('The Grand Lantern burns bright over Emberwick,', 640, 136);
  ctx.fillText('and every window glows with its light.', 640, 160);
  ctx.restore();
}

function drawCelebration(ctx, state) {
  // Fireflies rising from the lantern in slow golden spirals.
  const t = state.celebration;
  ctx.save();
  for (let i = 0; i < 26; i++) {
    const angle = t * 0.9 + i * (Math.PI * 2 / 26);
    const radius = 40 + (t * 26 + i * 7) % 260;
    const x = 698 + Math.cos(angle) * radius * 0.55;
    const y = 232 - (t * 30 + i * 9) % 190 + Math.sin(angle * 2) * 12;
    const alpha = Math.max(0, 1 - radius / 300);
    ctx.fillStyle = `rgba(255, 240, 140, ${alpha})`;
    ctx.beginPath();
    ctx.arc(x, y, 2.8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
