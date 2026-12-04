import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { File } from 'node:buffer';
import { afterEach, expect, test } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import App from '../ui/App.jsx';

afterEach(cleanup);

function forvantadeTillfallen() {
  return [
    ['1', 'AAA 111', 'A1', '2026-11-24 10:00', '2026-11-24 12:00', '40 kr', 'Betalt'],
    ['2', 'BBB 222', 'A1', '2026-11-24 09:15', '2026-11-24 20:45', '160 kr', 'Betalt'],
    ['3', 'CCC 333', 'B2', '2026-11-24 22:30', '2026-11-25 01:15', '40 kr', 'Avslutat'],
    ['4', 'DDD 444', 'BO', '2026-11-24 18:00', '2026-11-26 09:00', '90 kr', 'Avslutat'],
    ['5', 'AAA 111', 'B2', '2026-11-24 13:00', '2026-11-24 17:00', '40 kr', 'Betalt'],
    ['6', 'CCC 333', 'BO', '2026-11-25 23:00', '2026-11-26 00:00', '30 kr', 'Avslutat'],
    ['7', 'AAA 111', 'A1', '2026-11-26 07:30', '–', '–', 'Pågående'],
    ['8', 'CCC 333', 'A1', '2026-11-24 07:00', '2026-11-24 08:10', '40 kr', 'Betalt'],
  ];
}

test('test_AK6_1_oppna', async () => {
  render(<App />);
  const text = readFileSync(resolve('docs/exempel/rakneexempel.txt'), 'utf8');
  const fil = new File([text], 'rakneexempel.txt', { type: 'text/plain', lastModified: 0 });
  const meny = screen.getByRole('navigation');

  fireEvent.click(within(meny).getByRole('button', { name: 'Öppna' }));
  fireEvent.change(screen.getByLabelText('Öppna fil'), { target: { files: [fil] } });

  expect(await screen.findByText(
    'Klart: Filen rakneexempel.txt har öppnats: 3 zoner, 4 fordon och 8 tillfällen.',
  )).toBeVisible();
  expect(screen.queryByText('● Osparade ändringar')).not.toBeInTheDocument();

  fireEvent.click(within(meny).getByRole('button', { name: 'Start' }));
  expect(screen.getByText('I minnet finns 3 zoner, 4 fordon och 8 tillfällen.')).toBeVisible();

  fireEvent.click(within(meny).getByRole('button', { name: 'Tillfällen' }));
  const tabell = screen.getByRole('table');
  expect(within(tabell).getAllByRole('columnheader').map((cell) => cell.textContent)).toEqual([
    'Nr', 'Fordon', 'Zon', 'Start', 'Slut', 'Avgift', 'Status',
  ]);
  const rader = within(tabell).getAllByRole('row').slice(1);
  expect(rader).toHaveLength(8);
  expect(rader.map((rad) => within(rad).getAllByRole('cell').map((cell) => cell.textContent)))
    .toEqual(forvantadeTillfallen());
});
