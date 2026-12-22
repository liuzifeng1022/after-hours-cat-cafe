// inventory.js — the bottom-bar inventory: item icons, slots, selection.
export const ITEMS = {
  key: {
    name: 'Brass key',
    icon: `<svg viewBox="0 0 64 64"><circle cx="20" cy="20" r="11" fill="none" stroke="#e8b34b" stroke-width="6"/>
      <path d="M28 28 L52 52 M44 44 l8 -8 M50 50 l7 -7" stroke="#e8b34b" stroke-width="6" stroke-linecap="round"/></svg>`,
  },
  flashlight: {
    name: 'Torch',
    icon: `<svg viewBox="0 0 64 64"><path d="M14 22 h16 l6 8 v4 l-6 8 H14 z" fill="#c94f4f"/>
      <rect x="8" y="26" width="8" height="12" rx="2" fill="#8a3434"/>
      <path d="M40 24 l14 -6 M42 32 h15 M40 40 l14 6" stroke="#ffcd69" stroke-width="4" stroke-linecap="round"/></svg>`,
  },
  checklist: {
    name: 'Checklist',
    icon: `<svg viewBox="0 0 64 64"><rect x="14" y="8" width="36" height="48" rx="4" fill="#fff8e6" stroke="#b98a2e" stroke-width="3"/>
      <path d="M21 22 l4 4 7 -8 M21 36 l4 4 7 -8 M21 50 l4 4 7 -8" stroke="#4c8a63" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <path d="M36 22 h8 M36 36 h8 M36 50 h8" stroke="#8a6a2f" stroke-width="3.4" stroke-linecap="round"/></svg>`,
  },
};

export function renderInventory(el, owned, selected, onSelect, justAdded) {
  el.innerHTML = '';
  const slots = Math.max(4, owned.length);
  for (let i = 0; i < slots; i++) {
    const id = owned[i];
    const btn = document.createElement('button');
    btn.className = 'slot' + (id ? ' filled' : '') + (id === selected ? ' selected' : '')
      + (id && id === justAdded ? ' new' : '');
    if (id) {
      btn.innerHTML = `${ITEMS[id].icon}<small>${ITEMS[id].name}</small>`;
      btn.title = `${ITEMS[id].name} — click to select, then click where to use it`;
      btn.setAttribute('aria-label', btn.title);
      btn.onclick = () => onSelect(id === selected ? null : id);
    } else {
      btn.disabled = true;
      btn.setAttribute('aria-hidden', 'true');
    }
    el.appendChild(btn);
  }
}
