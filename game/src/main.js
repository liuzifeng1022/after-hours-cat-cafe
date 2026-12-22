// main.js — game state and flow for After Hours: The Cat Café.
// One room, three locks: drawer padlock → keypad bolt → paw dial.
import { roomSvg } from './room.js';
import { renderInventory } from './inventory.js';
import { openKeypad } from './keypad.js';
import { openDial } from './dial.js';
import { hintFor, STALL_MS, MAX_HINTS } from './hints.js';
import { catReaction } from './cats.js';
import { sfx } from './audio.js';

const $ = (id) => document.getElementById(id);
const roomEl = $('room'), hotspotsEl = $('hotspots'), overlayEl = $('overlay');
const messageEl = $('message'), inventoryEl = $('inventory');
const hintBtn = $('hint-btn'), timerEl = $('timer'), tooltipEl = $('tooltip');

const state = {
  cushionMoved: false, hasKey: false, drawerOpen: false,
  hasFlashlight: false, hasChecklist: false,
  keypadOpen: false, photoLit: false,
  dialIndex: 0, dialStep: 0, dialOpen: false, won: false,
  highlightClue: false,
  owned: [], selected: null, justAdded: null,
  hintsUsed: 0, dialFails: 0, startedAt: null, lastProgressAt: Date.now(),
};

function say(html) { messageEl.innerHTML = html; }
function progress() {
  state.lastProgressAt = Date.now();
  if (!state.startedAt) state.startedAt = Date.now();
  hintBtn.hidden = true;
}
function give(item) {
  if (!state.owned.includes(item)) state.owned.push(item);
  state.justAdded = item;
  sfx.pickup(); progress(); render();
  setTimeout(() => { state.justAdded = null; }, 600);
}

function render() {
  roomEl.innerHTML = roomSvg(state);
  renderInventory(inventoryEl, state.owned, state.selected, (id) => {
    state.selected = id; sfx.click(); render();
    if (id) say(`You hold the <b>${id === 'key' ? 'brass key' : id === 'flashlight' ? 'torch' : 'checklist'}</b>. Click where to use it.`);
  }, state.justAdded);
  const chip = (id, open, label) => {
    const el = $(id);
    el.className = 'lock-chip' + (open ? ' open' : '');
    el.textContent = `${open ? '🔓' : '🔒'} ${label}`;
  };
  chip('chip-drawer', state.drawerOpen, 'Drawer padlock');
  chip('chip-keypad', state.keypadOpen, 'Keypad bolt');
  chip('chip-dial', state.dialOpen, 'Paw dial');
}

// Hotspots in scene coordinates (1280×546), converted to percentages.
const HOTSPOTS = [
  { id: 'drawer', label: 'Padlocked drawer', rect: [86, 386, 318, 492] },
  { id: 'machine', label: 'Espresso machine', rect: [40, 252, 160, 350] },
  { id: 'menu', label: 'Menu blackboard', rect: [374, 34, 650, 238] },
  { id: 'clock', label: 'Stopped clock', rect: [656, 48, 774, 198] },
  { id: 'photo', label: 'Photo wall — our greeters', rect: [782, 36, 1022, 194] },
  { id: 'keypad', label: 'Keypad bolt (lock 2)', rect: [1040, 258, 1118, 384] },
  { id: 'dial', label: 'Paw dial (lock 3)', rect: [1108, 326, 1232, 472] },
  { id: 'door', label: 'Glass door', rect: [1036, 52, 1250, 252] },
  { id: 'window', label: 'Window — Soba asleep', rect: [40, 40, 312, 276] },
  { id: 'cattree', label: 'Cat tree — Sesame asleep', rect: [452, 196, 612, 432] },
  { id: 'cushion', label: 'Miso\u2019s cushion', rect: [352, 428, 560, 532] },
  { id: 'sofa', label: 'Sofa — Mochi asleep', rect: [620, 378, 936, 500] },
  { id: 'anko', label: 'Anko by the door', rect: [896, 438, 1030, 530] },
  { id: 'pudding', label: 'Pudding on the counter', rect: [348, 282, 436, 360] },
];

function buildHotspots() {
  hotspotsEl.innerHTML = '';
  for (const h of HOTSPOTS) {
    const [x1, y1, x2, y2] = h.rect;
    const btn = document.createElement('button');
    btn.className = 'hotspot';
    btn.style.left = `${(x1 / 1280) * 100}%`;
    btn.style.top = `${(y1 / 546) * 100}%`;
    btn.style.width = `${((x2 - x1) / 1280) * 100}%`;
    btn.style.height = `${((y2 - y1) / 546) * 100}%`;
    btn.setAttribute('aria-label', h.label);
    btn.addEventListener('mouseenter', () => {
      tooltipEl.hidden = false;
      tooltipEl.textContent = h.label;
      tooltipEl.style.left = `${(((x1 + x2) / 2) / 1280) * 100}%`;
      tooltipEl.style.top = `${(y1 / 546) * 100}%`;
    });
    btn.addEventListener('mouseleave', () => { tooltipEl.hidden = true; });
    btn.addEventListener('focus', () => btn.dispatchEvent(new Event('mouseenter')));
    btn.addEventListener('blur', () => { tooltipEl.hidden = true; });
    btn.onclick = () => interact(h.id);
    hotspotsEl.appendChild(btn);
  }
}

function closeOverlay() { overlayEl.hidden = true; overlayEl.innerHTML = ''; }

function showChecklist() {
  overlayEl.hidden = false;
  overlayEl.innerHTML = `
    <div class="panel paper" role="dialog" aria-label="Closing checklist">
      <div class="close-row"><h2>📋 Closing checklist</h2>
        <button class="btn" data-act="close">✕ Put it down</button></div>
      <ol>
        <li class="${state.drawerOpen ? 'done' : ''}">Spare key lives under Miso. Drawer first.</li>
        <li class="${state.keypadOpen ? 'done' : ''}">Keypad bolt: tonight\u2019s special, then closing time.
            <br><small>(The menu has been staring at you all evening.)</small></li>
        <li class="${state.dialOpen ? 'done' : ''}">Paw dial: settle the three greeters in the order
            they sit in their photo. Shine a light if the colours are shy.</li>
        <li>Feed everyone. Lock up. Go home. 🐾</li>
      </ol>
    </div>`;
  overlayEl.querySelector('[data-act="close"]').onclick = closeOverlay;
  overlayEl.onclick = (e) => { if (e.target === overlayEl) closeOverlay(); };
}

function win() {
  state.won = true; progress(); render(); sfx.door();
  say('<b>Click.</b> The paw dial turns, the bolt slides, and the glass door swings open into the cool night.');
  const secs = Math.max(1, Math.round((Date.now() - (state.startedAt ?? Date.now())) / 1000));
  const mm = String(Math.floor(secs / 60)).padStart(2, '0');
  const ss = String(secs % 60).padStart(2, '0');
  setTimeout(() => {
    overlayEl.hidden = false;
    overlayEl.innerHTML = `
      <div class="panel win-panel" role="dialog" aria-label="You escaped">
        <div class="big">🌙 You\u2019re out!</div>
        <p>Six cats pour past you into the night, then — remembering dinner —
           pour straight back in. You lock up properly this time. From outside.</p>
        <div class="win-stats">
          <div><b>${mm}:${ss}</b>time</div>
          <div><b>3 / 3</b>locks opened</div>
          <div><b>${state.hintsUsed}</b>cat hints</div>
        </div>
        <button class="btn primary" onclick="location.reload()">↻ Play again</button>
      </div>`;
  }, 1700);
}

function interact(id) {
  if (state.won) return;
  if (!state.startedAt) state.startedAt = Date.now();
  const sel = state.selected;
  switch (id) {
    case 'cushion': {
      if (!state.cushionMoved) {
        state.cushionMoved = true; sfx.meow(); progress(); render();
        say('Miso grumbles, relocates two inches, and reveals a <b>brass key</b> under her cushion. Classic.');
      } else if (!state.hasKey) {
        state.hasKey = true; give('key');
        say('Picked up the <b>brass key</b>. It is warm. You decide not to think about that.');
      } else say(catReaction('miso', sel));
      break;
    }
    case 'drawer': {
      if (state.drawerOpen) {
        if (!state.hasFlashlight) {
          state.hasFlashlight = true; give('flashlight');
          say('From the drawer: a <b>torch</b>. There is also a paper checklist in there.');
        } else if (!state.hasChecklist) {
          state.hasChecklist = true; give('checklist'); showChecklist();
          say('Picked up the <b>closing checklist</b>. Click it in your bag any time to re-read it.');
        } else say('The drawer holds spare menus, string, and one (1) mysterious button. Nothing else useful.');
      } else if (sel === 'key') {
        state.drawerOpen = true; state.selected = null; sfx.keyTurn();
        setTimeout(() => sfx.unlock(), 160); progress(); render();
        say('<b>Click.</b> The padlock opens. Inside the drawer: a torch and a closing checklist. Click the drawer to take them.');
      } else if (state.hasKey) {
        say('A sturdy padlock. Select the <b>brass key</b> in your bag, then click the drawer.');
      } else {
        sfx.denied();
        say('Padlocked shut. The key must be somewhere in this room — somewhere warm, probably.');
      }
      break;
    }
    case 'menu': {
      sfx.click();
      say('Tonight\u2019s special, the Three-Cat Latte trio: Miso macchiato <b>3</b>, Sesame latte <b>1</b>, Mochi mocha <b>4</b>. The prices have been in plain sight all evening.');
      break;
    }
    case 'clock': {
      sfx.click();
      say('The clock stopped at <b>9:00</b> — exactly when the door locked itself. Closing time, preserved.');
      break;
    }
    case 'photo': {
      if (sel === 'flashlight' && !state.photoLit) {
        state.photoLit = true; state.selected = null; sfx.click(); progress(); render();
        say('Torchlight wakes the photo wall: the greeters sit left to right with <b style="color:#c94f4f">red</b>, <b style="color:#4f7fc9">blue</b> and <b style="color:#b98a2e">yellow</b> collars — Miso, Sesame, Mochi.');
      } else if (state.photoLit) {
        say('Miso (red collar), Sesame (blue), Mochi (yellow) — left to right, exactly as they sit in the photo.');
      } else {
        say('Three greeters in a frame, but the corner is too dim to make out their collar colours. You need a light.');
      }
      break;
    }
    case 'keypad': {
      if (state.keypadOpen) { say('The keypad bolt is open. One lock to go: the paw dial.'); break; }
      if (!state.drawerOpen) { say('A four-digit keypad bolt. Guessing 10,000 combinations is not a plan. The room must know the code.'); break; }
      openKeypad(overlayEl, {
        onClose: closeOverlay,
        onWrong: () => say('Buzz. Wrong code. Menu prices, then closing time — in that order.'),
        onUnlock: () => {
          state.keypadOpen = true; closeOverlay(); progress(); render();
          say('<b>3-1-4-9.</b> The bolt slides back with a satisfying clunk. Only the paw dial holds the door now.');
        },
      });
      break;
    }
    case 'dial': {
      if (state.dialOpen) { say('The paw dial rests open, three paw prints glowing green.'); break; }
      if (!state.keypadOpen) { say('A round dial ringed with six paw prints, one per cat. It will not budge while the keypad bolt is shut.'); break; }
      openDial(overlayEl, state, {
        onClose: closeOverlay,
        onWrong: () => {
          state.dialFails += 1;
          say(state.dialFails >= 3
            ? 'The dial resets. Stop guessing — the checklist says the greeters\u2019 photo holds the order. Shine your torch on it.'
            : 'A soft buzz; the sequence resets. The order is written down somewhere in this room.');
          if (state.dialFails >= 3) { state.highlightClue = false; }
        },
        onUnlock: () => { state.dialOpen = true; closeOverlay(); win(); },
      });
      break;
    }
    case 'door': {
      sfx.denied();
      say(state.keypadOpen
        ? 'The glass door flexes a millimetre. The paw dial is the last thing holding it.'
        : 'Locked. Through the glass: a quiet street, a lit window, freedom. Two locks on this door alone.');
      break;
    }
    case 'machine': say('The espresso machine is off, cold, and faintly judgemental. No key hidden in the drip tray. You checked.'); break;
    case 'window': say(catReaction('soba', sel)); break;
    case 'cattree': say(catReaction('sesame', sel)); break;
    case 'sofa': say(catReaction('mochi', sel)); break;
    case 'anko': say(catReaction('anko', sel)); break;
    case 'pudding': say(catReaction('pudding', sel)); break;
    default: break;
  }
  // Using the checklist from the bag is handled by selecting it then clicking anywhere sensible.
  if (sel === 'checklist' && id !== 'drawer') showChecklist();
}

// Timer + stall detection: the hint button appears only once the room stalls.
setInterval(() => {
  if (state.startedAt && !state.won) {
    const secs = Math.floor((Date.now() - state.startedAt) / 1000);
    timerEl.textContent = `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;
  }
  const stalled = Date.now() - state.lastProgressAt > STALL_MS;
  hintBtn.hidden = !(stalled && !state.won && state.hintsUsed < MAX_HINTS && overlayEl.hidden);
  $('hint-count').textContent = `(${MAX_HINTS - state.hintsUsed} left)`;
}, 500);

hintBtn.onclick = () => {
  if (state.hintsUsed >= MAX_HINTS) return;
  state.hintsUsed += 1; sfx.meow();
  say(`🐱 <i>${hintFor(state)}</i>`);
  state.lastProgressAt = Date.now();
  hintBtn.hidden = true;
};

// Keyboard: H for a hint once it is offered, I cycles the bag.
document.addEventListener('keydown', (e) => {
  if (!overlayEl.hidden) return;
  if ((e.key === 'h' || e.key === 'H') && !hintBtn.hidden) hintBtn.onclick();
  if ((e.key === 'i' || e.key === 'I') && state.owned.length) {
    const next = state.owned[(state.owned.indexOf(state.selected) + 1) % state.owned.length];
    state.selected = next; render();
  }
});

// Screenshot staging (?shot=cover|keypad|dial|win): states reachable in normal play.
function stageShot(name) {
  const takeAll = () => {
    state.cushionMoved = true; state.hasKey = true; state.drawerOpen = true;
    state.hasFlashlight = true; state.hasChecklist = true;
    state.owned = ['key', 'flashlight', 'checklist'];
  };
  if (name === 'cover') {
    state.cushionMoved = true; state.hasKey = true; state.owned = ['key'];
    say('Locked in after closing. Three locks between you and the night: a padlocked drawer, a keypad bolt, and a paw dial. Six cats are no help at all.');
  } else if (name === 'keypad') {
    takeAll(); render();
    say('The checklist said: tonight\u2019s special, then closing time. The blackboard prices read <b>3 · 1 · 4</b>…');
    openKeypad(overlayEl, { preset: '31', onClose: closeOverlay, onWrong: () => {}, onUnlock: closeOverlay });
    return;
  } else if (name === 'dial') {
    takeAll(); state.keypadOpen = true; state.photoLit = true;
    state.dialIndex = 1; state.dialStep = 1; render();
    say('Red collar first — done. The greeters sit <b>red, blue, yellow</b> in their photo.');
    openDial(overlayEl, state, { onClose: closeOverlay, onWrong: () => {}, onUnlock: closeOverlay });
    return;
  } else if (name === 'win') {
    takeAll(); state.keypadOpen = true; state.photoLit = true;
    state.dialOpen = true; state.startedAt = Date.now() - 214_000; render(); win();
    return;
  }
  render();
}

buildHotspots();
const shot = new URLSearchParams(location.search).get('shot');
if (shot) stageShot(shot);
else {
  render();
  say('Locked in after closing. Three locks between you and the night: a <b>padlocked drawer</b>, a <b>keypad bolt</b>, and a <b>paw dial</b>. Six cats are no help at all. Click around the room.');
}
