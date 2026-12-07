import { afterEach, expect, test } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import App from '../ui/App.jsx';
import { oppnaRakneexempel, valjMeny } from './uiTesthjalp.js';
import { datarader, kontrolleraFaltfel, kontrolleraOsparat, radknapp } from './radTesthjalp.js';

afterEach(cleanup);

function fyllFalt(etikett, varde) {
  fireEvent.change(screen.getByLabelText(etikett), { target: { value: varde } });
}

function kontrolleraStartformular(fordon, zon) {
  expect(screen.getByLabelText('Fordon')).toHaveValue(fordon);
  expect(screen.getByLabelText('Zon')).toHaveValue(zon);
  expect(screen.getByLabelText('Startdatum')).toHaveValue('2026-11-26');
  expect(screen.getByLabelText('Starttid')).toHaveValue('10:00');
}

test('test_AK6_2_fel_i_granssnittet', async () => {
  render(<App />);
  await oppnaRakneexempel();
  valjMeny('Tillfällen');
  const ursprungligaTillfallen = datarader(7);
  expect(ursprungligaTillfallen).toHaveLength(8);
  fireEvent.click(screen.getByRole('button', { name: 'Starta tillfälle' }));
  expect(screen.getByLabelText('Fordon').tagName).toBe('SELECT');
  expect(screen.getByLabelText('Zon').tagName).toBe('SELECT');
  fyllFalt('Fordon', '');
  fyllFalt('Zon', 'A1');
  fyllFalt('Startdatum', '2026-11-26');
  fyllFalt('Starttid', '10:00');
  fireEvent.click(screen.getByRole('button', { name: 'Starta', exact: true }));
  kontrolleraFaltfel('Fordon', '', 'Fel: Fordon måste fyllas i.');
  kontrolleraStartformular('', 'A1');
  expect(datarader(7)).toEqual(ursprungligaTillfallen);
  fyllFalt('Fordon', 'BBB 222');
  fyllFalt('Zon', '');
  fireEvent.click(screen.getByRole('button', { name: 'Starta', exact: true }));
  kontrolleraFaltfel('Zon', '', 'Fel: Zon måste fyllas i.');
  kontrolleraStartformular('BBB 222', '');
  expect(datarader(7)).toEqual(ursprungligaTillfallen);
  fireEvent.click(screen.getByRole('button', { name: 'Avbryt' }));
  expect(screen.queryByLabelText('Startdatum')).not.toBeInTheDocument();
  radknapp('7', 'Välj');
  fireEvent.click(screen.getByRole('button', { name: 'Avsluta tillfälle', exact: true }));
  fyllFalt('Slutdatum', '2026-11-26');
  fyllFalt('Sluttid', '07:00');
  fireEvent.click(within(screen.getByLabelText('Sluttid').closest('form'))
    .getByRole('button', { name: 'Avsluta tillfälle', exact: true }));
  kontrolleraFaltfel('Sluttid', '07:00',
    'Fel: Sluttiden får inte ligga före starttiden (2026-11-26 07:30).');
  expect(screen.getByLabelText('Slutdatum')).toHaveValue('2026-11-26');
  expect(screen.getByRole('heading', { name: 'Avsluta tillfälle 7' })).toBeVisible();
  valjMeny('Tillfällen');
  expect(datarader(7)).toEqual(ursprungligaTillfallen);
  expect(datarader(7).find((rad) => rad[0] === '7')).toEqual([
    '7', 'AAA 111', 'A1', '2026-11-26 07:30', '–', '–', 'Pågående',
  ]);
  valjMeny('Start');
  expect(screen.getByRole('heading', { name: 'Start', exact: true })).toBeVisible();
  expect(screen.getByText('I minnet finns 3 zoner, 4 fordon och 8 tillfällen.')).toBeVisible();
  kontrolleraOsparat(false);
});
