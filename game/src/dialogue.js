// Dialogue: every line the game speaks, including the gull — an NPC who
// remembers what you did. Feed him once and his lines change for good.
import { ITEMS } from './config.js';

export const LINES = {
  intro:
    'Dusk on Gull Rock. The lamp is dark, the Meridian is due before dawn, and you are the new keeper. Light the lamp.',
  takeOil: 'You take the oil can. Heavy, and sloshing full.',
  takeFish: 'You take a smoked fish from the bucket. It smells… persuasive.',
  gullHungry:
    '“KRAW!” says Captain, the one-eyed gull. He eyes your fish, then the door, then your fish again. He knows something.',
  gullNoFish:
    '“KRAW!” Captain hops from foot to foot. He is staring at the bucket — no, past it. At something shiny, somewhere.',
  gullFed:
    'Captain snatches the fish, gulps it down, and — with great dignity — drops a brass key at your feet. “Kraw,” he says, as if it were always yours.',
  gullAfter:
    'Captain puffs his chest out. “Kraw,” he says, which in gull means: you owe me nothing. We are square, keeper.',
  doorLocked: 'Locked. The old keeper’s key is around here somewhere — Captain keeps looking at the door.',
  doorUnlocked: 'The brass key turns with a clunk. The lighthouse door swings open, smelling of salt and old books.',
  readLog:
    'The logbook, in Bram’s shaky hand: “Lamp dry. Lens filthy. Crank: THREE turns, no more — four and the spring snaps. Then a match. Mind the gull. He likes fish.”',
  takeMatches: 'You take the matches from the mantel. Dry as bone. Good.',
  takeCloth: 'You take the soft cloth from the chair. Clean enough to eat off — or to clean a lens with.',
  takeCrank: 'You lift the crank handle off its hook. It fits the socket by the lens, or so the logbook says.',
  oilLamp: 'You pour the oil in. The lamp drinks it with a soft glug. One problem solved.',
  lampDry: 'The lamp is bone dry. Oil first — there was a can down by the shed.',
  cleanLens: 'You wipe the lens until the prisms catch the last of the dusk. It gleams. It is ready to throw light.',
  lensDirty: 'The lens is black with soot. Light through this would be a rumour, not a beam.',
  crankSocket: 'The winding socket. It needs its crank handle — and the logbook says three turns.',
  crankOne: 'One turn. The mechanism clicks, deep in the tower.',
  crankTwo: 'Two turns. Gears wake up all the way down to the rocks.',
  crankThree: 'Three turns. The lens hums, eager. No more — the logbook warned you.',
  crankDone: 'Already wound three times. The logbook was clear: no more.',
  lightLamp:
    'The match catches. The lamp flares — the lens throws a great golden beam across the black water. The Meridian turns away from the rocks.',
  lightNotReady: 'Not yet. A lamp with no oil, a dirty lens or an unwound crank is just a fancy jar.',
  lookShip: 'Out on the black water: the Meridian, her lights low, steering for the gap between the rocks.',
  wrongItem: 'That doesn’t fit here.',
  needItem: 'You need the right thing for that.',
  stairsDown: 'Back down the spiral stair, salt on every step.',
  end: 'Dawn breaks over Gull Rock. The Meridian is safe, Captain is asleep on the warm lens, and you — you are a lighthouse keeper now.',
};

export function line(key) {
  return LINES[key] ?? key;
}

/** The gull's line right now: he remembers being fed. */
export function gullLine(state) {
  if (state.flags.fedGull) return line('gullAfter');
  if (hasFish(state)) return line('gullHungry');
  return line('gullNoFish');
}

function hasFish(state) {
  return state.inventory.includes('fish');
}

export function itemBlurb(id) {
  return ITEMS[id] ? ITEMS[id].blurb : '';
}
