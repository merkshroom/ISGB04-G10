import { afterEach, expect, test } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import App from '../ui/App.jsx';
import { fyllZon, oppnaRakneexempel, valjMeny } from './uiTesthjalp.js';
import {
  bekraftaBorttagning, datarader, kontrolleraDialog, kontrolleraFaltfel,
  kontrolleraLastFalt, kontrolleraListor, kontrolleraOsparat, radknapp,
} from './radTesthjalp.js';

afterEach(cleanup);

test('test_AK6_1_andra_zon', async () => {
  render(<App />);
  await oppnaRakneexempel();
  valjMeny('Zoner');
  const ursprungligaRader = datarader(3);
  radknapp('B2', 'Ändra');
  expect(screen.getByRole('heading', { name: 'Ändra zon' })).toBeVisible();
  kontrolleraLastFalt('Zonkod', 'B2');
  kontrolleraLastFalt('Zontyp', 'B');
  expect(screen.getByLabelText('Gatunamn')).toHaveValue('Pendlarvägen');
  const formular = screen.getByLabelText('Gatunamn').closest('form');
  expect(within(formular).getAllByRole('button').map((knapp) => knapp.textContent))
    .toEqual(['Ändra', 'Avbryt']);
  for (const [varde, text] of [
    ['', 'Fel: Gatunamn måste fyllas i.'],
    ['Pendlar;vägen', 'Fel: Gatunamn får inte innehålla semikolon.'],
  ]) {
    fireEvent.change(screen.getByLabelText('Gatunamn'), { target: { value: varde } });
    fireEvent.click(within(formular).getByRole('button', { name: 'Ändra', exact: true }));
    kontrolleraFaltfel('Gatunamn', varde, text);
    expect(datarader(3)).toEqual(ursprungligaRader);
  }
  fireEvent.click(screen.getByRole('button', { name: 'Avbryt' }));
  expect(screen.queryByLabelText('Gatunamn')).not.toBeInTheDocument();
  expect(datarader(3)).toEqual(ursprungligaRader);
  kontrolleraOsparat(false);
  radknapp('B2', 'Ändra');
  expect(screen.getByLabelText('Gatunamn')).toHaveValue('Pendlarvägen');
  fireEvent.change(screen.getByLabelText('Gatunamn'), { target: { value: 'Stationsvägen' } });
  fireEvent.click(within(screen.getByLabelText('Gatunamn').closest('form'))
    .getByRole('button', { name: 'Ändra', exact: true }));
  expect(screen.getByRole('status')).toHaveTextContent(
    'Klart: Gatunamnet för zon B2 har ändrats till Stationsvägen.',
  );
  expect(screen.queryByLabelText('Gatunamn')).not.toBeInTheDocument();
  expect(datarader(3)).toEqual([
    ['A1', 'Torggatan', 'A'], ['B2', 'Stationsvägen', 'B'], ['BO', 'Strandvägen', 'BOENDE'],
  ]);
  kontrolleraOsparat(true);
});

test('test_AK6_1_ta_bort_zon', async () => {
  render(<App />);
  await oppnaRakneexempel();
  valjMeny('Tillfällen');
  const tillfallen = datarader(7);
  expect(tillfallen).toHaveLength(8);
  valjMeny('Zoner');
  const zoner = datarader(3);
  radknapp('A1', 'Ta bort');
  const dialog = kontrolleraDialog(
    'Ta bort zonen A1 Torggatan (A)? Betalda tillfällen i zonen tas också bort. Det går inte att ångra.',
  );
  fireEvent.click(within(dialog).getByRole('button', { name: 'Avbryt' }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  kontrolleraListor('Zoner', zoner, tillfallen, false);
  for (const kod of ['A1', 'BO']) {
    bekraftaBorttagning(kod);
    expect(screen.getByRole('status')).toHaveTextContent(
      `Fel: Zonen ${kod} kan inte tas bort eftersom den har tillfällen som är Pågående eller Avslutade.`,
    );
    kontrolleraListor('Zoner', zoner, tillfallen, false);
  }
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till zon' }));
  fyllZon('C3', 'Kanalgatan', 'A');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));
  expect(screen.getByRole('status')).toHaveTextContent('Klart: Zonen C3 Kanalgatan (A) har lagts till.');
  radknapp('C3', 'Ta bort');
  const c3Dialog = kontrolleraDialog(
    'Ta bort zonen C3 Kanalgatan (A)? Betalda tillfällen i zonen tas också bort. Det går inte att ångra.',
  );
  fireEvent.click(within(c3Dialog).getByRole('button', { name: 'Ta bort' }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(screen.getByRole('status')).toHaveTextContent(
    'Klart: Zonen C3 har tagits bort. 0 betalda tillfällen togs också bort.',
  );
  kontrolleraListor('Zoner', zoner, tillfallen, true);
});

test('test_AK6_1_zonlista_svensk_ordning', () => {
  render(<App />);
  valjMeny('Zoner');
  for (const [kod, gatunamn, zontyp] of [
    ['Ä1', 'Ängsvägen', 'A'], ['Ö1', 'Örngatan', 'B'], ['Å1', 'Ågatan', 'BOENDE'],
    ['Z1', 'Zinkgatan', 'A'], ['A1', 'Torggatan', 'B'],
  ]) {
    fireEvent.click(screen.getByRole('button', { name: 'Lägg till zon' }));
    fyllZon(kod, gatunamn, zontyp);
    fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));
    expect(screen.getByRole('status')).toHaveTextContent(
      `Klart: Zonen ${kod} ${gatunamn} (${zontyp}) har lagts till.`,
    );
  }
  expect(datarader(3)).toEqual([
    ['A1', 'Torggatan', 'B'], ['Z1', 'Zinkgatan', 'A'], ['Å1', 'Ågatan', 'BOENDE'],
    ['Ä1', 'Ängsvägen', 'A'], ['Ö1', 'Örngatan', 'B'],
  ]);
});
