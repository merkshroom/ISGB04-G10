import { afterEach, expect, test } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import App from '../ui/App.jsx';
import { oppnaRakneexempel, tabellrader, valjMeny } from './uiTesthjalp.js';
import { kontrolleraOsparat } from './radTesthjalp.js';

afterEach(cleanup);

test('test_AK8_1_obetalda_avgifter_i_granssnittet', async () => {
  render(<App />);
  await oppnaRakneexempel();
  valjMeny('Tillfällen');
  const ursprungligaTillfallen = tabellrader();
  expect(ursprungligaTillfallen).toHaveLength(8);
  fireEvent.click(screen.getByRole('button', { name: 'Visa obetalda avgifter', exact: true }));
  expect(screen.getByRole('heading', { name: 'Obetalda avgifter', exact: true })).toBeVisible();
  expect(within(screen.getByRole('table')).getAllByRole('columnheader')
    .map((cell) => cell.textContent)).toEqual(['Fordon', 'Tillfällen', 'Summa']);
  expect(tabellrader()).toEqual([
    ['DDD 444', '4', '90 kr'],
    ['CCC 333', '3, 6', '60 kr'],
  ]);
  expect(screen.queryByRole('cell', { name: 'AAA 111', exact: true })).not.toBeInTheDocument();
  expect(screen.queryByRole('cell', { name: 'BBB 222', exact: true })).not.toBeInTheDocument();
  expect(within(screen.getByRole('navigation')).getAllByRole('button')
    .map((knapp) => knapp.textContent)).toEqual([
    'Start', 'Zoner', 'Fordon', 'Tillfällen', 'Dygnsrapport', 'Spara', 'Öppna', 'Avsluta',
  ]);
  fireEvent.click(screen.getByRole('button', { name: 'Tillbaka', exact: true }));
  expect(screen.getByRole('heading', { name: 'Tillfällen', exact: true })).toBeVisible();
  expect(tabellrader()).toEqual(ursprungligaTillfallen);
  kontrolleraOsparat(false);
});

test('test_AK8_1_obetalda_avgifter_tom_lista', () => {
  render(<App />);
  valjMeny('Tillfällen');
  fireEvent.click(screen.getByRole('button', { name: 'Visa obetalda avgifter', exact: true }));
  expect(screen.getByRole('heading', { name: 'Obetalda avgifter', exact: true })).toBeVisible();
  expect(screen.getByText('Inga obetalda avgifter.')).toBeVisible();
  expect(screen.getByRole('status')).not.toHaveTextContent(/^Fel:/);
  fireEvent.click(screen.getByRole('button', { name: 'Tillbaka', exact: true }));
  expect(screen.getByRole('heading', { name: 'Tillfällen', exact: true })).toBeVisible();
  expect(screen.getByText('Inga tillfällen finns. Välj Starta tillfälle.')).toBeVisible();
  kontrolleraOsparat(false);
});
