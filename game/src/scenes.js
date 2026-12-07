// Scenes: the hotspots of each room — where they sit on the stage, what they
// are called, and when they show. Three or more usable-looking hotspots live
// in every scene, and each one answers at once when clicked.
import { hasItem } from './state.js';

/**
 * A hotspot: { id, x, y, w, h, label, verb, show(state) }.
 * x/y/w/h are stage pixels (1280 x 800). label is the hover text;
 * verb is the action word the cursor tooltip shows.
 */
export const HOTSPOTS = {
  cliff: [
    { id: 'door', x: 838, y: 300, w: 130, h: 250, label: 'Lighthouse door', verb: 'Open', show: () => true },
    { id: 'gull', x: 430, y: 300, w: 130, h: 120, label: 'Captain the gull', verb: 'Talk', show: () => true },
    { id: 'bucket', x: 250, y: 470, w: 120, h: 110, label: 'Fish bucket', verb: 'Take', show: (s) => !hasItem(s, 'fish') },
    { id: 'oil-can', x: 640, y: 480, w: 110, h: 100, label: 'Oil can', verb: 'Take', show: (s) => !hasItem(s, 'oil') },
  ],
  study: [
    { id: 'logbook', x: 520, y: 430, w: 240, h: 120, label: 'Keeper’s logbook', verb: 'Read', show: () => true },
    { id: 'mantel', x: 280, y: 200, w: 170, h: 130, label: 'Mantel', verb: 'Take', show: (s) => !hasItem(s, 'matches') },
    { id: 'chair', x: 940, y: 440, w: 150, h: 160, label: 'Chair', verb: 'Take', show: (s) => !hasItem(s, 'cloth') },
    { id: 'crank-hook', x: 1060, y: 200, w: 120, h: 130, label: 'Crank handle', verb: 'Take', show: (s) => !hasItem(s, 'crank') },
    { id: 'stairs-up', x: 1150, y: 380, w: 110, h: 220, label: 'Spiral stair up', verb: 'Climb', show: () => true },
  ],
  lamp: [
    { id: 'lens', x: 520, y: 130, w: 240, h: 330, label: 'Fresnel lens', verb: 'Clean', show: () => true },
    { id: 'lamp', x: 600, y: 470, w: 90, h: 110, label: 'The lamp', verb: 'Use', show: () => true },
    { id: 'crank-socket', x: 800, y: 470, w: 110, h: 110, label: 'Winding socket', verb: 'Wind', show: () => true },
    { id: 'window', x: 150, y: 150, w: 220, h: 260, label: 'Window — the sea', verb: 'Look', show: () => true },
    { id: 'stairs-down', x: 1080, y: 480, w: 120, h: 200, label: 'Stair down', verb: 'Go down', show: () => true },
  ],
};

/** The hotspots visible in the state's current scene. */
export function visibleHotspots(state) {
  return (HOTSPOTS[state.scene] ?? []).filter((h) => h.show(state));
}

export function hotspotById(id) {
  for (const scene of Object.values(HOTSPOTS)) {
    const found = scene.find((h) => h.id === id);
    if (found) return found;
  }
  return null;
}
