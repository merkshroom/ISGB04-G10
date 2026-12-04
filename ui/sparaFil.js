import { Filhanterare } from '../storage/Filhanterare.js';
import { Regelfel } from '../model/Regelfel.js';

export function sparaFil(system, filnamn) {
  if (filnamn === '') {
    throw new Regelfel('F20', { falt: 'filnamn' }, 'Filnamn måste fyllas i.');
  }
  try {
    const text = new Filhanterare().spara({
      zoner: system.zoner, fordon: system.fordon, tillfallen: system.tillfallen,
    });
    laddaNed(text, filnamn);
  } catch (fel) {
    const orsak = fel?.message ?? String(fel);
    throw new Regelfel('F21', { orsak }, `Filen kunde inte sparas: ${orsak}.`);
  }
}

function laddaNed(text, filnamn) {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const adress = URL.createObjectURL(blob);
  const lank = document.createElement('a');
  try {
    lank.href = adress;
    lank.download = filnamn;
    document.body.append(lank);
    lank.click();
  } finally {
    lank.remove();
    URL.revokeObjectURL(adress);
  }
}
