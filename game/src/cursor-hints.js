// cursor-hints.js — the cursor that says what answers back: a pointer
// over anything usable, and a small label naming the action the click
// would take ("Talk to Tilda", "Use Honey Pot on Firefly Bush").

import { hotspotAt, hotspotVerb } from './hotspots.js';
import { itemAt } from './inventory.js';
import { canUseItemHere } from './puzzle-logic.js';

/** Refresh hover state from the mouse position, in scene coordinates. */
export function updateHover(state, x, y) {
  state.mouseX = x;
  state.mouseY = y;
  const hotspot = hotspotAt(x, y);
  state.hoveredHotspotId = hotspot ? hotspot.id : null;
  const item = itemAt(state, x, y);
  state.hoveredItemId = item ? item.id : null;
}

/** The CSS cursor for the current hover: pointer over anything usable. */
export function cursorFor(state) {
  if (state.dialogue) return 'pointer';
  if (state.hoveredHotspotId || state.hoveredItemId) return 'pointer';
  return 'default';
}

/** The label to float near the cursor, or null when nothing hovers. */
export function hoverLabel(state) {
  if (state.dialogue) return 'Click to continue';
  if (state.hoveredItemId) {
    const item = state.inventory.find((entry) => entry.id === state.hoveredItemId);
    if (!item) return null;
    return state.selectedItemId === item.id ? `${item.name} — selected` : `Take ${item.name}`;
  }
  if (state.hoveredHotspotId) {
    const hotspot = hotspotAt(state.mouseX, state.mouseY);
    if (!hotspot) return null;
    if (state.selectedItemId && !canUseItemHere(state.selectedItemId, hotspot.id)) {
      const item = state.inventory.find((entry) => entry.id === state.selectedItemId);
      return `${item ? item.name : 'That'} won’t work on ${hotspot.name}`;
    }
    return hotspotVerb(state, hotspot);
  }
  return null;
}

/** Draw the floating hover label beside the cursor. */
export function drawHoverLabel(ctx, state) {
  const label = hoverLabel(state);
  if (!label || state.mouseX < 0) return;
  ctx.save();
  ctx.font = 'bold 13px Georgia, serif';
  const w = ctx.measureText(label).width + 18;
  let x = state.mouseX + 18;
  let y = state.mouseY - 14;
  if (x + w > 1270) x = state.mouseX - w - 10;
  if (y < 8) y = state.mouseY + 22;
  ctx.fillStyle = 'rgba(20, 16, 32, 0.85)';
  ctx.beginPath();
  ctx.moveTo(x + 6, y);
  ctx.arcTo(x + w, y, x + w, y + 24, 6);
  ctx.arcTo(x + w, y + 24, x, y + 24, 6);
  ctx.arcTo(x, y + 24, x, y, 6);
  ctx.arcTo(x, y, x + w, y, 6);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = '#ffe9b0';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 9, y + 13);
  ctx.restore();
}
