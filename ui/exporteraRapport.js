import { Rapportexport } from '../storage/Rapportexport.js';
import { Regelfel } from '../model/Regelfel.js';
import { laddaNedFil } from './laddaNedFil.js';

export function exporteraRapport(datum, rapport, filnamn) {
  if (filnamn === '') {
    throw new Regelfel('F20', { falt: 'filnamn' }, 'Filnamn måste fyllas i.');
  }
  try {
    const text = Rapportexport.csv(datum, rapport);
    laddaNedFil(text, filnamn, 'text/csv;charset=utf-8');
  } catch (fel) {
    const orsak = fel?.message ?? String(fel);
    throw new Regelfel('F21', { orsak }, `Filen kunde inte sparas: ${orsak}.`);
  }
}
