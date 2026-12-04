import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { File } from 'node:buffer';
import { fireEvent, screen, within } from '@testing-library/react';

export function valjMeny(namn) {
  fireEvent.click(within(screen.getByRole('navigation')).getByRole('button', { name: namn }));
}

export async function oppnaRakneexempel() {
  const text = readFileSync(resolve('docs/exempel/rakneexempel.txt'), 'utf8');
  const fil = new File([text], 'rakneexempel.txt', { type: 'text/plain', lastModified: 0 });
  valjMeny('Öppna');
  fireEvent.change(screen.getByLabelText('Öppna fil'), { target: { files: [fil] } });
  await screen.findByText(
    'Klart: Filen rakneexempel.txt har öppnats: 3 zoner, 4 fordon och 8 tillfällen.',
  );
}

export function tabellrader() {
  return within(screen.getByRole('table')).getAllByRole('row').slice(1)
    .map((rad) => within(rad).getAllByRole('cell')
      .filter((cell) => !cell.classList.contains('radknappar'))
      .map((cell) => cell.textContent));
}

export function fyllZon(kod, gatunamn, zontyp) {
  fireEvent.change(screen.getByLabelText('Zonkod'), { target: { value: kod } });
  fireEvent.change(screen.getByLabelText('Gatunamn'), { target: { value: gatunamn } });
  fireEvent.change(screen.getByLabelText('Zontyp'), { target: { value: zontyp } });
}

export function fyllFordon(regnr, beskrivning) {
  fireEvent.change(screen.getByLabelText('Registreringsnummer'), { target: { value: regnr } });
  fireEvent.change(screen.getByLabelText('Beskrivning'), { target: { value: beskrivning } });
}
