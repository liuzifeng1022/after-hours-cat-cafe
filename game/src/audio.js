// audio.js — tiny synthesised sound effects (WebAudio, no audio files).
let ctx = null;
function ac() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur, { type = 'sine', gain = 0.12, slideTo = null, delay = 0 } = {}) {
  try {
    const a = ac(), t = a.currentTime + delay;
    const osc = a.createOscillator(), g = a.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(a.destination);
    osc.start(t); osc.stop(t + dur + 0.02);
  } catch { /* sound is decoration; never break the game for it */ }
}
export const sfx = {
  click: () => tone(880, 0.06, { type: 'triangle', gain: 0.08 }),
  pickup: () => { tone(660, 0.1, { type: 'triangle' }); tone(990, 0.14, { type: 'triangle', delay: 0.07 }); },
  keyTurn: () => { tone(220, 0.09, { type: 'square', gain: 0.05 }); tone(330, 0.12, { type: 'square', gain: 0.05, delay: 0.1 }); },
  unlock: () => { tone(523, 0.12, { type: 'triangle' }); tone(784, 0.16, { type: 'triangle', delay: 0.1 }); tone(1046, 0.22, { type: 'triangle', delay: 0.2 }); },
  denied: () => tone(160, 0.22, { type: 'sawtooth', gain: 0.06, slideTo: 110 }),
  dialTick: () => tone(1200, 0.045, { type: 'square', gain: 0.05 }),
  pawPress: () => tone(440, 0.1, { type: 'sine', gain: 0.14, slideTo: 660 }),
  meow: () => tone(620, 0.42, { type: 'sine', gain: 0.1, slideTo: 940 }),
  door: () => { tone(196, 0.5, { type: 'triangle', gain: 0.12, slideTo: 147 }); tone(784, 0.3, { delay: 0.35 }); tone(1046, 0.45, { delay: 0.5 }); },
};
