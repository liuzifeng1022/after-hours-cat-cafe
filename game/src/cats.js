// cats.js — the six café cats: flat SVG drawings and their reactions.
export const CATS = [
  { id: 'miso',   name: 'Miso',   coat: '#e8913a', belly: '#f7c98b', collar: '#c94f4f' },
  { id: 'sesame', name: 'Sesame', coat: '#33333d', belly: '#55555f', collar: '#4f7fc9' },
  { id: 'mochi',  name: 'Mochi',  coat: '#f2ede2', belly: '#ffffff', collar: '#e8b34b' },
  { id: 'pudding',name: 'Pudding',coat: '#b98a5e', belly: '#e6cba4', collar: '#7bc47f' },
  { id: 'soba',   name: 'Soba',   coat: '#8d99ae', belly: '#c3ccd9', collar: '#9b6fc9' },
  { id: 'anko',   name: 'Anko',   coat: '#6e4a35', belly: '#a97e5f', collar: '#e87fa8' },
];

/** A sleeping curled-up cat as an SVG group, drawn around (0,0), ~120 wide. */
export function sleepingCat(cat, opts = {}) {
  const eye = opts.awake
    ? `<circle cx="-16" cy="-34" r="3.4" fill="#221a12"/><circle cx="14" cy="-34" r="3.4" fill="#221a12"/>`
    : `<path d="M-22 -34 q6 5 12 0 M8 -34 q6 5 12 0" stroke="#221a12" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  return `
  <g class="cat-body">
    <path class="cat-tail" d="M48 -8 q44 -4 40 -34 q-2 -14 -16 -16" fill="none"
      stroke="${cat.coat}" stroke-width="15" stroke-linecap="round"/>
    <ellipse cx="0" cy="-16" rx="58" ry="30" fill="${cat.coat}"/>
    <ellipse cx="-6" cy="-8" rx="38" ry="17" fill="${cat.belly}" opacity=".85"/>
    <path d="M-34 -58 l6 -22 16 14 M22 -60 l14 -18 8 22" fill="${cat.coat}"/>
    <path d="M-29 -62 l3 -12 9 8 M28 -63 l8 -10 4 13" fill="#e8a0a8"/>
    <circle cx="-2" cy="-38" r="31" fill="${cat.coat}"/>
    <ellipse cx="-2" cy="-26" rx="17" ry="12" fill="${cat.belly}"/>
    ${eye}
    <path d="M-6 -27 h8 l-4 5 z" fill="#d96a7b"/>
    <path d="M-2 -22 q0 6 -7 6 M-2 -22 q0 6 7 6" stroke="#8a5a44" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M-30 -28 h-20 M-29 -21 l-18 5 M26 -28 h20 M25 -21 l18 5" stroke="#ffffff" stroke-width="2" opacity=".65" stroke-linecap="round"/>
    <path d="M-24 -16 a26 26 0 0 0 44 0 l-3 9 a30 30 0 0 1 -38 0 z" fill="${cat.collar}"/>
    <circle cx="-2" cy="-3" r="5" fill="#f4c95d" stroke="#b98a2e" stroke-width="1.6"/>
    <ellipse cx="-34" cy="2" rx="17" ry="8" fill="${cat.coat}"/>
    <ellipse cx="30" cy="2" rx="17" ry="8" fill="${cat.coat}"/>
  </g>
  ${opts.awake ? '' : `<text class="zzz" x="34" y="-72" font-size="21" fill="#bcd0ff" font-weight="700">z</text>
  <text class="zzz" x="50" y="-88" font-size="15" fill="#bcd0ff" font-weight="700" style="animation-delay:1.1s">z</text>`}`;
}

/** A small framed portrait for the photo wall; collar colour is the clue. */
export function portraitCat(cat, lit) {
  const dim = lit ? '' : 'opacity=".55" style="filter:saturate(.25) brightness(.8)"';
  return `<g ${dim}>
    <rect x="-34" y="-40" width="68" height="80" rx="6" fill="#f7ead0"/>
    <path d="M-20 -6 l4 -18 13 11 M8 -14 l12 -15 6 18" fill="${cat.coat}"/>
    <circle cx="0" cy="2" r="25" fill="${cat.coat}"/>
    <ellipse cx="0" cy="13" rx="13" ry="9" fill="${cat.belly}"/>
    <circle cx="-9" cy="-2" r="3" fill="#221a12"/><circle cx="9" cy="-2" r="3" fill="#221a12"/>
    <path d="M-3 8 h6 l-3 4 z" fill="#d96a7b"/>
    <path d="M-17 20 a20 20 0 0 0 34 0 l-2 8 a23 23 0 0 1 -30 0 z" fill="${cat.collar}"/>
    <circle cx="0" cy="30" r="4.4" fill="#f4c95d" stroke="#b98a2e"/>
    <text x="0" y="52" text-anchor="middle" font-size="11.5" fill="#5a4632" font-weight="700">${cat.name}</text>
  </g>`;
}

const REACTIONS = {
  miso: 'Miso rolls over, one paw still guarding her cushion. Something glints underneath…',
  sesame: 'Sesame opens one eye, judges you, and goes back to sleep.',
  mochi: 'Mochi purrs like a tiny engine and headbutts your hand.',
  pudding: 'Pudding chirps at the espresso machine. It does not answer.',
  soba: 'Soba stretches, showing off a very fine collar, then curls up again.',
  anko: 'Anko kneads the rug, deeply unbothered by being locked in.',
};

export function catReaction(id, selectedItem) {
  if (selectedItem === 'flashlight') return 'You sweep the torch beam past the cat. Two eyes flash back at you. Spooky, but no clue.';
  if (selectedItem === 'key') return 'The cat sniffs the brass key and sneezes. Not a lock, apparently.';
  if (selectedItem === 'checklist') return 'You read the checklist aloud. The cat remains unimpressed by paperwork.';
  return REACTIONS[id] ?? 'The cat ignores you, professionally.';
}
