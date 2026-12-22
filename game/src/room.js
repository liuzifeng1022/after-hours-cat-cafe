// room.js — draws the whole café as one SVG scene (single frame, one room).
import { CATS, sleepingCat, portraitCat } from './cats.js';

const cat = (id) => CATS.find((c) => c.id === id);

function padlock(x, y, open, scale = 1) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <path d="M-13 -6 v-9 a13 13 0 0 1 26 0 ${open ? '' : 'v9'}" fill="none"
      stroke="#c8ccd6" stroke-width="6" ${open ? 'transform="rotate(-24 13 -15)"' : ''}/>
    <rect x="-19" y="-8" width="38" height="32" rx="6" fill="${open ? '#7bc47f' : '#e8b34b'}"
      stroke="#8a6a2f" stroke-width="3"/>
    <circle cx="0" cy="5" r="5.5" fill="#4a3410"/>
    <rect x="-2.4" y="7" width="4.8" height="9" rx="2" fill="#4a3410"/>
  </g>`;
}

function pawPrint(x, y, s, color, opacity = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${opacity}" fill="${color}">
    <ellipse cx="0" cy="6" rx="11" ry="8.5"/>
    <ellipse cx="-13" cy="-4" rx="4.6" ry="6"/><ellipse cx="-4.5" cy="-9" rx="4.6" ry="6.4"/>
    <ellipse cx="4.5" cy="-9" rx="4.6" ry="6.4"/><ellipse cx="13" cy="-4" rx="4.6" ry="6"/>
  </g>`;
}

function menuBoard(highlight) {
  const row = (y, label, price, pawColor) => `
    ${pawPrint(424, y - 6, 0.62, pawColor)}
    <text x="452" y="${y}" font-size="19" fill="#f3e9d2">${label}</text>
    <line x1="560" y1="${y - 5}" x2="592" y2="${y - 5}" stroke="#8fa3c8" stroke-width="2" stroke-dasharray="2 5"/>
    <text x="606" y="${y}" font-size="23" font-weight="800" fill="#ffcd69" text-anchor="middle">${price}</text>`;
  return `<g>
    <rect x="378" y="38" width="268" height="196" rx="10" fill="#22302b" stroke="#8a6a2f" stroke-width="7"/>
    <text x="512" y="72" text-anchor="middle" font-size="21" font-weight="800" fill="#ffe9bb" letter-spacing="2">TONIGHT'S SPECIAL</text>
    <text x="512" y="98" text-anchor="middle" font-size="17" fill="#bcd0ff" font-style="italic">the Three-Cat Latte trio</text>
    ${row(132, 'Miso macchiato', '3', '#e8913a')}
    ${row(166, 'Sesame latte', '1', '#9aa3b5')}
    ${row(200, 'Mochi mocha', '4', '#f2ede2')}
    ${highlight ? '<rect class="clue-glow" x="388" y="106" width="248" height="112" rx="8" fill="none" stroke="#ffcd69" stroke-width="4"/>' : ''}
  </g>`;
}

function clock() {
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    return `<line x1="${715 + 38 * Math.sin(a)}" y1="${108 - 38 * Math.cos(a)}"
      x2="${715 + 44 * Math.sin(a)}" y2="${108 - 44 * Math.cos(a)}" stroke="#5a4632" stroke-width="3"/>`;
  }).join('');
  return `<g>
    <circle cx="715" cy="108" r="52" fill="#fdf6e3" stroke="#8a6a2f" stroke-width="7"/>
    ${ticks}
    <line x1="715" y1="108" x2="715" y2="72" stroke="#3a2c18" stroke-width="6" stroke-linecap="round"/>
    <line x1="715" y1="108" x2="684" y2="108" stroke="#3a2c18" stroke-width="8" stroke-linecap="round"/>
    <circle cx="715" cy="108" r="6" fill="#c94f4f"/>
    <text x="715" y="188" text-anchor="middle" font-size="14" fill="#bcd0ff">stopped at nine</text>
  </g>`;
}

function photoWall(lit) {
  const three = [cat('miso'), cat('sesame'), cat('mochi')];
  return `<g>
    <rect x="786" y="40" width="232" height="150" rx="10" fill="#2b3350" stroke="#45507a" stroke-width="4"/>
    <text x="902" y="66" text-anchor="middle" font-size="16" font-weight="700" fill="#ffe9bb">★ OUR GREETERS ★</text>
    ${three.map((c, i) => `<g transform="translate(${838 + i * 64} 122) scale(.82)">${portraitCat(c, lit)}</g>`).join('')}
    ${lit ? '<ellipse cx="902" cy="122" rx="118" ry="72" fill="#ffedb8" opacity=".16"/>' : ''}
  </g>`;
}

function counter(state) {
  return `<g>
    <rect x="26" y="348" width="352" height="20" rx="6" fill="#7a5230"/>
    <rect x="38" y="368" width="328" height="142" fill="#5d3f24"/>
    <rect x="38" y="368" width="328" height="142" fill="url(#woodShade)"/>
    ${[0, 1, 2, 3].map((i) => `<line x1="${120 + i * 82}" y1="372" x2="${120 + i * 82}" y2="506" stroke="#4a3018" stroke-width="3"/>`).join('')}
    <!-- espresso machine -->
    <g transform="translate(96 348)">
      <rect x="-46" y="-86" width="92" height="66" rx="10" fill="#b9c2d4" stroke="#6d7a94" stroke-width="3"/>
      <rect x="-46" y="-86" width="92" height="18" rx="9" fill="#8d99ae"/>
      <circle cx="-24" cy="-59" r="6" fill="#c94f4f"/><circle cx="-4" cy="-59" r="6" fill="#7bc47f"/>
      <rect x="-14" y="-44" width="28" height="16" fill="#5d6a82"/>
      <path d="M0 -28 v10" stroke="#3a2c18" stroke-width="5"/>
      <path d="M-13 -14 h26 l-4 14 h-18 z" fill="#fff8e6" stroke="#b98a2e" stroke-width="2"/>
      <path d="M38 -60 q22 8 14 34" fill="none" stroke="#6d7a94" stroke-width="6" stroke-linecap="round"/>
    </g>
    <!-- register + cups -->
    <g transform="translate(300 348)">
      <rect x="-34" y="-52" width="68" height="52" rx="8" fill="#33415e" stroke="#1d2745" stroke-width="3"/>
      <rect x="-26" y="-44" width="52" height="20" rx="4" fill="#9fe8b8"/>
      <text x="0" y="-29" text-anchor="middle" font-size="15" font-weight="800" fill="#12351a">¥0.00</text>
      ${[-18, 0, 18].map((x) => `<circle cx="${x}" cy="-12" r="5" fill="#e8b34b"/>`).join('')}
    </g>
    ${[196, 222, 248].map((x, i) => `<g transform="translate(${x} 348)"><path d="M-11 -20 h22 l-3 20 h-16 z"
      fill="${['#e87fa8', '#7bc4d4', '#f4c95d'][i]}"/><path d="M11 -15 q10 3 0 10" fill="none" stroke="#fff8e6" stroke-width="3"/></g>`).join('')}
    <!-- the padlocked drawer -->
    <g>
      <rect x="92" y="398" width="220" height="86" rx="8" fill="${state.drawerOpen ? '#2e1f10' : '#6e4c2a'}"
        stroke="#3f2a14" stroke-width="4"/>
      ${state.drawerOpen
        ? `<rect x="104" y="410" width="196" height="62" rx="6" fill="#1d1308"/>
           <g transform="translate(150 442) rotate(-18)"><rect x="-26" y="-9" width="38" height="18" rx="5" fill="#c94f4f"/>
             <path d="M12 -9 l22 -7 v32 l-22 -7 z" fill="#ffcd69" opacity=".85"/></g>
           <g transform="translate(238 440) rotate(6)"><rect x="-30" y="-24" width="60" height="48" rx="4" fill="#fff8e6"/>
             <path d="M-20 -12 h40 M-20 0 h40 M-20 12 h26" stroke="#8a6a2f" stroke-width="3"/></g>
           <text x="202" y="392" text-anchor="middle" font-size="15" fill="#9fe8b8" font-weight="700">drawer open</text>`
        : `<rect x="104" y="410" width="196" height="62" rx="6" fill="#7d5833"/>
           <rect x="168" y="424" width="68" height="12" rx="6" fill="#3f2a14"/>
           ${padlock(202, 458, false, 1.15)}
           <text x="202" y="392" text-anchor="middle" font-size="15" fill="#ffcd69" font-weight="700">padlocked drawer</text>`}
    </g>
  </g>`;
}

function door(state) {
  const boltColor = state.keypadOpen ? '#7bc47f' : '#c94f4f';
  return `<g>
    <rect x="1032" y="46" width="222" height="470" rx="12" fill="#3a2c18"/>
    <rect x="1044" y="58" width="198" height="446" fill="#101a33"/>
    <!-- night street seen through glass -->
    <circle cx="1196" cy="108" r="24" fill="#f4ecd2"/>
    <circle cx="1186" cy="100" r="20" fill="#101a33" opacity=".55"/>
    ${[[1075, 92], [1110, 140], [1160, 76], [1218, 170], [1088, 196]].map(([x, y], i) =>
      `<circle class="star" cx="${x}" cy="${y}" r="2.6" fill="#fff3c9" style="animation-delay:${i * .5}s"/>`).join('')}
    <path d="M1044 430 q60 -26 110 -6 q52 20 88 2 v78 h-198 z" fill="#1a2745"/>
    <rect x="1062" y="330" width="52" height="104" fill="#16223f"/>
    <rect x="1170" y="306" width="58" height="128" fill="#131e38"/>
    ${[[1076, 352], [1094, 380], [1186, 332], [1206, 366], [1186, 398]].map(([x, y]) =>
      `<rect x="${x}" y="${y}" width="11" height="14" fill="#ffcd69" opacity=".9"/>`).join('')}
    <g class="door-leaf ${state.won ? 'open' : ''}">
      <rect x="1044" y="58" width="198" height="446" fill="#9fc4e8" opacity=".14"/>
      <rect x="1044" y="58" width="198" height="446" fill="none" stroke="#5d3f24" stroke-width="10"/>
      <line x1="1044" y1="282" x2="1242" y2="282" stroke="#5d3f24" stroke-width="8"/>
      <g transform="translate(1143 150) rotate(-7)">
        <rect x="-62" y="-24" width="124" height="48" rx="8" fill="#fdf6e3" stroke="#8a6a2f" stroke-width="3"/>
        <text x="0" y="8" text-anchor="middle" font-size="26" font-weight="800" fill="#c94f4f" letter-spacing="3">CLOSED</text>
      </g>
      <!-- lock 2: keypad bolt -->
      <g transform="translate(1078 330)">
        <rect x="-27" y="-46" width="54" height="92" rx="10" fill="#2b3350" stroke="#8a6a2f" stroke-width="3"/>
        <rect x="-18" y="-38" width="36" height="16" rx="4" fill="#1c2b26"/>
        <text x="0" y="-25" text-anchor="middle" font-size="12" fill="${boltColor}" font-weight="800">${state.keypadOpen ? 'OPEN' : '••••'}</text>
        ${[0, 1, 2].map((r) => [0, 1, 2].map((c) =>
          `<circle cx="${-13 + c * 13}" cy="${-8 + r * 15}" r="5" fill="#e9d9ae"/>`).join('')).join('')}
        <circle cx="0" cy="38" r="4" fill="${boltColor}"/>
      </g>
      <text x="1078" y="272" text-anchor="middle" font-size="14.5" fill="#ffcd69" font-weight="700">keypad bolt</text>
      <!-- lock 3: paw dial -->
      <g transform="translate(1168 392)">
        <circle r="54" fill="#2b3350" stroke="#8a6a2f" stroke-width="5"/>
        <circle r="42" fill="#1d2745" stroke="#45507a" stroke-width="2"/>
        ${CATS.map((c, i) => {
          const a = (i * Math.PI) / 3 - Math.PI / 2;
          return pawPrint(30 * Math.cos(a), 30 * Math.sin(a), 0.52, c.collar);
        }).join('')}
        ${pawPrint(0, 0, 0.95, state.dialOpen ? '#7bc47f' : '#e8b34b')}
      </g>
      <text x="1168" y="466" text-anchor="middle" font-size="14.5" fill="#ffcd69" font-weight="700">paw dial</text>
      <rect x="1214" y="300" width="12" height="64" rx="6" fill="#c8ccd6"/>
    </g>
    ${state.won ? '<rect x="1044" y="58" width="198" height="446" fill="#ffedb8" opacity=".22"/>' : ''}
  </g>`;
}

export function roomSvg(state) {
  const misoX = state.cushionMoved ? 545 : 448;
  return `<svg viewBox="0 0 1280 546" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2e3a5f"/><stop offset=".75" stop-color="#232f4f"/><stop offset="1" stop-color="#1b2542"/>
    </linearGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#6e4c2a"/><stop offset="1" stop-color="#4a3018"/>
    </linearGradient>
    <radialGradient id="lampGlow"><stop offset="0" stop-color="#ffdf9e" stop-opacity=".5"/>
      <stop offset="1" stop-color="#ffdf9e" stop-opacity="0"/></radialGradient>
    <linearGradient id="woodShade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".10"/><stop offset="1" stop-color="#000000" stop-opacity=".22"/>
    </linearGradient>
  </defs>

  <rect width="1280" height="410" fill="url(#wall)"/>
  <rect y="392" width="1280" height="18" fill="#171f38"/>
  <rect y="410" width="1280" height="136" fill="url(#floor)"/>
  ${[0, 1, 2, 3].map((i) => `<line x1="0" y1="${442 + i * 32}" x2="1280" y2="${442 + i * 32}" stroke="#3a2612" stroke-width="3" opacity=".7"/>`).join('')}
  <ellipse cx="640" cy="500" rx="330" ry="40" fill="#7a3b4f" opacity=".85"/>
  <ellipse cx="640" cy="500" rx="292" ry="32" fill="none" stroke="#e8b34b" stroke-width="3" stroke-dasharray="10 8" opacity=".8"/>

  <!-- window with night sky -->
  <g>
    <rect x="44" y="44" width="262" height="216" rx="12" fill="#0e1730" stroke="#5d3f24" stroke-width="10"/>
    <circle cx="252" cy="92" r="21" fill="#f4ecd2"/>
    ${[[84, 84], [130, 128], [196, 70], [96, 180], [238, 168], [160, 210]].map(([x, y], i) =>
      `<circle class="star" cx="${x}" cy="${y}" r="2.8" fill="#fff3c9" style="animation-delay:${i * .45}s"/>`).join('')}
    <line x1="175" y1="44" x2="175" y2="260" stroke="#5d3f24" stroke-width="8"/>
    <line x1="44" y1="152" x2="306" y2="152" stroke="#5d3f24" stroke-width="8"/>
    <rect x="34" y="258" width="282" height="14" rx="5" fill="#7a5230"/>
    <g transform="translate(120 258) scale(.72)">${sleepingCat(cat('soba'))}</g>
    <g transform="translate(262 258)"><path d="M-16 0 h32 l-5 26 h-22 z" fill="#c94f4f"/>
      <path d="M0 0 q-20 -26 -34 -22 M0 0 q0 -30 12 -40 M0 0 q20 -24 34 -18" stroke="#4c8a63" stroke-width="6" fill="none" stroke-linecap="round"/></g>
  </g>

  <!-- string lights + pendant lamps -->
  <g class="string-lights">
    <path d="M0 6 Q 320 74 640 22 T 1280 10" fill="none" stroke="#0e1730" stroke-width="3"/>
    ${Array.from({ length: 15 }, (_, i) => {
      const x = 46 + i * 85, y = 26 + Math.sin(i * 1.15) * 13;
      const colors = ['#ffcd69', '#e87fa8', '#7bc4d4', '#9fe8b8'];
      return `<circle cx="${x}" cy="${y + 9}" r="6.5" fill="${colors[i % 4]}"/>
        <circle cx="${x}" cy="${y + 9}" r="15" fill="${colors[i % 4]}" opacity=".18"/>`;
    }).join('')}
  </g>
  ${[512, 902].map((x) => `<g><line x1="${x}" y1="0" x2="${x}" y2="30" stroke="#0e1730" stroke-width="4"/>
    <path d="M${x - 30} 58 L${x} 28 L${x + 30} 58 z" fill="#c94f4f"/>
    <circle class="lamp-glow" cx="${x}" cy="86" r="86" fill="url(#lampGlow)"/></g>`).join('')}

  ${menuBoard(state.highlightClue)}
  ${clock()}
  ${photoWall(state.photoLit)}
  ${counter(state)}

  <!-- cat tree -->
  <g>
    <rect x="522" y="300" width="20" height="196" fill="#8a6a4a"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<line x1="522" y1="${322 + i * 30}" x2="542" y2="${322 + i * 30}" stroke="#6e5236" stroke-width="4"/>`).join('')}
    <ellipse cx="532" cy="298" rx="74" ry="17" fill="#7a5a8c"/>
    <ellipse cx="470" cy="392" rx="56" ry="14" fill="#5f7a8c"/>
    <rect x="462" y="392" width="16" height="104" fill="#8a6a4a"/>
    <ellipse cx="532" cy="502" rx="84" ry="15" fill="#4a3a5c"/>
    <g transform="translate(532 292) scale(.8)">${sleepingCat(cat('sesame'))}</g>
    <circle cx="596" cy="340" r="11" fill="#e87fa8"/><path d="M596 329 v-24" stroke="#bcd0ff" stroke-width="2.5"/>
  </g>

  <!-- sofa -->
  <g>
    <rect x="640" y="386" width="276" height="74" rx="24" fill="#7a3b4f"/>
    <rect x="626" y="424" width="304" height="66" rx="22" fill="#8c4660"/>
    <rect x="626" y="414" width="44" height="82" rx="18" fill="#7a3b4f"/>
    <rect x="886" y="414" width="44" height="82" rx="18" fill="#7a3b4f"/>
    <rect x="692" y="402" width="74" height="52" rx="14" fill="#e8b34b" transform="rotate(-6 729 428)"/>
    <rect x="800" y="402" width="74" height="52" rx="14" fill="#5f7a8c" transform="rotate(5 837 428)"/>
    <g transform="translate(778 448) scale(.86)">${sleepingCat(cat('mochi'))}</g>
  </g>

  <!-- cushion with the hidden key -->
  <g>
    <ellipse cx="448" cy="500" rx="86" ry="26" fill="#c94f4f"/>
    <ellipse cx="448" cy="492" rx="76" ry="21" fill="#e06868"/>
    ${state.cushionMoved && !state.hasKey ? `<g transform="translate(448 488) rotate(24)">
      <circle cx="-16" cy="0" r="10" fill="none" stroke="#ffcd69" stroke-width="6"/>
      <path d="M-7 6 L30 26 M20 19 l9 -8 M28 25 l8 -7" stroke="#ffcd69" stroke-width="6" stroke-linecap="round"/>
      <circle class="clue-glow" cx="4" cy="8" r="34" fill="none" stroke="#ffcd69" stroke-width="3"/></g>` : ''}
    <g transform="translate(${misoX} 492) scale(.92)" style="transition:transform .6s ease">
      ${sleepingCat(cat('miso'), { awake: state.cushionMoved })}</g>
  </g>

  <g transform="translate(392 356) scale(.66)">${sleepingCat(cat('pudding'))}</g>
  <g transform="translate(962 500) scale(.8)"><g class="${state.won ? 'escape-cat' : ''}">
    ${sleepingCat(cat('anko'), { awake: state.won })}</g></g>

  ${door(state)}
  <rect width="1280" height="546" fill="url(#lampGlow)" opacity=".35" pointer-events="none"/>
</svg>`;
}
