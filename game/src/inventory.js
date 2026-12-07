// inventory.js — the inventory strip at the bottom of the screen:
// what Wren carries, which item is selected, and how each item is drawn.
// The strip always shows at least the two objects Wren starts with.

export const STRIP = { x: 0, y: 636, w: 1280, h: 84 };
export const SLOT_SIZE = 56;
export const SLOT_GAP = 12;

/** The on-screen rectangle of inventory slot `index`. */
export function slotRect(index) {
  const totalWidth = 5 * SLOT_SIZE + 4 * SLOT_GAP;
  const startX = (STRIP.w - totalWidth) / 2;
  return {
    x: startX + index * (SLOT_SIZE + SLOT_GAP),
    y: STRIP.y + 14,
    w: SLOT_SIZE,
    h: SLOT_SIZE,
  };
}

/** The inventory item whose slot holds (x, y), or null. */
export function itemAt(state, x, y) {
  for (let i = 0; i < state.inventory.length; i++) {
    const r = slotRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return state.inventory[i];
  }
  return null;
}

export function drawInventoryStrip(ctx, state) {
  ctx.save();
  // Dark wooden strip with a brass edge.
  ctx.fillStyle = 'rgba(24, 18, 30, 0.88)';
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, STRIP.h);
  ctx.fillStyle = '#8a6a2f';
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, 3);
  ctx.fillStyle = '#e8d9a8';
  ctx.font = 'bold 12px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('WREN’S POCKETS', 24, STRIP.y + 18);
  ctx.font = '12px Georgia, serif';
  ctx.fillStyle = '#b8a88a';
  ctx.textAlign = 'right';
  ctx.fillText(
    state.selectedItemId ? 'Click a place in the square to use it · Esc to put it away' : 'Click an object, then click where to use it',
    STRIP.w - 24,
    STRIP.y + 18,
  );
  for (let i = 0; i < state.inventory.length; i++) {
    drawItemSlot(ctx, state, state.inventory[i], i);
  }
  ctx.restore();
}

function drawItemSlot(ctx, state, item, index) {
  const r = slotRect(index);
  const selected = state.selectedItemId === item.id;
  const hovered = state.hoveredItemId === item.id;
  ctx.fillStyle = selected ? '#4a3560' : hovered ? '#3a3040' : '#2c2430';
  ctx.beginPath();
  ctx.moveTo(r.x + 6, r.y);
  ctx.arcTo(r.x + r.w, r.y, r.x + r.w, r.y + r.h, 6);
  ctx.arcTo(r.x + r.w, r.y + r.h, r.x, r.y + r.h, 6);
  ctx.arcTo(r.x, r.y + r.h, r.x, r.y, 6);
  ctx.arcTo(r.x, r.y, r.x + r.w, r.y, 6);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = selected ? '#ffd76a' : '#8a6a2f';
  ctx.lineWidth = selected ? 3 : 1.5;
  ctx.stroke();
  drawItemIcon(ctx, item.id, r.x + r.w / 2, r.y + r.h / 2 - 4, state);
  // Item name under the icon, shrunk to fit the slot instead of spilling
  // into the next one ("Jar of Fireflies" is wider than 56 px at 11 px).
  let nameSize = 11;
  ctx.font = `${nameSize}px Georgia, serif`;
  while (ctx.measureText(item.name).width > SLOT_SIZE - 4 && nameSize > 8) {
    nameSize -= 1;
    ctx.font = `${nameSize}px Georgia, serif`;
  }
  ctx.fillStyle = selected ? '#ffd76a' : '#e8d9a8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(item.name, r.x + r.w / 2, r.y + r.h - 8);
  // Keyboard number for this slot, so 1–5 always picks it.
  ctx.fillStyle = '#b8a88a';
  ctx.font = 'bold 10px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(String(index + 1), r.x + 5, r.y + 10);
}

function drawItemIcon(ctx, id, cx, cy, state) {
  ctx.save();
  ctx.translate(cx, cy);
  if (id === 'honey') {
    // A squat honey pot with a wooden dipper.
    ctx.fillStyle = '#d99a2b';
    ctx.beginPath();
    ctx.ellipse(0, 4, 13, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8a6a2f';
    ctx.fillRect(-8, -8, 16, 5);
    ctx.strokeStyle = '#8a6a2f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(6, -6);
    ctx.lineTo(14, -14);
    ctx.stroke();
    ctx.fillStyle = '#ffdf8a';
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'jar') {
    // An empty glass jar.
    ctx.strokeStyle = '#cfe8ef';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-9, -12);
    ctx.lineTo(-9, 8);
    ctx.quadraticCurveTo(-9, 12, -5, 12);
    ctx.lineTo(5, 12);
    ctx.quadraticCurveTo(9, 12, 9, 8);
    ctx.lineTo(9, -12);
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = '#8a6a2f';
    ctx.fillRect(-10, -14, 20, 4);
  } else if (id === 'jar-fireflies') {
    // The same jar, now glowing with caught fireflies.
    const t = state.elapsed;
    ctx.fillStyle = 'rgba(255, 240, 140, 0.35)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 11, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#cfe8ef';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-9, -12);
    ctx.lineTo(-9, 8);
    ctx.quadraticCurveTo(-9, 12, -5, 12);
    ctx.lineTo(5, 12);
    ctx.quadraticCurveTo(9, 12, 9, 8);
    ctx.lineTo(9, -12);
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = '#fff6c8';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(Math.sin(t * 2 + i * 2.1) * 5, Math.cos(t * 1.6 + i) * 6, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#8a6a2f';
    ctx.fillRect(-10, -14, 20, 4);
  } else if (id === 'key') {
    // A brass key.
    ctx.strokeStyle = '#c9a227';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(-6, -4, 6, 0, Math.PI * 2);
    ctx.moveTo(0, -4);
    ctx.lineTo(14, -4);
    ctx.moveTo(10, -4);
    ctx.lineTo(10, 3);
    ctx.moveTo(14, -4);
    ctx.lineTo(14, 2);
    ctx.stroke();
  } else if (id === 'wick') {
    // A spare lantern wick wrapped in blue cloth.
    ctx.fillStyle = '#2f4d6e';
    ctx.beginPath();
    ctx.ellipse(0, 0, 13, 9, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#7fb2e0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-8, -4);
    ctx.lineTo(8, 2);
    ctx.moveTo(-8, 3);
    ctx.lineTo(8, 8);
    ctx.stroke();
  }
  ctx.restore();
}
