// dialogue-lines.js — everything Tilda the clockmaker says.
// Tilda remembers what Wren has done: her lines change with the puzzle
// flags, so talking to her twice is never the same conversation.

/** The opening conversation, the first time Wren talks to Tilda. */
export function tildaIntroductionLines() {
  return [
    { speaker: 'Tilda', text: 'Wren! Thank the gears you’re here. The Grand Lantern has gone dark, and the Firefly Festival starts at nightfall.' },
    { speaker: 'Wren', text: 'Dark? But you polish it every morning!' },
    { speaker: 'Tilda', text: 'The wick burned down to nothing, and the fireflies that live in it flew off. The spare wick is locked in my chest — and I lost the key somewhere near the flower pots.' },
    { speaker: 'Tilda', text: 'Here is what I know: fireflies love honey, and they will follow a jar that smells of it. Find the key, fetch the wick, catch the light. I’ll be right here, winding clocks.' },
  ];
}

/** Short lines Tilda gives on later visits, remembering the state. */
export function tildaRememberedLines(state) {
  if (state.lanternLit) {
    return [
      { speaker: 'Tilda', text: 'Look at it burn, Wren! Every window in Emberwick is lit by your lantern tonight.' },
      { speaker: 'Wren', text: 'We did it together, Tilda. You kept the clocks — I just carried the jar.' },
      { speaker: 'Tilda', text: 'Hear the drums starting up by the square? That’s for you, Lantern Keeper. Mind you don’t stay out past the last firefly.' },
    ];
  }
  if (state.wickInstalled) {
    return [
      { speaker: 'Tilda', text: 'The wick is in — I can see it from here. Now the light itself. The fireflies are still in the old bush, dreaming of honey.' },
    ];
  }
  if (state.jarFilled) {
    return [
      { speaker: 'Tilda', text: 'A whole jar of fireflies, and not one wing bent! Fit the wick first, then pour them gently into the lantern.' },
    ];
  }
  if (state.chestOpen) {
    return [
      { speaker: 'Tilda', text: 'You opened it! The wick is yours. The fireflies wait in the bush — honey first, then the jar, remember?' },
    ];
  }
  if (state.foundKey) {
    return [
      { speaker: 'Tilda', text: 'That’s my key! I knew the geraniums were hiding it. The chest is beside my stall — the wick is inside.' },
    ];
  }
  return [
    { speaker: 'Tilda', text: 'The key is still out there, Wren. I dropped it by the flower pots, I’m sure of it. Check every pot.' },
  ];
}

/** The one-line hint Tilda offers when Wren shows her an item. */
export function tildaItemHint(itemId) {
  if (itemId === 'honey') return { speaker: 'Tilda', text: 'That honey is the fireflies’ favourite. Smear a little on the bush and they’ll come down to taste it.' };
  if (itemId === 'jar') return { speaker: 'Tilda', text: 'An empty jar catches nothing. Lure the fireflies down with honey first — then the jar.' };
  if (itemId === 'jar-fireflies') return { speaker: 'Tilda', text: 'Careful with that jar! Those lights belong in the Grand Lantern now.' };
  if (itemId === 'key') return { speaker: 'Tilda', text: 'My key! Open the chest — the spare wick is wrapped in blue cloth.' };
  if (itemId === 'wick') return { speaker: 'Tilda', text: 'The spare wick. Fit it into the lantern’s heart, then bring the light.' };
  return null;
}
