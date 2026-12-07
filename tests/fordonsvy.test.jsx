import { afterEach, expect, test } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import App from '../ui/App.jsx';
import { fyllFordon, fyllZon, oppnaRakneexempel, tabellrader, valjMeny } from './uiTesthjalp.js';

afterEach(cleanup);

function kontrolleraFordonsfel(text, falt, regnr, beskrivning) {
  expect(screen.getByRole('status')).toHaveTextContent(text);
  expect(screen.getByLabelText(falt)).toHaveAttribute('aria-invalid', 'true');
  expect(screen.getByLabelText(falt)).toHaveFocus();
  expect(screen.getByLabelText('Registreringsnummer')).toHaveValue(regnr);
  expect(screen.getByLabelText('Beskrivning')).toHaveValue(beskrivning);
  expect(tabellrader()).toEqual([
    ['AAA 111', 'Röd Volvo', 'Övrig'], ['BBB 222', 'Vit Saab', 'Övrig'],
    ['CCC 333', 'Röd kombi', 'Övrig'], ['DDD 444', 'Blå skåpbil', 'Övrig'],
  ]);
  expect(screen.queryByText('● Osparade ändringar')).not.toBeInTheDocument();
}

test('test_AK6_1_lagg_till_fordon', () => {
  render(<App />);
  valjMeny('Fordon');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till fordon' }));
  expect(screen.getByPlaceholderText('AAA 111')).toBe(screen.getByLabelText('Registreringsnummer'));
  expect(screen.getByLabelText('Miljöklass')).toHaveValue('Övrig');
  fyllFordon('aaa111', 'Röd Volvo');
  fireEvent.click(screen.getByRole('button', { name: 'Avbryt' }));
  expect(screen.queryByLabelText('Registreringsnummer')).not.toBeInTheDocument();
  expect(screen.getByText('Inga fordon finns. Välj Lägg till fordon.')).toBeVisible();
  expect(screen.getByRole('status')).toBeEmptyDOMElement();
  expect(screen.queryByText('● Osparade ändringar')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till fordon' }));
  fyllFordon('aaa111', 'Röd Volvo');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));
  expect(screen.getByRole('status')).toHaveTextContent('Klart: Fordonet AAA 111 har lagts till.');
  expect(screen.queryByLabelText('Registreringsnummer')).not.toBeInTheDocument();
  expect(within(screen.getByRole('table')).getAllByRole('columnheader').map((cell) => cell.textContent))
    .toEqual(['Registreringsnummer', 'Beskrivning', 'Miljöklass']);
  expect(tabellrader()).toEqual([['AAA 111', 'Röd Volvo', 'Övrig']]);
  expect(screen.getByText('● Osparade ändringar')).toBeVisible();
});

test('test_AK6_2_fel_lagg_till_fordon', async () => {
  render(<App />);
  await oppnaRakneexempel();
  valjMeny('Fordon');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till fordon' }));
  fyllFordon('ABC 12D', 'Grön Saab');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));
  kontrolleraFordonsfel(
    'Fel: Ogiltigt registreringsnummer: "ABC 12D". Ange tre bokstäver följda av tre siffror, till exempel AAA 111.',
    'Registreringsnummer', 'ABC 12D', 'Grön Saab',
  );
  fireEvent.change(screen.getByLabelText('Registreringsnummer'), { target: { value: 'aaa111' } });
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));
  kontrolleraFordonsfel('Fel: Fordonet AAA 111 finns redan.', 'Registreringsnummer', 'aaa111', 'Grön Saab');
  fyllFordon('EEE 555', '');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));
  kontrolleraFordonsfel('Fel: Beskrivning måste fyllas i.', 'Beskrivning', 'EEE 555', '');
  fireEvent.change(screen.getByLabelText('Beskrivning'), { target: { value: 'Grön;Saab' } });
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));
  kontrolleraFordonsfel('Fel: Beskrivning får inte innehålla semikolon.', 'Beskrivning', 'EEE 555', 'Grön;Saab');
});

test('test_AK6_1_tom_fordonslista_och_sortering', () => {
  render(<App />);
  valjMeny('Fordon');
  expect(screen.getByText('Inga fordon finns. Välj Lägg till fordon.')).toBeVisible();
  for (const [regnr, beskrivning] of [
    ['CCC 333', 'Röd kombi'], ['BBB 222', 'Vit Saab'], ['AAA 111', 'Röd Volvo'],
  ]) {
    fireEvent.click(screen.getByRole('button', { name: 'Lägg till fordon' }));
    fyllFordon(regnr, beskrivning);
    fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));
  }
  expect(tabellrader()).toEqual([
    ['AAA 111', 'Röd Volvo', 'Övrig'], ['BBB 222', 'Vit Saab', 'Övrig'], ['CCC 333', 'Röd kombi', 'Övrig'],
  ]);
  expect(screen.queryByText('Inga fordon finns. Välj Lägg till fordon.')).not.toBeInTheDocument();
  valjMeny('Zoner');
  for (const [kod, gatunamn, zontyp] of [
    ['BO', 'Strandvägen', 'BOENDE'], ['B2', 'Pendlarvägen', 'B'], ['A1', 'Torggatan', 'A'],
  ]) {
    fireEvent.click(screen.getByRole('button', { name: 'Lägg till zon' }));
    fyllZon(kod, gatunamn, zontyp);
    fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));
    if (kod === 'BO') {
      expect(screen.getByRole('status')).toHaveTextContent('Klart: Zonen BO Strandvägen (BOENDE) har lagts till.');
    }
  }
  expect(tabellrader()).toEqual([
    ['A1', 'Torggatan', 'A'], ['B2', 'Pendlarvägen', 'B'], ['BO', 'Strandvägen', 'BOENDE'],
  ]);
});
