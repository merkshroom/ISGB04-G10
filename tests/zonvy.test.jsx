import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { Parkeringssystem } from '../logic/Parkeringssystem.js';
import App from '../ui/App.jsx';
import { fyllZon, oppnaRakneexempel, tabellrader, valjMeny } from './uiTesthjalp.js';

afterEach(cleanup);

function kontrolleraZonfel(text, falt, kod, gatunamn) {
  expect(screen.getByRole('status')).toHaveTextContent(text);
  expect(screen.getByLabelText(falt)).toHaveAttribute('aria-invalid', 'true');
  expect(screen.getByLabelText(falt)).toHaveFocus();
  expect(screen.getByLabelText('Zonkod')).toHaveValue(kod);
  expect(screen.getByLabelText('Gatunamn')).toHaveValue(gatunamn);
  expect(screen.getByLabelText('Zontyp')).toHaveValue('A');
  expect(tabellrader()).toEqual([
    ['A1', 'Torggatan', 'A'], ['B2', 'Pendlarvägen', 'B'], ['BO', 'Strandvägen', 'BOENDE'],
  ]);
  expect(screen.queryByText('● Osparade ändringar')).not.toBeInTheDocument();
}

test('test_AK6_1_lagg_till_zon', () => {
  render(<App />);
  valjMeny('Zoner');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till zon' }));
  const zontyp = screen.getByLabelText('Zontyp');
  expect(zontyp).toHaveValue('');
  expect(within(zontyp).getAllByRole('option').map((option) => option.textContent))
    .toEqual(['Välj zontyp', 'A', 'B', 'BOENDE', 'LADD']);
  fyllZon('a1', 'Torggatan', 'A');
  fireEvent.click(screen.getByRole('button', { name: 'Avbryt' }));
  expect(screen.queryByLabelText('Zonkod')).not.toBeInTheDocument();
  expect(screen.getByText('Inga zoner finns. Välj Lägg till zon.')).toBeVisible();
  expect(screen.getByRole('status')).toBeEmptyDOMElement();
  expect(screen.queryByText('● Osparade ändringar')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till zon' }));
  fyllZon('a1', 'Torggatan', 'A');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));
  expect(screen.getByRole('status')).toHaveTextContent('Klart: Zonen A1 Torggatan (A) har lagts till.');
  expect(screen.queryByLabelText('Zonkod')).not.toBeInTheDocument();
  expect(within(screen.getByRole('table')).getAllByRole('columnheader').map((cell) => cell.textContent))
    .toEqual(['Zonkod', 'Gatunamn', 'Zontyp']);
  expect(tabellrader()).toEqual([['A1', 'Torggatan', 'A']]);
  expect(screen.getByText('● Osparade ändringar')).toBeVisible();
});

test('test_AK6_2_programfel_F00', () => {
  const spy = vi.spyOn(Parkeringssystem.prototype, 'laggTillZon').mockImplementation(() => {
    throw new Error('testfel');
  });
  try {
    render(<App />);
    valjMeny('Zoner');
    fireEvent.click(screen.getByRole('button', { name: 'Lägg till zon' }));
    fyllZon('A1', 'Torggatan', 'A');
    fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));
    expect(screen.getByRole('status')).toHaveTextContent(
      'Fel: Ett oväntat fel inträffade: testfel. Inga data har ändrats.',
    );
    expect(screen.getByLabelText('Zonkod')).toHaveValue('A1');
    expect(screen.getByLabelText('Gatunamn')).toHaveValue('Torggatan');
    expect(screen.getByLabelText('Zontyp')).toHaveValue('A');
    expect(screen.getByText('Inga zoner finns. Välj Lägg till zon.')).toBeVisible();
    expect(screen.queryByText('● Osparade ändringar')).not.toBeInTheDocument();
    spy.mockRestore();
    valjMeny('Start');
    expect(screen.getByRole('heading', { name: 'Start' })).toBeVisible();
    expect(screen.getByText(
      'Inga data är inlästa. Välj Öppna för att läsa in en sparad fil, eller börja med Zoner och Fordon.',
    )).toBeVisible();
  } finally {
    spy.mockRestore();
  }
});

test('test_AK6_2_fel_lagg_till_zon', async () => {
  render(<App />);
  await oppnaRakneexempel();
  valjMeny('Zoner');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till zon' }));
  fyllZon('a-1', 'Kanalgatan', 'A');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));
  kontrolleraZonfel(
    'Fel: Zonkoden a-1 är ogiltig. Använd bara bokstäver och siffror, utan mellanslag eller andra tecken.',
    'Zonkod', 'a-1', 'Kanalgatan',
  );
  fyllZon('C3', '   ', 'A');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));
  kontrolleraZonfel('Fel: Gatunamn måste fyllas i.', 'Gatunamn', 'C3', '   ');
  fireEvent.change(screen.getByLabelText('Gatunamn'), { target: { value: 'Kanal;gatan' } });
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));
  kontrolleraZonfel('Fel: Gatunamn får inte innehålla semikolon.', 'Gatunamn', 'C3', 'Kanal;gatan');
  fyllZon('a1', 'Kanalgatan', 'A');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));
  kontrolleraZonfel('Fel: Zonkoden A1 finns redan.', 'Zonkod', 'a1', 'Kanalgatan');
});
