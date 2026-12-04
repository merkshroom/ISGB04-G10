import { Filhanterare } from '../storage/Filhanterare.js';
import { Regelfel } from '../model/Regelfel.js';
import { laddaNedFil } from './laddaNedFil.js';

export function sparaFil(system, filnamn) {
  if (filnamn === '') {
    throw new Regelfel('F20', { falt: 'filnamn' }, 'Filnamn måste fyllas i.');
  }
  try {
    const text = new Filhanterare().spara({
      zoner: system.zoner, fordon: system.fordon, tillfallen: system.tillfallen,
    });
    laddaNedFil(text, filnamn);
  } catch (fel) {
    const orsak = fel?.message ?? String(fel);
    throw new Regelfel('F21', { orsak }, `Filen kunde inte sparas: ${orsak}.`);
  }
}
