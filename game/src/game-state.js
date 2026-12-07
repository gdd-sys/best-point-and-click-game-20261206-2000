// game-state.js — the single mutable state of a play session of
// "The Lantern Keeper of Emberwick": where Wren stands, what she carries,
// which puzzle steps are done, and what the player is doing right now.

export const GROUND_Y = 500;
export const SCENE_WIDTH = 1280;
export const SCENE_HEIGHT = 720;

export function createInitialState() {
  return {
    // Wren's position and movement.
    wrenX: 640,
    wrenFacing: -1, // -1 faces left, 1 faces right
    walkTargetX: null,
    pendingAction: null, // { kind, hotspotId } run when Wren arrives
    walking: false,
    walkPhase: 0,
    // Puzzle flags. The story: light the Grand Lantern before the festival.
    metTilda: false,
    foundKey: false,
    chestOpen: false,
    honeyOnBush: false,
    jarFilled: false,
    wickInstalled: false,
    lanternLit: false,
    won: false,
    // Inventory: two objects at the start, as the bounty asks.
    inventory: [
      { id: 'honey', name: 'Honey Pot' },
      { id: 'jar', name: 'Empty Jar' },
    ],
    selectedItemId: null,
    // Dialogue currently on screen, or null.
    dialogue: null, // { lines: [{ speaker, text }], index }
    // One-line narration shown under the scene ("The fireflies scatter...").
    narration: '',
    narrationUntil: 0,
    // Mouse position in scene coordinates, for hover hints.
    mouseX: -1,
    mouseY: -1,
    hoveredHotspotId: null,
    hoveredItemId: null,
    // Frozen clock (seconds) for staged screenshots; null in normal play.
    frozenTime: null,
    // Seconds since the game started; drives firefly drift and lantern glow.
    elapsed: 0,
    // Fireflies released into the lantern at the win.
    celebration: 0,
  };
}

export function resetState(state) {
  const fresh = createInitialState();
  for (const key of Object.keys(fresh)) state[key] = fresh[key];
}

export function hasItem(state, id) {
  return state.inventory.some((item) => item.id === id);
}

export function addItem(state, item) {
  if (!hasItem(state, item.id)) state.inventory.push(item);
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((item) => item.id !== id);
}

export function renameItem(state, id, name) {
  const item = state.inventory.find((entry) => entry.id === id);
  if (item) item.name = name;
}

/** The current objective line, shown at the top of the scene. */
export function objectiveText(state) {
  if (state.lanternLit) return 'The Grand Lantern burns bright — the festival is saved!';
  if (state.wickInstalled) return 'The wick is in. Now the lantern needs living light — fireflies.';
  if (state.jarFilled) return 'A jar of fireflies! Now fit the wick, then fill the lantern.';
  if (state.chestOpen) return 'The wick is yours. The lantern still needs fireflies.';
  if (state.foundKey) return 'You found the brass key. Open Tilda’s chest.';
  if (state.metTilda) return 'Find the chest key — Tilda lost it near the flowers.';
  return 'Talk to Tilda. The Grand Lantern must burn before the festival.';
}
