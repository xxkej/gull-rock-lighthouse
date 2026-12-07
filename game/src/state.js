// Game state: inventory, flags, the ship's approach, and the dialogue line.
// One object, plain data, so a screenshot script or a self-test can drive the
// same rules a player drives by clicking.
import { BEATS } from './config.js';

export function createState() {
  return {
    scene: 'cliff',
    inventory: [],
    selected: null,
    flags: {
      fedGull: false,
      doorUnlocked: false,
      lampOiled: false,
      lensClean: false,
      crankTurns: 0,
      lampLit: false,
      readLog: false,
      won: false,
    },
    /** 0..1: how close the Meridian is to the rocks. Grows with each beat. */
    ship: 0.08,
    dialogue: '',
    moves: 0,
    startedAt: Date.now(),
    /** The gull remembers: his lines change once he has been fed. */
    gullMet: false,
  };
}

/** The objective line the journal button shows, from the state alone. */
export function currentObjective(state) {
  const f = state.flags;
  if (f.lampLit) return 'The lamp is lit. Dawn is coming — the Meridian is safe.';
  if (state.scene === 'cliff' && !f.doorUnlocked)
    return 'Get inside the lighthouse. The door is locked — something around here must open it.';
  if (!f.lampOiled) return 'The lamp is dry. It needs oil, and the lamp room is upstairs.';
  if (!f.lensClean) return 'The lens is black with soot. It needs a good clean before it can throw a beam.';
  if (f.crankTurns < 3) return 'The winding crank needs three turns — the logbook was clear about that.';
  return 'Everything is ready. The lamp only needs a flame.';
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function takeItem(state, id) {
  if (hasItem(state, id)) return false;
  state.inventory.push(id);
  state.moves += 1;
  return true;
}

export function removeItem(state, id) {
  const at = state.inventory.indexOf(id);
  if (at === -1) return false;
  state.inventory.splice(at, 1);
  if (state.selected === id) state.selected = null;
  return true;
}

/** Mark a story beat done and bring the ship one step nearer the rocks. */
export function completeBeat(state, beat) {
  const at = BEATS.indexOf(beat);
  if (at === -1) return;
  state.ship = Math.min(0.92, 0.08 + ((at + 1) / BEATS.length) * 0.84);
  state.moves += 1;
}
