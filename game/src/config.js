// The Last Light of Gull Rock — configuration: stage, palette, items and scenes.
// An original point and click adventure. You are Wren, the new keeper of Gull Rock
// lighthouse. A storm is coming, the lamp is dark, and the ship Meridian is due
// before dawn. Light the lamp before she reaches the rocks.
export const STAGE = { width: 1280, height: 800 };

export const PALETTE = {
  duskTop: '#16233f',
  duskMid: '#3d3358',
  duskLow: '#c96b3f',
  seaDeep: '#1d3a52',
  seaLight: '#2f5d7d',
  rock: '#4a4450',
  towerWhite: '#e8e0d0',
  towerRed: '#a8433a',
  wood: '#6b4a2f',
  woodDark: '#4a3220',
  brass: '#c9a227',
  lampGlow: '#ffd27a',
  coat: '#e8b93a',
};

/** Every takeable thing, with a small inline-SVG icon (no external art). */
export const ITEMS = {
  oil: {
    id: 'oil',
    name: 'Oil can',
    blurb: 'Heavy, and sloshing full. Lamp oil.',
    icon: '<svg viewBox="0 0 32 32"><path d="M6 14h14l3 12H9z" fill="#7a7f85"/><path d="M6 14l4-6h8l2 6z" fill="#9aa0a6"/><path d="M20 10l6-4 2 3-6 5z" fill="#5c6167"/><rect x="13" y="4" width="4" height="4" fill="#c9a227"/></svg>',
  },
  fish: {
    id: 'fish',
    name: 'Smoked fish',
    blurb: 'From the keeper’s bucket. Somebody here likes fish.',
    icon: '<svg viewBox="0 0 32 32"><path d="M4 16c6-7 14-7 20 0-6 7-14 7-20 0z" fill="#7fa3b8"/><circle cx="9" cy="15" r="1.6" fill="#16233f"/><path d="M24 16l6-5v10z" fill="#5d8296"/></svg>',
  },
  key: {
    id: 'key',
    name: 'Brass key',
    blurb: 'Warm from a gull’s nest. It fits the lighthouse door.',
    icon: '<svg viewBox="0 0 32 32"><circle cx="11" cy="16" r="7" fill="none" stroke="#c9a227" stroke-width="4"/><path d="M17 16h11M24 16v5M28 16v4" stroke="#c9a227" stroke-width="4"/></svg>',
  },
  matches: {
    id: 'matches',
    name: 'Matches',
    blurb: 'A dry box of matches from the mantel.',
    icon: '<svg viewBox="0 0 32 32"><rect x="6" y="12" width="20" height="12" rx="2" fill="#a8433a"/><rect x="6" y="12" width="20" height="4" fill="#7c2f28"/><path d="M10 8l2-4M16 8l2-4M22 8l2-4" stroke="#e8dcc0" stroke-width="2"/></svg>',
  },
  cloth: {
    id: 'cloth',
    name: 'Soft cloth',
    blurb: 'Clean and dry. Good for a sooty lens.',
    icon: '<svg viewBox="0 0 32 32"><path d="M6 10c4-4 8 3 12-1s6 3 8 0l-2 14H8z" fill="#d8cfc0"/><path d="M8 24h16l-1 4H9z" fill="#b8ad9a"/></svg>',
  },
  crank: {
    id: 'crank',
    name: 'Crank handle',
    blurb: 'The winding crank. Three turns, the logbook says. No more.',
    icon: '<svg viewBox="0 0 32 32"><circle cx="10" cy="16" r="5" fill="none" stroke="#c9a227" stroke-width="3"/><path d="M14 16h10v8" fill="none" stroke="#c9a227" stroke-width="3"/><circle cx="24" cy="26" r="3" fill="#c9a227"/></svg>',
  },
};

/** The story beats, in order. The ship draws nearer with each one. */
export const BEATS = [
  'feed-gull',
  'unlock-door',
  'oil-lamp',
  'clean-lens',
  'wind-crank',
  'light-lamp',
];

export const SCENES = ['cliff', 'study', 'lamp'];
export const SCENE_NAMES = {
  cliff: 'Gull Rock — the cliff path',
  study: 'The keeper’s study',
  lamp: 'The lamp room',
};
