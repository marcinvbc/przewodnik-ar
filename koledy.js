/*
 * KOLĘDY – popularne w Polsce, melodie tradycyjne (domena publiczna; „Cicha noc” – F. X. Gruber, 1818).
 * Zapis uproszczony: [nuta MIDI | null = pauza, długość w ćwierćnutach]; akordy co `akordDl` ćwierćnut
 * (2 = pół taktu 4/4 lub takt 2/4, 3 = takt 3/4). Bez tekstów – same melodie.
 * Używane przez orkiestrę (dyrygent.html) i lekcję „Kolędy na basie”.
 */
const C4 = 60, D4 = 62, E4 = 64, F4 = 65, G4 = 67, A4 = 69, B4 = 71, C5 = 72, D5 = 74, E5 = 76, F5 = 77, H3 = 59;

export const KOLEDY = [
  { id: "wsrod", nazwa: "Wśród nocnej ciszy", autor: "kolęda polska (XVIII/XIX w.)", tempo: 96, akordDl: 2,
    akordy: "C C C C  C C C C  C C Dm G  C C Dm G  C C G C",
    mel: [
      [C5, 1], [D5, .5], [B4, .5], [C5, 1], [G4, 1], [E5, 1], [E5, .5], [F5, .5], [D5, 1], [E5, 1],
      [C5, 1], [D5, .5], [B4, .5], [C5, 1], [G4, 1], [E5, 1], [E5, .5], [F5, .5], [D5, 1], [E5, 1],
      [C5, 1], [E5, 1], [C5, 1], [E5, 1], [F5, 1], [D5, 1], [B4, 1], [G4, 1],
      [C5, 1], [E5, 1], [C5, 1], [E5, 1], [F5, 1], [D5, 1], [B4, 1], [G4, 1],
      [C5, .5], [C5, .5], [D5, .5], [D5, .5], [E5, 2], [C5, .5], [C5, .5], [D5, .5], [B4, .5], [C5, 2]] },
  { id: "lulajze", nazwa: "Lulajże, Jezuniu", autor: "kolęda polska (XVII/XVIII w.)", tempo: 84, akordDl: 3,
    akordy: "C Am Dm G  C Am G C  C G F C  C Am G C",
    mel: [
      [E4, 1], [E4, 1], [E4, 1], [G4, 1], [F4, 1], [E4, 1], [F4, 1], [D4, 1], [D4, 1], [F4, .5], [A4, .5], [G4, 2],
      [E4, 1], [E4, 1], [E4, 1], [G4, 1], [F4, 1], [E4, 1], [F4, 1], [D4, 1], [G4, 1], [F4, .5], [F4, .5], [E4, 2],
      [G4, 1], [G4, 1], [C5, 1], [B4, 1], [A4, 1], [G4, 1], [F4, 1], [F4, 1], [A4, 1], [A4, 1], [G4, 2],
      [E4, 1], [E4, 1], [E4, 1], [G4, 1], [F4, 1], [E4, 1], [F4, 1], [D4, 1], [G4, 1], [F4, .5], [F4, .5], [E4, 2]] },
  { id: "przybiezeli", nazwa: "Przybieżeli do Betlejem", autor: "kolęda polska (XVII w.)", tempo: 112, akordDl: 2,
    akordy: "C G C  C G C  C A Dm G  C G C",
    mel: [
      [C4, .5], [H3, .5], [C4, .5], [D4, .5], [E4, .5], [D4, .5], [E4, .5], [F4, .5], [G4, .5], [A4, .5], [G4, 1],
      [C4, .5], [H3, .5], [C4, .5], [D4, .5], [E4, .5], [D4, .5], [E4, .5], [F4, .5], [G4, .5], [A4, .5], [G4, 1],
      [C5, .5], [G4, .5], [G4, .5], [A4, .5], [G4, .5], [F4, .5], [E4, 1], [F4, .5], [F4, .5], [F4, .5], [G4, .5], [F4, .5], [E4, .5], [D4, 1],
      [E4, .5], [F4, .5], [A4, .5], [E4, .5], [D4, 2], [C4, 2]] },
  { id: "cichanoc", nazwa: "Cicha noc", autor: "F. X. Gruber (1818)", tempo: 78, akordDl: 3,
    akordy: "C C C C  G G C C  F F C C  F F C C  G G C C  C G C C",
    mel: [
      [G4, 1.5], [A4, .5], [G4, 1], [E4, 3], [G4, 1.5], [A4, .5], [G4, 1], [E4, 3],
      [D5, 2], [D5, 1], [B4, 3], [C5, 2], [C5, 1], [G4, 3],
      [A4, 2], [A4, 1], [C5, 1.5], [B4, .5], [A4, 1], [G4, 1.5], [A4, .5], [G4, 1], [E4, 3],
      [A4, 2], [A4, 1], [C5, 1.5], [B4, .5], [A4, 1], [G4, 1.5], [A4, .5], [G4, 1], [E4, 3],
      [D5, 2], [D5, 1], [F5, 1.5], [D5, .5], [B4, 1], [C5, 3], [E5, 3],
      [C5, 1.5], [G4, .5], [E4, 1], [G4, 1.5], [F4, .5], [D4, 1], [C4, 3], [null, 3]] },
];
