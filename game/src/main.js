// main.js — boots "The Lantern Keeper of Emberwick": wires the canvas,
// the game loop, mouse and keyboard input, and the screenshot staging.
// Click to walk, click an inventory item then a place to use it, click
// or press Space to talk through a conversation.

import { createInitialState, resetState } from './game-state.js';
import { renderFrame } from './render.js';
import { hotspotAt, hotspotById } from './hotspots.js';
import { itemAt } from './inventory.js';
import { advanceDialogue, dialogueOpen } from './dialogue-box.js';
import { startWalkingTo, stepWalking, stopWalking } from './walk-controller.js';
import { updateHover, cursorFor } from './cursor-hints.js';
import { useHotspotBare, useItemOnHotspot, narrate } from './puzzle-logic.js';
import { playClick, playFail, playPickup, playSuccess, playTalk, playWin, unlockSound } from './sound-effects.js';
import { stageShot, shotFromUrl } from './shot-staging.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = createInitialState();
state.title = true;

// Expose the live state for play-testing and screenshots.
window.__lantern = { state };

/** Convert a pointer event to scene coordinates (the canvas is 1280x720). */
function scenePoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (1280 / rect.width),
    y: (event.clientY - rect.top) * (720 / rect.height),
  };
}

function handleSceneClick(x, y) {
  if (state.title) {
    state.title = false;
    playClick();
    return;
  }
  if (state.won) {
    resetState(state);
    state.title = true;
    return;
  }
  if (dialogueOpen(state)) {
    advanceDialogue(state);
    playTalk();
    return;
  }
  // An inventory slot: select the item, or put it away if tapped again.
  const item = itemAt(state, x, y);
  if (item) {
    state.selectedItemId = state.selectedItemId === item.id ? null : item.id;
    playClick();
    return;
  }
  // A hotspot: walk there, then look, talk, or use the selected item.
  const hotspot = hotspotAt(x, y);
  if (hotspot) {
    const selected = state.selectedItemId;
    startWalkingTo(state, hotspot.standX, { kind: 'hotspot', hotspotId: hotspot.id, itemId: selected });
    playClick();
    return;
  }
  // Open ground: just walk there.
  startWalkingTo(state, x, null);
  playClick();
}

/** Run the action Wren queued for arrival at a hotspot. */
function runArrivalAction(action) {
  if (!action || action.kind !== 'hotspot') return;
  const hotspot = hotspotById(action.hotspotId);
  if (!hotspot) return;
  let result;
  if (action.itemId) result = useItemOnHotspot(state, action.itemId, action.hotspotId);
  else result = useHotspotBare(state, action.hotspotId);
  if (result === 'pickup' || result === 'success') playSuccess();
  else if (result === 'fail') playFail();
  else if (result === 'dialogue') playClick();
  if (result === 'pickup') playPickup();
  if (state.won) playWin();
}

canvas.addEventListener('pointermove', (event) => {
  const point = scenePoint(event);
  updateHover(state, point.x, point.y);
  canvas.style.cursor = cursorFor(state);
});

canvas.addEventListener('pointerdown', (event) => {
  unlockSound();
  const point = scenePoint(event);
  handleSceneClick(point.x, point.y);
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    state.selectedItemId = null;
    stopWalking(state);
    return;
  }
  if (event.key === ' ' || event.key === 'Enter') {
    event.preventDefault();
    if (state.title) {
      state.title = false;
      return;
    }
    if (dialogueOpen(state)) {
      advanceDialogue(state);
      playTalk();
    }
    return;
  }
  if (event.key >= '1' && event.key <= '5') {
    const index = Number(event.key) - 1;
    const item = state.inventory[index];
    if (item) state.selectedItemId = state.selectedItemId === item.id ? null : item.id;
  }
  if ((event.key === 'r' || event.key === 'R') && state.won) {
    resetState(state);
    state.title = true;
  }
});

// Staged screenshots: ?shot=start|talk|puzzle|win, frozen clock, ready flag.
const shot = shotFromUrl();
if (shot) {
  stageShot(state, shot);
  // Two frames settle the frozen scene before the driver screenshots.
  requestAnimationFrame(() => {
    renderFrame(ctx, state);
    requestAnimationFrame(() => {
      renderFrame(ctx, state);
      window.__shotReady = true;
    });
  });
}

let lastNow = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastNow) / 1000);
  lastNow = now;
  if (state.frozenTime === null) state.elapsed += dt;
  if (state.won) state.celebration += dt;
  if (stepWalking(state, dt)) runArrivalAction(state.pendingAction);
  if (state.narration && state.elapsed > state.narrationUntil) state.narration = '';
  renderFrame(ctx, state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
