// Puzzles: what happens when the player clicks a hotspot, with or without an
// item selected. Every puzzle is solved from the story, never by combining
// everything with everything: the logbook tells you the crank's three turns,
// the gull tells you (in his way) about the key, and the lamp tells you what
// it lacks, one thing at a time.
import { completeBeat, hasItem, removeItem, takeItem } from './state.js';
import { gullLine, line } from './dialogue.js';

/**
 * Use `itemId` (or nothing) on hotspot `hotspotId` in `state`.
 * Returns { say } — the dialogue line to show — and mutates the state.
 */
export function actOn(state, hotspotId, itemId) {
  const f = state.flags;
  const say = (text) => ({ say: text });

  switch (hotspotId) {
    case 'oil-can':
      if (hasItem(state, 'oil')) return say('Already in your pack. It sloshes.');
      takeItem(state, 'oil');
      return say(line('takeOil'));

    case 'bucket':
      if (hasItem(state, 'fish')) return say('The bucket is empty now, save for a smell.');
      takeItem(state, 'fish');
      return say(line('takeFish'));

    case 'gull':
      if (!f.fedGull && itemId === 'fish') {
        removeItem(state, 'fish');
        f.fedGull = true;
        completeBeat(state, 'feed-gull');
        takeItem(state, 'key');
        return say(line('gullFed'));
      }
      if (!f.fedGull && itemId) return say(line('wrongItem'));
      state.gullMet = true;
      return say(gullLine(state));

    case 'door':
      if (f.doorUnlocked) {
        state.scene = 'study';
        state.moves += 1;
        return say('Inside at last. The study smells of salt, old books and lamp oil.');
      }
      if (itemId === 'key') {
        removeItem(state, 'key');
        f.doorUnlocked = true;
        completeBeat(state, 'unlock-door');
        state.scene = 'study';
        state.moves += 1;
        return say(line('doorUnlocked'));
      }
      if (itemId) return say(line('wrongItem'));
      return say(line('doorLocked'));

    case 'logbook':
      if (!f.readLog) {
        f.readLog = true;
        state.moves += 1;
      }
      return say(line('readLog'));

    case 'mantel':
      if (hasItem(state, 'matches')) return say('The mantel holds only dust and a cold kettle now.');
      takeItem(state, 'matches');
      return say(line('takeMatches'));

    case 'chair':
      if (hasItem(state, 'cloth')) return say('The chair is bare. The cloth did its duty elsewhere.');
      takeItem(state, 'cloth');
      return say(line('takeCloth'));

    case 'crank-hook':
      if (hasItem(state, 'crank')) return say('The hook is empty. The crank is with you.');
      takeItem(state, 'crank');
      return say(line('takeCrank'));

    case 'stairs-up':
      state.scene = 'lamp';
      state.moves += 1;
      return say('Up the spiral stair, ninety-nine steps, to the lamp room.');

    case 'stairs-down':
      state.scene = 'study';
      state.moves += 1;
      return say(line('stairsDown'));

    case 'lamp':
      if (f.lampLit) return say('The lamp burns bright. Its beam is out there, doing its work.');
      if (!f.lampOiled) {
        if (itemId === 'oil') {
          removeItem(state, 'oil');
          f.lampOiled = true;
          completeBeat(state, 'oil-lamp');
          return say(line('oilLamp'));
        }
        if (itemId) return say(line('wrongItem'));
        return say(line('lampDry'));
      }
      if (!f.lensClean || f.crankTurns < 3) {
        if (itemId === 'matches') return say(line('lightNotReady'));
        if (itemId) return say(line('wrongItem'));
        return say('The lamp is oiled. But the lens is filthy and the crank unwound — light would be wasted.');
      }
      if (itemId === 'matches') {
        f.lampLit = true;
        f.won = true;
        completeBeat(state, 'light-lamp');
        return say(line('lightLamp'));
      }
      if (itemId) return say(line('wrongItem'));
      return say('Everything is ready. It only needs a flame — matches, on the lamp.');

    case 'lens':
      if (f.lensClean) return say('The lens gleams. Prisms catch every scrap of light.');
      if (itemId === 'cloth') {
        removeItem(state, 'cloth');
        f.lensClean = true;
        completeBeat(state, 'clean-lens');
        return say(line('cleanLens'));
      }
      if (itemId) return say(line('wrongItem'));
      return say(line('lensDirty'));

    case 'crank-socket':
      if (f.crankTurns >= 3) return say(line('crankDone'));
      if (itemId === 'crank') {
        f.crankTurns += 1;
        if (f.crankTurns === 3) completeBeat(state, 'wind-crank');
        if (f.crankTurns === 1) return say(line('crankOne'));
        if (f.crankTurns === 2) return say(line('crankTwo'));
        return say(line('crankThree'));
      }
      if (itemId) return say(line('wrongItem'));
      return say(line('crankSocket'));

    case 'window':
      return say(line('lookShip'));

    default:
      return say('Nothing to do there.');
  }
}
