// dial.js — lock 3: the paw-print dial. Turn it to a collar colour, press the paw.
import { CATS } from './cats.js';
import { sfx } from './audio.js';

// The greeters sit red, blue, yellow in their photo — that is the order.
export const DIAL_ORDER = ['miso', 'sesame', 'mochi'];

function paw(x, y, s, color) {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="${color}">
    <ellipse cx="0" cy="6" rx="11" ry="8.5"/>
    <ellipse cx="-13" cy="-4" rx="4.6" ry="6"/><ellipse cx="-4.5" cy="-9" rx="4.6" ry="6.4"/>
    <ellipse cx="4.5" cy="-9" rx="4.6" ry="6.4"/><ellipse cx="13" cy="-4" rx="4.6" ry="6"/></g>`;
}

/** Render the dial panel. state carries dialIndex (rotor position) and dialStep. */
export function openDial(overlay, state, { onUnlock, onClose, onWrong }) {
  overlay.hidden = false;
  const segments = CATS.map((c, i) => {
    const a = (i * Math.PI) / 3 - Math.PI / 2;
    const x = 150 + 104 * Math.cos(a), y = 150 + 104 * Math.sin(a);
    return `<g>
      <circle cx="${x}" cy="${y}" r="34" fill="#fdf6e3" stroke="${c.collar}" stroke-width="5"/>
      ${paw(x, y - 4, 1.05, c.collar)}
      <text x="${x}" y="${y + 26}" text-anchor="middle" font-size="13.5" font-weight="700" fill="#3a2c18">${c.name}</text>
    </g>`;
  }).join('');
  overlay.innerHTML = `
    <div class="panel" role="dialog" aria-label="Paw dial lock">
      <div class="close-row"><h2>🐾 Paw dial</h2>
        <button class="btn" data-act="close">✕ Step back</button></div>
      <div class="dial-wrap">
        <div class="dial-face">
          <svg viewBox="0 0 300 300">
            <circle cx="150" cy="150" r="146" fill="#2b3350" stroke="#8a6a2f" stroke-width="6"/>
            <g class="dial-rotor" data-rotor>${segments}</g>
            <path d="M150 2 l16 26 h-32 z" fill="#e8b34b" stroke="#8a6a2f" stroke-width="2"/>
            <circle cx="150" cy="150" r="40" fill="#1d2745" stroke="#e8b34b" stroke-width="4"/>
            ${paw(150, 146, 1.25, '#e8b34b')}
          </svg>
        </div>
        <div class="dial-side">
          <p><b>Closing checklist:</b> “Settle the three greeters for the night,
             in the order they sit in their photo. Turn, then press the paw.”</p>
          <div class="seq-pips" aria-label="Sequence progress">
            ${DIAL_ORDER.map((_, i) => `<span data-pip="${i}">${i < state.dialStep ? '🐾' : ''}</span>`).join('')}
          </div>
          <p data-current></p>
          <div class="dial-controls">
            <button class="btn" data-act="left">◀ Turn</button>
            <button class="btn" data-act="right">Turn ▶</button>
            <button class="btn primary" data-act="press">Press the paw 🐾</button>
          </div>
          <p style="opacity:.75">Arrow keys turn, Enter presses, Esc steps back.</p>
        </div>
      </div>
    </div>`;
  const rotor = overlay.querySelector('[data-rotor]');
  const current = overlay.querySelector('[data-current]');
  const pips = [...overlay.querySelectorAll('[data-pip]')];
  const panel = overlay.querySelector('.panel');

  function draw() {
    rotor.style.transform = `rotate(${-state.dialIndex * 60}deg)`;
    const cat = CATS[state.dialIndex];
    current.innerHTML = `The marker points at <b style="color:${cat.collar}">${cat.name}</b>'s paw.`;
    pips.forEach((p, i) => {
      p.className = i < state.dialStep ? 'done' : '';
      p.textContent = i < state.dialStep ? '🐾' : '';
    });
  }
  function turn(dir) {
    state.dialIndex = (state.dialIndex + dir + CATS.length) % CATS.length;
    sfx.dialTick(); draw();
  }
  function press() {
    const cat = CATS[state.dialIndex];
    if (cat.id === DIAL_ORDER[state.dialStep]) {
      state.dialStep += 1; sfx.pawPress(); draw();
      if (state.dialStep === DIAL_ORDER.length) { sfx.unlock(); onUnlock(); }
    } else {
      sfx.denied();
      panel.classList.remove('shake'); void panel.offsetWidth; panel.classList.add('shake');
      state.dialStep = 0; draw(); onWrong();
    }
  }
  overlay.querySelector('[data-act="left"]').onclick = () => turn(-1);
  overlay.querySelector('[data-act="right"]').onclick = () => turn(1);
  overlay.querySelector('[data-act="press"]').onclick = press;
  overlay.querySelector('[data-act="close"]').onclick = () => { sfx.click(); onClose(); };
  overlay.onclick = (e) => { if (e.target === overlay) onClose(); };
  const onKey = (e) => {
    if (overlay.hidden) { document.removeEventListener('keydown', onKey); return; }
    if (e.key === 'ArrowLeft') turn(-1);
    else if (e.key === 'ArrowRight') turn(1);
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); press(); }
    else if (e.key === 'Escape') onClose();
  };
  document.addEventListener('keydown', onKey);
  draw();
}
