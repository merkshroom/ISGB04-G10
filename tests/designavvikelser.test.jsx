import { afterEach, expect, test } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import App from '../ui/App.jsx';
import { fyllFordon, fyllZon, oppnaRakneexempel, tabellrader, valjMeny } from './uiTesthjalp.js';
import { kontrolleraFaltfel, kontrolleraOsparat, radknapp } from './radTesthjalp.js';

afterEach(cleanup);

function fyllFalt(etikett, varde) {
  fireEvent.change(screen.getByLabelText(etikett), { target: { value: varde } });
}

function oppnaV17() {
  valjMeny('Tillfällen');
  fireEvent.click(screen.getByRole('button', { name: 'Visa tillfällen för ett fordon', exact: true }));
}

function visaFordon(regnr) {
  fyllFalt('Registreringsnummer', regnr);
  fireEvent.click(screen.getByRole('button', { name: 'Visa', exact: true }));
}

function cccRader() {
  return [
    ['8', 'A1', '2026-11-24 07:00', '2026-11-24 08:10', '30 kr', 'Betalt'],
    ['3', 'B2', '2026-11-24 22:30', '2026-11-25 01:15', '30 kr', 'Avslutat'],
    ['6', 'BO', '2026-11-25 23:00', '2026-11-26 00:00', '30 kr', 'Avslutat'],
  ];
}

function fordonsforslag() {
  return ['AAA 111 – Röd Volvo', 'BBB 222 – Vit Saab', 'CCC 333 – Röd kombi', 'DDD 444 – Blå skåpbil'];
}

function forslag(etikett) {
  const falt = screen.getByLabelText(etikett);
  expect(falt.tagName).toBe('INPUT');
  expect(falt.readOnly || falt.disabled).toBe(false);
  const lista = document.getElementById(falt.getAttribute('list') ?? falt.getAttribute('aria-controls'));
  expect(lista).not.toBeNull();
  return Array.from(lista.querySelectorAll('option, [role="option"]'))
    .map((option) => option.label || option.textContent || option.value);
}

function vallista(etikett) {
  const falt = screen.getByRole('combobox', { name: etikett });
  expect(falt.tagName).toBe('SELECT');
  return Array.from(falt.options).map((option) => [option.textContent, option.value]);
}

function v11Fordonslista() {
  const falt = screen.getByRole('combobox', { name: 'Fordon' });
  expect(falt.tagName).toBe('INPUT');
  fireEvent.focus(falt);
  return within(screen.getByRole('listbox')).getAllByRole('option')
    .map((alternativ) => alternativ.textContent);
}

function kontrolleraTomFordonsvy(regnr) {
  expect(screen.getByRole('heading', { name: 'Tillfällen för EEE 555 – Grön Saab', exact: true })).toBeVisible();
  expect(screen.getByText('Fordonet EEE 555 har inga tillfällen.', { exact: true })).toBeVisible();
  expect(screen.getByLabelText('Registreringsnummer')).toHaveValue(regnr);
  expect(screen.queryByRole('table')).not.toBeInTheDocument();
  expect(screen.getByRole('status')).not.toHaveTextContent(/^Fel:/);
}

test('test_AK6_1_V10_visa_tillfallen_for_ett_fordon', async () => {
  render(<App />);
  await oppnaRakneexempel();
  valjMeny('Tillfällen');
  expect(within(screen.getByRole('main')).getAllByRole('button')
    .map((knapp) => knapp.textContent).filter((text) => text !== 'Välj')).toEqual([
    'Starta tillfälle', 'Visa tillfällen för ett fordon', 'Visa obetalda avgifter',
  ]);
  fireEvent.click(screen.getByRole('button', { name: 'Visa tillfällen för ett fordon', exact: true }));
  expect(screen.getByRole('heading', { name: 'Tillfällen för ett fordon', exact: true })).toBeVisible();
  expect(screen.getByLabelText('Registreringsnummer')).toHaveValue('');
  expect(screen.getByRole('button', { name: 'Visa', exact: true })).toBeVisible();
  expect(screen.queryByRole('table')).not.toBeInTheDocument();
  expect(screen.queryByText(/^Fordonet .* har inga tillfällen\.$/)).not.toBeInTheDocument();
});

test('test_AK6_1_V17_visa_registreringsnummer', async () => {
  render(<App />);
  await oppnaRakneexempel();
  oppnaV17();
  visaFordon('ccc 333');
  expect(screen.getByRole('heading', { name: 'Tillfällen för CCC 333 – Röd kombi', exact: true })).toBeVisible();
  expect(screen.getByRole('status')).not.toHaveTextContent(/^Fel:/);
  expect(within(screen.getByRole('table')).getAllByRole('columnheader').map((cell) => cell.textContent))
    .toEqual(['Nr', 'Zon', 'Start', 'Slut', 'Avgift', 'Status']);
  expect(tabellrader()).toEqual(cccRader());
  radknapp('3', 'Välj');
  expect(screen.getByRole('heading', { name: 'Tillfälle 3', exact: true })).toBeVisible();
});

test('test_AK6_2_V17_fel_registreringsnummer', async () => {
  render(<App />);
  await oppnaRakneexempel();
  valjMeny('Tillfällen');
  const ursprungliga = tabellrader();
  for (const [regnr, text] of [
    ['', 'Fel: Registreringsnummer måste fyllas i.'],
    ['ABC 12D', 'Fel: Ogiltigt registreringsnummer: "ABC 12D". Ange tre bokstäver följda av tre siffror, till exempel AAA 111.'],
    ['EEE 555', 'Fel: Fordonet EEE 555 finns inte. Lägg till det under Fordon först.'],
  ]) {
    oppnaV17();
    visaFordon('AAA 111');
    expect(screen.getByRole('table')).toBeVisible();
    visaFordon(regnr);
    kontrolleraFaltfel('Registreringsnummer', regnr, text);
    expect(screen.getByRole('heading', { name: 'Tillfällen för ett fordon', exact: true })).toBeVisible();
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
    valjMeny('Tillfällen');
    expect(tabellrader()).toEqual(ursprungliga);
    kontrolleraOsparat(false);
  }
});

test('test_AK6_1_V17_T17_inga_tillfallen', async () => {
  render(<App />);
  await oppnaRakneexempel();
  valjMeny('Fordon');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till fordon' }));
  fyllFordon('EEE 555', 'Grön Saab');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));
  expect(screen.getByRole('status')).toHaveTextContent('Klart: Fordonet EEE 555 har lagts till.');
  oppnaV17();
  visaFordon('EEE 555');
  kontrolleraTomFordonsvy('EEE 555');
  valjMeny('Fordon');
  radknapp('EEE 555', 'Tillfällen');
  kontrolleraTomFordonsvy('EEE 555');
});

test('test_AK6_1_V17_fran_V6_forifyllt', async () => {
  render(<App />);
  await oppnaRakneexempel();
  valjMeny('Fordon');
  radknapp('AAA 111', 'Tillfällen');
  expect(screen.getByLabelText('Registreringsnummer')).toHaveValue('AAA 111');
  expect(screen.getByRole('button', { name: 'Visa', exact: true })).toBeVisible();
  expect(screen.getByRole('heading', { name: 'Tillfällen för AAA 111 – Röd Volvo', exact: true })).toBeVisible();
  expect(tabellrader().map((rad) => rad[0])).toEqual(['1', '5', '7']);
  expect(tabellrader().find((rad) => rad[0] === '7').slice(3)).toEqual(['–', '–', 'Pågående']);
  visaFordon('CCC 333');
  expect(screen.getByRole('heading', { name: 'Tillfällen för CCC 333 – Röd kombi', exact: true })).toBeVisible();
  expect(tabellrader()).toEqual(cccRader());
});

test('test_AK6_1_forslagslistor_fordon_och_zon', async () => {
  render(<App />);
  await oppnaRakneexempel();
  const zoner = [
    ['Välj zon', ''], ['A1 Torggatan (A)', 'A1'], ['B2 Pendlarvägen (B)', 'B2'],
    ['BO Strandvägen (BOENDE)', 'BO'],
  ];
  valjMeny('Tillfällen');
  fireEvent.click(screen.getByRole('button', { name: 'Starta tillfälle' }));
  expect(v11Fordonslista()).toEqual(fordonsforslag());
  expect(vallista('Zon')).toEqual(zoner);
  fireEvent.click(screen.getByRole('button', { name: 'Avbryt', exact: true }));
  fireEvent.click(screen.getByRole('button', { name: 'Visa tillfällen för ett fordon', exact: true }));
  expect(forslag('Registreringsnummer')).toEqual(fordonsforslag());

  valjMeny('Fordon');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till fordon' }));
  fyllFordon('EEE 555', 'Grön Saab');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));
  valjMeny('Zoner');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till zon' }));
  fyllZon('L1', 'Laddgatan', 'LADD');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));

  valjMeny('Tillfällen');
  fireEvent.click(screen.getByRole('button', { name: 'Starta tillfälle' }));
  expect(v11Fordonslista()).toEqual([...fordonsforslag(), 'EEE 555 – Grön Saab']);
  expect(vallista('Zon')).toEqual([...zoner, ['L1 Laddgatan (LADD)', 'L1']]);
  fireEvent.change(screen.getByLabelText('Fordon'), { target: { value: 'EEE 555' } });
  fireEvent.change(screen.getByLabelText('Zon'), { target: { value: 'L1' } });
  expect(screen.getByLabelText('Fordon')).toHaveValue('EEE 555');
  expect(screen.getByLabelText('Zon')).toHaveValue('L1');
  fireEvent.click(screen.getByRole('button', { name: 'Avbryt', exact: true }));
  fireEvent.click(screen.getByRole('button', { name: 'Visa tillfällen för ett fordon', exact: true }));
  expect(forslag('Registreringsnummer')).toEqual([...fordonsforslag(), 'EEE 555 – Grön Saab']);
});
