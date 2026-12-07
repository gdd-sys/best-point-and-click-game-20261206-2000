// sound-effects.js — tiny synthesised sounds through WebAudio, no audio
// files: a click, a pickup chime, a soft error buzz and a win arpeggio.
// The context is created on the first user gesture, so it never blocks
// a silent first load or a screenshot run.

let audioContext = null;

function context() {
  if (audioContext) return audioContext;
  try {
    const Ctor = window.AudioContext ?? window.webkitAudioContext;
    if (!Ctor) return null;
    audioContext = new Ctor();
  } catch {
    return null;
  }
  return audioContext;
}

function tone(freq, atSeconds, forSeconds, type, gainValue) {
  const ctx = context();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, ctx.currentTime + atSeconds);
    gain.gain.linearRampToValueAtTime(gainValue, ctx.currentTime + atSeconds + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + atSeconds + forSeconds);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + atSeconds);
    osc.stop(ctx.currentTime + atSeconds + forSeconds + 0.05);
  } catch {
    // Sound is garnish: a failed note never stops the game.
  }
}

/** Unlock audio on the first pointer interaction. */
export function unlockSound() {
  const ctx = context();
  if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
}

export function playClick() {
  tone(620, 0, 0.07, 'triangle', 0.08);
}

/** A soft blip for each line of conversation. */
export function playTalk() {
  tone(880, 0, 0.05, 'sine', 0.06);
  tone(1174, 0.05, 0.06, 'sine', 0.05);
}

export function playPickup() {
  tone(523, 0, 0.12, 'sine', 0.12);
  tone(784, 0.09, 0.16, 'sine', 0.12);
}

export function playSuccess() {
  tone(523, 0, 0.12, 'sine', 0.12);
  tone(659, 0.1, 0.12, 'sine', 0.12);
  tone(784, 0.2, 0.22, 'sine', 0.12);
}

export function playFail() {
  tone(180, 0, 0.18, 'sawtooth', 0.05);
}

export function playWin() {
  const notes = [523, 659, 784, 1047, 1319];
  notes.forEach((freq, i) => tone(freq, i * 0.12, 0.3, 'sine', 0.12));
}
