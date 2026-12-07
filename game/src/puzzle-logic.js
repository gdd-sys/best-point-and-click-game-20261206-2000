// puzzle-logic.js — the puzzle itself: what happens when Wren uses an
// object on a place, or just looks at a place. Every step follows the
// story Tilda told: honey lures the fireflies, the jar catches them, the
// key opens the chest, the wick and the light wake the lantern.

import { addItem, removeItem } from './game-state.js';
import { tildaIntroductionLines, tildaRememberedLines, tildaItemHint } from './dialogue-lines.js';

/** Say a one-line narration at the bottom of the scene for a few seconds. */
export function narrate(state, text) {
  state.narration = text;
  state.narrationUntil = state.elapsed + 4;
}

/** Open a dialogue box with the given lines. */
export function openDialogue(state, lines) {
  state.dialogue = { lines, index: 0 };
}

/**
 * Wren has arrived at a hotspot with no item selected: look, talk, or
 * search it. Returns 'dialogue' when a conversation opened.
 */
export function useHotspotBare(state, hotspotId) {
  if (hotspotId === 'tilda') {
    if (!state.metTilda) {
      state.metTilda = true;
      openDialogue(state, tildaIntroductionLines());
    } else {
      openDialogue(state, tildaRememberedLines(state));
    }
    return 'dialogue';
  }
  if (hotspotId === 'pot') {
    if (!state.foundKey) {
      state.foundKey = true;
      addItem(state, { id: 'key', name: 'Brass Key' });
      narrate(state, 'Among the geraniums — a brass key! Tilda’s chest key, surely.');
      return 'pickup';
    }
    narrate(state, 'Just geraniums now. The key is already in your pocket.');
    return 'look';
  }
  if (hotspotId === 'chest') {
    if (state.chestOpen) {
      narrate(state, 'The chest stands open. The blue cloth inside is empty now.');
    } else {
      narrate(state, 'Locked tight. The key is around here somewhere — Tilda lost it near the flowers.');
    }
    return 'look';
  }
  if (hotspotId === 'bush') {
    if (state.jarFilled) narrate(state, 'A few fireflies still blink in the leaves, but the jar is full.');
    else if (state.honeyOnBush) narrate(state, 'The fireflies hover low over the honey, tasting it. Now — the jar!');
    else narrate(state, 'Fireflies blink deep in the dark leaves, too quick to catch by hand.');
    return 'look';
  }
  if (hotspotId === 'lantern') {
    if (state.lanternLit) narrate(state, 'The Grand Lantern burns gold. Every window in Emberwick glows.');
    else if (state.wickInstalled) narrate(state, 'The new wick waits inside the glass. It needs living light — fireflies.');
    else if (state.chestOpen) narrate(state, 'The lantern’s heart is empty: no wick, no light. Fit the spare wick first.');
    else narrate(state, 'The Grand Lantern stands dark. Its wick burned down, and its fireflies flew away.');
    return 'look';
  }
  return 'look';
}

/**
 * Wren has arrived at a hotspot with an item selected: try to use it.
 * Returns 'dialogue' | 'pickup' | 'success' | 'fail' | 'look'.
 */
export function useItemOnHotspot(state, itemId, hotspotId) {
  state.selectedItemId = null;
  if (hotspotId === 'tilda') {
    const hint = tildaItemHint(itemId);
    if (hint) openDialogue(state, [hint]);
    return 'dialogue';
  }
  if (hotspotId === 'bush' && itemId === 'honey') {
    if (state.honeyOnBush) {
      narrate(state, 'The bush already smells of honey. The fireflies are circling low.');
      return 'look';
    }
    state.honeyOnBush = true;
    removeItem(state, 'honey');
    narrate(state, 'You smear honey on the leaves. The fireflies drift down, curious and slow.');
    return 'success';
  }
  if (hotspotId === 'bush' && itemId === 'jar') {
    if (state.jarFilled) {
      narrate(state, 'The jar is already full of light.');
      return 'look';
    }
    if (!state.honeyOnBush) {
      narrate(state, 'The fireflies scatter before the jar comes near. They need a reason to linger — something sweet.');
      return 'fail';
    }
    state.jarFilled = true;
    const jar = state.inventory.find((item) => item.id === 'jar');
    jar.id = 'jar-fireflies';
    jar.name = 'Jar of Fireflies';
    narrate(state, 'The fireflies drift into the jar like slow stars. You stopper it gently.');
    return 'success';
  }
  if (hotspotId === 'chest' && itemId === 'key') {
    if (state.chestOpen) {
      narrate(state, 'The chest is already open.');
      return 'look';
    }
    state.chestOpen = true;
    removeItem(state, 'key');
    addItem(state, { id: 'wick', name: 'Lantern Wick' });
    narrate(state, 'The key turns with a soft click. Inside, wrapped in blue cloth: the spare lantern wick!');
    return 'success';
  }
  if (hotspotId === 'lantern' && itemId === 'wick') {
    if (state.wickInstalled) {
      narrate(state, 'The wick is already fitted.');
      return 'look';
    }
    if (!state.chestOpen) {
      narrate(state, 'That wick belongs to the lantern — but where did you get it? The chest, perhaps.');
      return 'fail';
    }
    state.wickInstalled = true;
    removeItem(state, 'wick');
    narrate(state, 'You fit the spare wick into the lantern’s heart. It only wants light now.');
    return 'success';
  }
  if (hotspotId === 'lantern' && itemId === 'jar-fireflies') {
    if (!state.wickInstalled) {
      narrate(state, 'The fireflies would have nothing to burn on — the lantern has no wick. Fit the wick first.');
      return 'fail';
    }
    state.lanternLit = true;
    state.won = true;
    state.celebration = 0;
    removeItem(state, 'jar-fireflies');
    addItem(state, { id: 'jar', name: 'Empty Jar' });
    narrate(state, 'The fireflies pour into the lantern — and the Grand Lantern wakes, gold and warm!');
    return 'success';
  }
  return useWrongCombination(state, itemId, hotspotId);
}

function useWrongCombination(state, itemId, hotspotId) {
  const item = state.inventory.find((entry) => entry.id === itemId);
  const itemName = item ? item.name : 'That';
  const place = { lantern: 'the lantern', bush: 'the bush', chest: 'the chest', pot: 'the pots', tilda: 'Tilda' }[hotspotId] ?? 'that';
  narrate(state, `${itemName} doesn’t belong on ${place}.`);
  return 'fail';
}

/** True once every puzzle step is done and the lantern burns. */
export function puzzleSolved(state) {
  return state.lanternLit;
}

/** True when the item can ever be useful on this hotspot. */
export function canUseItemHere(itemId, hotspotId) {
  const useful = {
    honey: ['bush'],
    jar: ['bush'],
    'jar-fireflies': ['lantern'],
    key: ['chest'],
    wick: ['lantern'],
  };
  return (useful[itemId] ?? []).includes(hotspotId);
}
