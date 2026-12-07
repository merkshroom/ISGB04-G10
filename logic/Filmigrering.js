import { Parkeringstillfalle } from '../model/Parkeringstillfalle.js';
import { Status } from '../model/Status.js';

export function migreraVersion1(data) {
  const tillfallen = data.tillfallen.map((p) => {
    if (p.status === Status.PAGAENDE) return p;
    return Parkeringstillfalle.aterstall(
      p.nr, p.fordon, p.zon, p.start, p.slut, p.status, p.beraknaAvgift(p.slut),
    );
  });
  return { ...data, tillfallen };
}
