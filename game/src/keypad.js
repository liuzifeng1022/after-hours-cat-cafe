// keypad.js — lock 2: the four-digit keypad bolt on the glass door.
import { sfx } from './audio.js';

export const KEYPAD_CODE = '3149'; // menu prices 3-1-4, then the stopped clock's 9

/** Render the keypad panel into `overlay`. Calls onUnlock() on the right code. */
export function openKeypad(overlay, { preset = '', onUnlock, onClose, onWrong }) {
  let entered = preset;
  overlay.hidden = false;
  overlay.innerHTML = `
    <div class="panel keypad-panel" role="dialog" aria-label="Keypad bolt">
      <div class="close-row"><h2>🔢 Keypad bolt</h2>
        <button class="btn" data-act="close">✕ Step back</button></div>
      <p>Four digits. The café itself remembers them — tonight's menu,
         and the hour the clock stopped.</p>
      <div class="keypad-display" aria-live="polite">
        ${[0, 1, 2, 3].map((i) => `<span data-slot="${i}">${entered[i] ?? '·'}</span>`).join('')}
      </div>
      <div class="keypad-grid">
        ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button data-key="${n}">${n}</button>`).join('')}
        <button data-key="clear">C</button><button data-key="0">0</button>
        <button data-key="back">⌫</button>
      </div>
      <p style="text-align:center;opacity:.75">Keyboard works too: 0–9, Backspace, Esc.</p>
    </div>`;
  const panel = overlay.querySelector('.panel');
  const slots = [...overlay.querySelectorAll('[data-slot]')];
  const draw = () => slots.forEach((s, i) => { s.textContent = entered[i] ?? '·'; });

  function press(key) {
    if (key === 'clear') entered = '';
    else if (key === 'back') entered = entered.slice(0, -1);
    else if (entered.length < 4) { entered += key; sfx.click(); }
    draw();
    if (entered.length === 4) {
      if (entered === KEYPAD_CODE) { sfx.unlock(); onUnlock(); }
      else {
        sfx.denied();
        panel.classList.remove('shake'); void panel.offsetWidth; panel.classList.add('shake');
        onWrong();
        setTimeout(() => { entered = ''; draw(); }, 420);
      }
    }
  }
  overlay.querySelectorAll('[data-key]').forEach((b) => { b.onclick = () => press(b.dataset.key); });
  overlay.querySelector('[data-act="close"]').onclick = () => { sfx.click(); onClose(); };
  overlay.onclick = (e) => { if (e.target === overlay) onClose(); };
  const onKey = (e) => {
    if (overlay.hidden) { document.removeEventListener('keydown', onKey); return; }
    if (/^[0-9]$/.test(e.key)) press(e.key);
    else if (e.key === 'Backspace') press('back');
    else if (e.key === 'Escape') onClose();
  };
  document.addEventListener('keydown', onKey);
}
