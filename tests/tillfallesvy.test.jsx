import { afterEach, expect, test } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import App from '../ui/App.jsx';
import { fyllFordon, fyllZon, oppnaRakneexempel, valjMeny } from './uiTesthjalp.js';
import { datarader, kontrolleraOsparat, radknapp } from './radTesthjalp.js';

afterEach(cleanup);

function fyllFalt(etikett, varde) {
  fireEvent.change(screen.getByLabelText(etikett), { target: { value: varde } });
}

function kontrolleraStatus(status) {
  expect(screen.getByText(status, { exact: true, selector: '[aria-current]' })).toBeVisible();
  for (const namn of [
    'Avsluta tillfälle', 'Registrera betalning', 'Rätta starttid', 'Ändra sluttid', 'Tillbaka',
  ]) {
    expect(screen.getByRole('button', { name: namn, exact: true })).toBeEnabled();
  }
}

test('test_AK6_1_hantera_tillfalle', () => {
  render(<App />);
  valjMeny('Zoner');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till zon' }));
  fyllZon('A1', 'Torggatan', 'A');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));
  valjMeny('Fordon');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till fordon' }));
  fyllFordon('AAA 111', 'Röd Volvo');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));
  valjMeny('Tillfällen');
  fireEvent.click(screen.getByRole('button', { name: 'Starta tillfälle' }));
  expect(screen.getByRole('heading', { name: 'Starta tillfälle' })).toBeVisible();
  expect(screen.getByLabelText('Startdatum')).toHaveAttribute('placeholder', 'ÅÅÅÅ-MM-DD');
  expect(screen.getByLabelText('Starttid')).toHaveAttribute('placeholder', 'HH:MM');
  fyllFalt('Fordon', 'AAA 111');
  const zonLista = screen.getByRole('combobox', { name: 'Zon' });
  expect(zonLista.tagName).toBe('SELECT');
  expect(Array.from(zonLista.options).map((option) => [option.textContent, option.value]))
    .toContainEqual(['A1 Torggatan (A)', 'A1']);
  fyllFalt('Zon', 'A1');
  fyllFalt('Startdatum', '2026-11-24');
  fyllFalt('Starttid', '10:00');
  fireEvent.click(screen.getByRole('button', { name: 'Starta', exact: true }));
  expect(screen.getByRole('status')).toHaveTextContent(
    'Klart: Tillfälle 1 har startats för AAA 111 i zon A1.',
  );
  expect(screen.queryByLabelText('Startdatum')).not.toBeInTheDocument();
  expect(datarader(7)).toEqual([
    ['1', 'AAA 111', 'A1', '2026-11-24 10:00', '–', '–', 'Pågående'],
  ]);
  kontrolleraOsparat(true);
  radknapp('1', 'Välj');
  expect(screen.getByRole('heading', { name: 'Tillfälle 1', exact: true })).toBeVisible();
  expect(screen.getByRole('main')).toHaveTextContent('AAA 111 – Röd Volvo');
  expect(screen.getByRole('main')).toHaveTextContent('A1 Torggatan (A)');
  expect(screen.getByRole('main')).toHaveTextContent('2026-11-24 10:00');
  kontrolleraStatus('Pågående');
  fireEvent.click(screen.getByRole('button', { name: 'Avsluta tillfälle', exact: true }));
  expect(screen.getByRole('heading', { name: 'Avsluta tillfälle 1' })).toBeVisible();
  expect(screen.getByRole('main')).toHaveTextContent('2026-11-24 10:00');
  fyllFalt('Slutdatum', '2026-11-24');
  fyllFalt('Sluttid', '12:00');
  const formular = screen.getByLabelText('Sluttid').closest('form');
  fireEvent.click(within(formular).getByRole('button', { name: 'Avsluta tillfälle', exact: true }));
  expect(screen.getByRole('status')).toHaveTextContent('Klart: Tillfälle 1 har avslutats. Avgift: 40 kr.');
  expect(screen.queryByLabelText('Sluttid')).not.toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Tillfälle 1', exact: true })).toBeVisible();
  expect(screen.getByRole('main')).toHaveTextContent('2026-11-24 12:00');
  expect(screen.getByRole('main')).toHaveTextContent('40 kr');
  kontrolleraStatus('Avslutat');
  fireEvent.click(screen.getByRole('button', { name: 'Registrera betalning', exact: true }));
  const dialog = screen.getByRole('dialog');
  expect(dialog).toHaveTextContent('Registrera betalning för tillfälle 1, AAA 111 i zon A1, 40 kr?');
  expect(within(dialog).getByRole('button', { name: 'Avbryt' })).toHaveFocus();
  expect(within(dialog).getAllByRole('button').map((knapp) => knapp.textContent))
    .toEqual(['Registrera betalning', 'Avbryt']);
  fireEvent.click(within(dialog).getByRole('button', { name: 'Registrera betalning' }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(screen.getByRole('status')).toHaveTextContent('Klart: Betalning har registrerats för tillfälle 1.');
  kontrolleraStatus('Betalt');
  fireEvent.click(screen.getByRole('button', { name: 'Tillbaka' }));
  expect(datarader(7)).toEqual([
    ['1', 'AAA 111', 'A1', '2026-11-24 10:00', '2026-11-24 12:00', '40 kr', 'Betalt'],
  ]);
});

test('test_AK6_1_tillfallen_for_fordon', async () => {
  render(<App />);
  await oppnaRakneexempel();
  valjMeny('Fordon');
  radknapp('AAA 111', 'Tillfällen');
  expect(screen.getByRole('heading', { name: 'Tillfällen för AAA 111 – Röd Volvo' })).toBeVisible();
  expect(within(screen.getByRole('table')).getAllByRole('columnheader')
    .map((cell) => cell.textContent)).toEqual(['Nr', 'Zon', 'Start', 'Slut', 'Avgift', 'Status']);
  const forvantade = [
    ['1', 'A1', '2026-11-24 10:00', '2026-11-24 12:00', '40 kr', 'Betalt'],
    ['5', 'B2', '2026-11-24 13:00', '2026-11-24 17:00', '40 kr', 'Betalt'],
    ['7', 'A1', '2026-11-26 07:30', '–', '–', 'Pågående'],
  ];
  expect(datarader(6)).toEqual(forvantade);
  radknapp('7', 'Välj');
  expect(screen.getByRole('heading', { name: 'Tillfälle 7', exact: true })).toBeVisible();
  kontrolleraStatus('Pågående');
  fireEvent.click(screen.getByRole('button', { name: 'Tillbaka' }));
  expect(screen.getByRole('heading', { name: 'Tillfällen för AAA 111 – Röd Volvo' })).toBeVisible();
  expect(datarader(6)).toEqual(forvantade);
  kontrolleraOsparat(false);
});
