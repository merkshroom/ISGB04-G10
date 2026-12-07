import { Status } from '../model/Status.js';

export function obetaldaAvgifter(tillfallen) {
  const grupper = new Map();
  for (const tillfalle of tillfallen) {
    if (tillfalle.status !== Status.AVSLUTAT) continue;
    const fordon = tillfalle.fordon;
    if (!grupper.has(fordon)) {
      grupper.set(fordon, { fordon, tillfallen: [], summa: 0 });
    }
    const grupp = grupper.get(fordon);
    grupp.tillfallen.push(tillfalle);
    grupp.summa += tillfalle.avgift;
  }
  const resultat = [...grupper.values()];
  for (const rad of resultat) rad.tillfallen.sort((a, b) => a.nr - b.nr);
  return resultat.sort((a, b) => {
    const summa = b.summa - a.summa;
    if (summa !== 0) return summa;
    if (a.fordon.regnr < b.fordon.regnr) return -1;
    if (a.fordon.regnr > b.fordon.regnr) return 1;
    return 0;
  });
}
