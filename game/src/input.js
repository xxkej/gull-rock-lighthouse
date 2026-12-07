// Input: the clickable layer over the painted scene — pulsing hotspots, the
// inventory strip, the dialogue bar and the journal. Clicking answers at
// once, and the cursor always says what will answer back.
import { ITEMS, SCENE_NAMES } from './config.js';
import { currentObjective, hasItem } from './state.js';
import { itemBlurb } from './dialogue.js';
import { visibleHotspots } from './scenes.js';
import { actOn } from './puzzles.js';

/**
 * Wire the DOM. `hooks` is { onChange(state) } — called after every action so
 * the page can repaint. Returns { refresh() } to rebuild the overlays.
 */
export function wireInput(doc, state, hooks) {
  const stage = doc.getElementById('stage');
  const hotLayer = doc.getElementById('hotspots');
  const invBar = doc.getElementById('inventory');
  const dialogueEl = doc.getElementById('dialogue');
  const sceneEl = doc.getElementById('scene-name');
  const tooltip = doc.getElementById('tooltip');
  const journalBtn = doc.getElementById('journal-btn');
  const restartBtn = doc.getElementById('restart-btn');
  const endOverlay = doc.getElementById('ending');
  const endStats = doc.getElementById('end-stats');
  const playAgainBtn = doc.getElementById('play-again');

  function say(text) {
    state.dialogue = text;
    dialogueEl.textContent = text;
    dialogueEl.classList.remove('flash');
    void dialogueEl.offsetWidth;
    dialogueEl.classList.add('flash');
  }

  function refresh() {
    // Hotspots.
    hotLayer.innerHTML = '';
    for (const h of visibleHotspots(state)) {
      const b = doc.createElement('button');
      b.className = 'hotspot';
      b.style.left = `${h.x}px`;
      b.style.top = `${h.y}px`;
      b.style.width = `${h.w}px`;
      b.style.height = `${h.h}px`;
      b.setAttribute('aria-label', `${h.verb} ${h.label}`);
      b.dataset.hotspot = h.id;
      const dot = doc.createElement('span');
      dot.className = 'hotspot-dot';
      const tag = doc.createElement('span');
      tag.className = 'hotspot-tag';
      tag.textContent = `${h.verb} · ${h.label}`;
      b.append(dot, tag);
      b.addEventListener('click', () => {
        const used = state.selected;
        const result = actOn(state, h.id, state.selected);
        // Keep the item selected for another turn unless the puzzle spent it
        // (oil poured, cloth used, key turned): re-selecting a crank three
        // times in a row is a chore, not a puzzle.
        if (used && !hasItem(state, used)) state.selected = null;
        say(result.say);
        afterChange();
      });
      b.addEventListener('mouseenter', () => {
        tooltip.textContent = state.selected
          ? `Use ${ITEMS[state.selected].name} on ${h.label}`
          : `${h.verb} ${h.label}`;
        tooltip.classList.add('show');
      });
      b.addEventListener('mouseleave', () => tooltip.classList.remove('show'));
      hotLayer.append(b);
    }
    // Inventory strip.
    invBar.innerHTML = '';
    for (const id of state.inventory) {
      const item = ITEMS[id];
      const chip = doc.createElement('button');
      chip.className = `inv-item${state.selected === id ? ' selected' : ''}`;
      chip.innerHTML = `${item.icon}<span>${item.name}</span>`;
      chip.title = itemBlurb(id);
      chip.setAttribute('aria-label', item.name);
      chip.addEventListener('click', () => {
        state.selected = state.selected === id ? null : id;
        say(state.selected ? `${item.name}: ${itemBlurb(id)}` : 'Put away.');
        afterChange();
      });
      invBar.append(chip);
    }
    if (state.inventory.length === 0) {
      const empty = doc.createElement('span');
      empty.className = 'inv-empty';
      empty.textContent = 'Your pack is empty — click something in the scene to take it.';
      invBar.append(empty);
    }
    sceneEl.textContent = SCENE_NAMES[state.scene] ?? '';
    // Ending overlay.
    if (state.flags.won) {
      const seconds = Math.round((Date.now() - state.startedAt) / 1000);
      endStats.textContent = `Lit in ${state.moves} moves · ${seconds}s · every puzzle solved from the story.`;
      endOverlay.classList.add('show');
    } else {
      endOverlay.classList.remove('show');
    }
    stage.classList.toggle('won', state.flags.won);
  }

  function afterChange() {
    refresh();
    hooks.onChange(state);
  }

  journalBtn.addEventListener('click', () => say(`Keeper’s journal — ${currentObjective(state)}`));
  restartBtn.addEventListener('click', () => hooks.onRestart());
  playAgainBtn.addEventListener('click', () => hooks.onRestart());

  return { refresh, say, afterChange };
}

/** Keyboard: number keys 1-9 pick inventory items, Esc deselects. */
export function wireKeys(doc, state, hooks) {
  doc.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      state.selected = null;
      hooks.onChange(state);
      return;
    }
    const n = Number.parseInt(event.key, 10);
    if (n >= 1 && n <= state.inventory.length) {
      const id = state.inventory[n - 1];
      state.selected = state.selected === id ? null : id;
      hooks.onChange(state);
    }
  });
}
