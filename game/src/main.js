// The Last Light of Gull Rock — bootstrap. Paints the scene, wires the
// clicks, and offers two test hooks used by the maker's own checks:
//   ?shot=start|play|lamp|end  — stage a screenshot scene (see shots.js)
//   ?selftest=1                — play the whole solution and report PASS/FAIL
import { STAGE } from './config.js';
import { createState } from './state.js';
import { paint } from './render.js';
import { wireInput, wireKeys } from './input.js';
import { stageShot, SOLUTION } from './shots.js';
import { actOn } from './puzzles.js';
import { line } from './dialogue.js';

const params = new URLSearchParams(location.search);
const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');

/** Fit the fixed 1280 x 800 stage into any desktop window. */
function fitStage() {
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 800);
  document.getElementById('stage').style.setProperty('--stage-scale', String(scale));
}
fitStage();
window.addEventListener('resize', fitStage);

let state = params.has('shot') ? stageShot(params.get('shot')) : createState();
if (!params.has('shot')) state.dialogue = line('intro');

const { refresh, say } = wireInput(document, state, {
  onChange(next) {
    state = next;
    paint(ctx, state);
  },
  onRestart() {
    state = createState();
    state.dialogue = line('intro');
    refresh();
    paint(ctx, state);
  },
});
wireKeys(document, state, {
  onChange() {
    refresh();
    paint(ctx, state);
  },
});

/** One animation frame: repaint (the lamp beam sweeps, the gull bobs). */
function frame() {
  paint(ctx, state);
  requestAnimationFrame(frame);
}

refresh();
say(state.dialogue);
paint(ctx, state);
requestAnimationFrame(frame);

// ---- maker's self-test: play the published solution through the real rules ----
if (params.has('selftest')) {
  const testState = createState();
  const log = [];
  let ok = true;
  for (const [scene, hotspot, item] of SOLUTION) {
    if (testState.scene !== scene) {
      ok = false;
      log.push(`FAIL: expected scene ${scene}, in ${testState.scene} before ${hotspot}`);
      break;
    }
    const result = actOn(testState, hotspot, item);
    log.push(`${scene} / ${hotspot}${item ? ` + ${item}` : ''} -> ${result.say.slice(0, 60)}`);
  }
  // At the end the crank and the matches stay in the pack; everything else
  // was spent on the puzzles it solved.
  const passed = ok && testState.flags.won && testState.flags.lampLit && testState.inventory.length === 2;
  const report = [
    `SELFTEST ${passed ? 'PASS' : 'FAIL'}`,
    `won=${testState.flags.won} lampLit=${testState.flags.lampLit} moves=${testState.moves}`,
    `inventory=${testState.inventory.join(',') || '(empty)'}`,
    ...log,
  ].join('\n');
  document.title = `SELFTEST ${passed ? 'PASS' : 'FAIL'}`;
  const pre = document.createElement('pre');
  pre.id = 'selftest';
  pre.textContent = report;
  document.body.append(pre);
}

// Exposed for scripted play-tests: the live state and the rules.
window.__game = { get state() { return state; }, actOn, createState };
