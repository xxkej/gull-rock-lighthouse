// Screenshot scenes: each one plays the real rules forward from a fresh
// state with the same actions a player takes, so every frame is what the
// game really looks like — the same seed always gives the same frame.
import { createState } from './state.js';
import { actOn } from './puzzles.js';
import { line } from './dialogue.js';

/** Drive `state` through the opening: take the oil and the fish, meet the gull. */
function opening(state) {
  actOn(state, 'oil-can', null);
  actOn(state, 'bucket', null);
  const gull = actOn(state, 'gull', null);
  state.dialogue = gull.say;
  return state;
}

/** Drive `state` into the study with the logbook read and the tools gathered. */
function midGame(state) {
  opening(state);
  actOn(state, 'gull', 'fish');
  actOn(state, 'door', 'key');
  actOn(state, 'logbook', null);
  actOn(state, 'mantel', null);
  actOn(state, 'chair', null);
  actOn(state, 'crank-hook', null);
  state.dialogue = line('readLog');
  return state;
}

/** Drive `state` to the lamp room with the lamp oiled and the lens clean. */
function lampRoom(state) {
  midGame(state);
  actOn(state, 'stairs-up', null);
  actOn(state, 'lamp', 'oil');
  actOn(state, 'lens', 'cloth');
  state.dialogue = 'The lamp is oiled and the lens gleams. The crank, then a flame.';
  return state;
}

/** Play the whole game through to the dawn ending. */
function ending(state) {
  lampRoom(state);
  actOn(state, 'crank-socket', 'crank');
  actOn(state, 'crank-socket', 'crank');
  actOn(state, 'crank-socket', 'crank');
  const lit = actOn(state, 'lamp', 'matches');
  state.dialogue = lit.say;
  return state;
}

/**
 * Set a fresh state to the named scene (start, play, lamp or end; any other
 * name is start) and return it.
 */
export function stageShot(name) {
  const state = createState();
  if (name === 'play') return midGame(state);
  if (name === 'lamp') return lampRoom(state);
  if (name === 'end') return ending(state);
  return opening(state);
}

/** The full solution, as hotspot clicks, for the self-test and the notes. */
export const SOLUTION = [
  ['cliff', 'oil-can', null],
  ['cliff', 'bucket', null],
  ['cliff', 'gull', null],
  ['cliff', 'gull', 'fish'],
  ['cliff', 'door', 'key'],
  ['study', 'logbook', null],
  ['study', 'mantel', null],
  ['study', 'chair', null],
  ['study', 'crank-hook', null],
  ['study', 'stairs-up', null],
  ['lamp', 'lamp', 'oil'],
  ['lamp', 'lens', 'cloth'],
  ['lamp', 'crank-socket', 'crank'],
  ['lamp', 'crank-socket', 'crank'],
  ['lamp', 'crank-socket', 'crank'],
  ['lamp', 'lamp', 'matches'],
];
