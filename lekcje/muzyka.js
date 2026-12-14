/*
 * MUZYKA ŚWIĄTECZNA – mały syntezator (WebAudio, bez plików dźwiękowych i bez bibliotek).
 * Utwory z domeny publicznej: „Jingle Bells” (J. Pierpont, 1857) w aranżacji rock'n'roll,
 * „Przybieżeli do Betlejem” (kolęda polska) w aranżacji skocznej. Aranżacje własne.
 *
 *   const m = muzyka("jingle");  m.start(); m.stop(); m.glosnosc(0..1); m.gra
 */
const NUTA = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11, H: 11 };
function akord(n) {
  let r = NUTA[n[0]], i = 1; if (n[1] === "#") { r++; i++; } else if (n[1] === "b") { r--; i++; }
  r = (r + 12) % 12; const reszta = n.slice(i), moll = reszta.startsWith("m"), sept = reszta.includes("7");
  const bas = 36 + r + (r < 4 ? 12 : 0), t = 55 + ((r - 7 + 12) % 12);
  return { bas, tony: [t, t + (moll ? 3 : 4), t + 7, ...(sept ? [t + 10] : [])] };
}
const C4 = 60, D4 = 62, E4 = 64, F4 = 65, G4 = 67, A4 = 69, H3 = 59, C5 = 72, D5 = 74;

export const UTWORY = {
  jingle: { nazwa: "Jingle Bells – rock'n'roll", tempo: 152, akordDl: 4, swing: 0.62, styl: "rock",
    akordy: "C C C C F C D7 G7 C C C C F C G7 C",
    mel: [[E4, 1], [E4, 1], [E4, 2], [E4, 1], [E4, 1], [E4, 2], [E4, 1], [G4, 1], [C4, 1.5], [D4, .5], [E4, 4],
      [F4, 1], [F4, 1], [F4, 1.5], [F4, .5], [F4, 1], [E4, 1], [E4, 1], [E4, .5], [E4, .5], [E4, 1], [D4, 1], [D4, 1], [E4, 1], [D4, 2], [G4, 2],
      [E4, 1], [E4, 1], [E4, 2], [E4, 1], [E4, 1], [E4, 2], [E4, 1], [G4, 1], [C4, 1.5], [D4, .5], [E4, 4],
      [F4, 1], [F4, 1], [F4, 1.5], [F4, .5], [F4, 1], [E4, 1], [E4, 1], [E4, .5], [E4, .5], [G4, 1], [G4, 1], [F4, 1], [D4, 1], [C4, 4]] },
  przybiezeli: { nazwa: "Przybieżeli do Betlejem – skocznie", tempo: 126, akordDl: 2, swing: 0.5, styl: "polka",
    akordy: "C G C  C G C  C A Dm G  C G C",
    mel: [[C4, .5], [H3, .5], [C4, .5], [D4, .5], [E4, .5], [D4, .5], [E4, .5], [F4, .5], [G4, .5], [A4, .5], [G4, 1],
      [C4, .5], [H3, .5], [C4, .5], [D4, .5], [E4, .5], [D4, .5], [E4, .5], [F4, .5], [G4, .5], [A4, .5], [G4, 1],
      [C5, .5], [G4, .5], [G4, .5], [A4, .5], [G4, .5], [F4, .5], [E4, 1], [F4, .5], [F4, .5], [F4, .5], [G4, .5], [F4, .5], [E4, .5], [D4, 1],
      [E4, .5], [F4, .5], [A4, .5], [E4, .5], [D4, 2], [C4, 2]] },
};
void D5;

const f = m => 440 * 2 ** ((m - 69) / 12);
let _ac = null, _szum = null;
function ac() { return _ac || (_ac = new (window.AudioContext || window.webkitAudioContext)()); }
function szum(a) { if (_szum) return _szum; const b = a.createBuffer(1, a.sampleRate * 0.5, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return (_szum = b); }

export function muzyka(id) {
  const U = UTWORY[id], a = ac(), wyj = a.createGain(), komp = a.createDynamicsCompressor(); wyj.gain.value = 0.55; wyj.connect(komp); komp.connect(a.destination);
  const akordy = U.akordy.trim().split(/\s+/), D = U.akordDl, dl = akordy.length * D, sek = 60 / U.tempo;
  let gra = false, t0 = 0, poz = 0, timer = 0, vol = 0.55;
  const czas = b => { const takt = Math.floor(b), r = b - takt; return t0 + (takt + (r === 0.5 ? U.swing : r)) * sek; };   // swing ósemek
  function ton(m, t, d, typ, g, att = 0.005, rel = 0.12, det = 0) {
    const o = a.createOscillator(), v = a.createGain(); o.type = typ; o.frequency.value = f(m); o.detune.value = det; o.connect(v); v.connect(wyj);
    v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(g, t + att); v.gain.exponentialRampToValueAtTime(g * 0.5, t + Math.max(att + 0.01, d * 0.6)); v.gain.exponentialRampToValueAtTime(0.0001, t + d + rel);
    o.start(t); o.stop(t + d + rel + 0.02);
  }
  function dzwonek(m, t, g) { [1, 2.76, 5.4].forEach((k, i) => { const o = a.createOscillator(), v = a.createGain(); o.type = "sine"; o.frequency.value = f(m) * k; o.connect(v); v.connect(wyj); v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(g / (i + 1), t + 0.004); v.gain.exponentialRampToValueAtTime(0.0001, t + 0.9 / (i + 1)); o.start(t); o.stop(t + 1); }); }
  function beben(rodz, t, g) {
    if (rodz === "stopa") { const o = a.createOscillator(), v = a.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12); o.connect(v); v.connect(wyj); v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(0.0001, t + 0.25); o.start(t); o.stop(t + 0.26); return; }
    const s = a.createBufferSource(), fl = a.createBiquadFilter(), v = a.createGain(); s.buffer = szum(a); s.connect(fl); fl.connect(v); v.connect(wyj);
    if (rodz === "werbel") { fl.type = "bandpass"; fl.frequency.value = 1800; v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(0.0001, t + 0.18); s.start(t); s.stop(t + 0.2); }
    else { fl.type = "highpass"; fl.frequency.value = 7000; v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(0.0001, t + (rodz === "talerz" ? 0.6 : 0.05)); s.start(t); s.stop(t + 0.62); }
  }
  // rozpisanie jednego przejścia utworu na zdarzenia [uderzenie, funkcja]
  const zdarzenia = [];
  let b = 0; for (const [m, d] of U.mel) { if (m != null) { const bb = b, mm = m, dd = d; zdarzenia.push([bb, t => { ton(mm + 12, t, dd * sek * 0.92, "triangle", 0.22, 0.006, 0.1); ton(mm + 12, t, dd * sek * 0.92, "square", 0.035, 0.006, 0.08, 6); if (U.styl === "polka") dzwonek(mm + 24, t, 0.05); }]); } b += d; }
  akordy.forEach((n, i) => { const A = akord(n), s0 = i * D;
    for (let k = 0; k < D; k++) {
      const bt = s0 + k;
      if (U.styl === "rock") {
        const bas = [A.bas, A.bas + 4 - (A.tony[1] - A.tony[0] === 3 ? 1 : 0), A.bas + 7, A.bas + 9][k % 4];   // „chodzący” bas boogie
        zdarzenia.push([bt, t => ton(bas, t, sek * 0.85, "sawtooth", 0.09, 0.004, 0.05)]);
        zdarzenia.push([bt + 0.5, t => ton(bas, t, sek * 0.4, "sawtooth", 0.07, 0.004, 0.04)]);
        zdarzenia.push([bt, t => beben(k % 2 ? "werbel" : "stopa", t, k % 2 ? 0.25 : 0.5)]);
        zdarzenia.push([bt, t => beben("hihat", t, 0.08)]); zdarzenia.push([bt + 0.5, t => beben("hihat", t, 0.05)]);
        if (k % 2) zdarzenia.push([bt + 0.5, t => A.tony.forEach(m => ton(m, t, sek * 0.35, "square", 0.03, 0.003, 0.05))]);   // „pianino” na off-beat
        else zdarzenia.push([bt + 0.5, t => A.tony.forEach(m => ton(m, t, sek * 0.3, "square", 0.022, 0.003, 0.05))]);
        if (i % 8 === 0 && k === 0) zdarzenia.push([bt, t => beben("talerz", t, 0.12)]);
      } else {   // polka: bas na „raz”, akord na „i”, dzwoneczki sań
        zdarzenia.push([bt, t => ton(k % 2 ? A.bas + 7 : A.bas, t, sek * 0.45, "triangle", 0.2, 0.004, 0.06)]);
        zdarzenia.push([bt + 0.5, t => A.tony.forEach(m => ton(m, t, sek * 0.3, "square", 0.025, 0.003, 0.05))]);
        zdarzenia.push([bt, t => beben("stopa", t, 0.32)]); zdarzenia.push([bt + 0.5, t => beben("hihat", t, 0.07)]);
        zdarzenia.push([bt + 0.25, t => beben("hihat", t, 0.035)]); zdarzenia.push([bt + 0.75, t => beben("hihat", t, 0.035)]);
      }
    } });
  zdarzenia.sort((x, y) => x[0] - y[0]);
  let ix = 0, przejscie = 0;
  function planuj() {   // planowanie z wyprzedzeniem ~0,4 s, w kółko (płynne zapętlenie)
    if (!gra) return; const do_ = a.currentTime + (window.__muzWyprzedzenie || 0.4);
    while (true) { if (ix >= zdarzenia.length) { ix = 0; przejscie++; }
      const [bt, fn] = zdarzenia[ix], t = czas(bt + przejscie * dl); if (t > do_) break; if (t >= a.currentTime - 0.02) fn(t); ix++; }
    timer = setTimeout(planuj, 100);
  }
  return {
    get gra() { return gra; }, nazwa: U.nazwa,
    start() { if (gra) return; a.resume?.(); gra = true; t0 = a.currentTime + 0.12; ix = 0; przejscie = 0; wyj.gain.cancelScheduledValues(a.currentTime); wyj.gain.setValueAtTime(0.0001, a.currentTime); wyj.gain.exponentialRampToValueAtTime(vol, a.currentTime + 0.4); planuj(); },
    stop() { if (!gra) return; gra = false; clearTimeout(timer); const t = a.currentTime; wyj.gain.cancelScheduledValues(t); wyj.gain.setValueAtTime(Math.max(0.0001, wyj.gain.value), t); wyj.gain.exponentialRampToValueAtTime(0.0001, t + 0.5); },
    glosnosc(v) { vol = Math.max(0.0001, v); if (gra) wyj.gain.setTargetAtTime(vol, a.currentTime, 0.1); },
  };
}
