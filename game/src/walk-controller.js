// walk-controller.js — click-to-walk: Wren turns toward the spot the
// player clicked, walks there at a steady pace, and the action queued
// for arrival runs the moment she gets there.

const WALK_SPEED = 230; // scene pixels per second
const ARRIVE_WITHIN = 6;
const RAMP_UP_SECONDS = 0.25; // Wren eases into her stride from a standstill

/** Point Wren at `targetX` and queue `action` for when she arrives. */
export function startWalkingTo(state, targetX, action) {
  const clamped = Math.max(60, Math.min(1220, targetX));
  state.walkTargetX = clamped;
  state.pendingAction = action ?? null;
  state.walking = true;
  state.walkTime = 0;
  state.wrenFacing = clamped < state.wrenX ? -1 : 1;
}

/** Advance one frame of walking by `dt` seconds. Returns true on arrival. */
export function stepWalking(state, dt) {
  if (!state.walking || state.walkTargetX === null) return false;
  const distance = state.walkTargetX - state.wrenX;
  if (Math.abs(distance) <= ARRIVE_WITHIN) {
    state.wrenX = state.walkTargetX;
    state.walking = false;
    state.walkTargetX = null;
    state.walkPhase = 0;
    return true;
  }
  state.walkTime = (state.walkTime ?? 0) + dt;
  const ramp = Math.min(1, state.walkTime / RAMP_UP_SECONDS);
  const step = Math.sign(distance) * WALK_SPEED * ramp * dt;
  state.wrenX += Math.abs(step) >= Math.abs(distance) ? distance : step;
  state.wrenFacing = Math.sign(distance);
  state.walkPhase += dt * 11;
  return false;
}

/** Stop walking at once, dropping any queued action. */
export function stopWalking(state) {
  state.walking = false;
  state.walkTargetX = null;
  state.pendingAction = null;
  state.walkPhase = 0;
  state.walkTime = 0;
}
