// hotspots.js — the clickable places of the square: where each one is,
// what it is called, where Wren walks to use it, and the label the player
// sees when the cursor rests on it.

export const HOTSPOTS = [
  {
    id: 'lantern',
    name: 'Grand Lantern',
    rect: { x: 596, y: 150, w: 120, h: 330 },
    standX: 640,
    label: (state) => state.lanternLit ? 'Grand Lantern — burning bright' : 'Grand Lantern — dark',
  },
  {
    id: 'bush',
    name: 'Firefly Bush',
    rect: { x: 88, y: 330, w: 200, h: 160 },
    standX: 260,
    label: () => 'Firefly Bush — something glows inside',
  },
  {
    id: 'pot',
    name: 'Flower Pots',
    rect: { x: 360, y: 420, w: 130, h: 100 },
    standX: 425,
    label: (state) => state.foundKey ? 'Flower Pots — geraniums' : 'Flower Pots — something glints',
  },
  {
    id: 'chest',
    name: 'Tilda’s Chest',
    rect: { x: 800, y: 420, w: 120, h: 100 },
    standX: 860,
    label: (state) => state.chestOpen ? 'Tilda’s Chest — open' : 'Tilda’s Chest — locked',
  },
  {
    id: 'tilda',
    name: 'Tilda the Clockmaker',
    rect: { x: 930, y: 360, w: 100, h: 150 },
    standX: 930,
    label: () => 'Tilda the Clockmaker — talk',
  },
];

/** The hotspot whose rectangle holds (x, y), or null. */
export function hotspotAt(x, y) {
  for (const hotspot of HOTSPOTS) {
    const r = hotspot.rect;
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return hotspot;
  }
  return null;
}

export function hotspotById(id) {
  return HOTSPOTS.find((hotspot) => hotspot.id === id) ?? null;
}

/** The verb the cursor promises for a hotspot with the selected item. */
export function hotspotVerb(state, hotspot) {
  if (state.selectedItemId) {
    const item = state.inventory.find((entry) => entry.id === state.selectedItemId);
    const itemName = item ? item.name : 'item';
    return `Use ${itemName} on ${hotspot.name}`;
  }
  if (hotspot.id === 'tilda') return 'Talk to Tilda';
  if (hotspot.id === 'lantern') return 'Look at the Grand Lantern';
  if (hotspot.id === 'bush') return 'Look into the Firefly Bush';
  if (hotspot.id === 'pot') return 'Search the Flower Pots';
  if (hotspot.id === 'chest') return 'Open Tilda’s Chest';
  return hotspot.name;
}
