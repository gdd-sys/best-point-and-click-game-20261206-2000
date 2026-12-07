// shot-staging.js — stages the game for screenshots (?shot=start|talk|
// puzzle|win): it puts Wren, Tilda, the inventory and the dialogue into a
// fixed state and freezes the clock, so each shot is a stable, readable
// render of the game's own code.

import { addItem, removeItem } from './game-state.js';
import { openDialogue } from './puzzle-logic.js';
import { tildaIntroductionLines, tildaRememberedLines } from './dialogue-lines.js';

/** Stage `shot` on `state` and freeze time at 1.7 s for stable renders. */
export function stageShot(state, shot) {
  state.title = false;
  state.frozenTime = 1.7;
  state.elapsed = 1.7;
  if (shot === 'start') {
    state.wrenX = 640;
    state.wrenFacing = -1;
    openDialogue(state, tildaIntroductionLines());
    state.dialogue.index = 0;
  } else if (shot === 'talk') {
    state.metTilda = true;
    state.wrenX = 905;
    state.wrenFacing = 1;
    openDialogue(state, tildaRememberedLines(state));
    state.dialogue.index = 0;
  } else if (shot === 'puzzle') {
    state.metTilda = true;
    state.foundKey = true;
    state.chestOpen = true;
    state.honeyOnBush = true;
    state.jarFilled = true;
    state.wickInstalled = false; // the wick is still in Wren's hand here
    removeItem(state, 'honey');
    removeItem(state, 'key');
    // Wren carries the jar of fireflies and the spare wick: the two
    // objects the last puzzle step needs, side by side in the strip.
    state.inventory = [
      { id: 'jar-fireflies', name: 'Jar of Fireflies' },
      { id: 'wick', name: 'Lantern Wick' },
    ];
    state.wrenX = 560;
    state.wrenFacing = 1;
    state.selectedItemId = 'jar-fireflies';
    openDialogue(state, [
      { speaker: 'Tilda', text: 'The jar is full of light and the wick is in your hand! Fit the wick first — then pour the fireflies in, gently now.' },
    ]);
  } else if (shot === 'win') {
    state.metTilda = true;
    state.foundKey = true;
    state.chestOpen = true;
    state.honeyOnBush = true;
    state.jarFilled = true;
    state.wickInstalled = true;
    state.lanternLit = true;
    state.won = true;
    state.celebration = 2.4;
    removeItem(state, 'honey');
    removeItem(state, 'key');
    state.wrenX = 640;
    state.wrenFacing = 1;
    state.narration = '';
  }
  return state;
}

/** True when the page was opened with a ?shot= parameter. */
export function shotFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  return ['start', 'talk', 'puzzle', 'win'].includes(shot) ? shot : null;
}
