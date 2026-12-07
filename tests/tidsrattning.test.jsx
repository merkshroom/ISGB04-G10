import { afterEach, expect, test } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import App from '../ui/App.jsx';
import { oppnaRakneexempel, valjMeny } from './uiTesthjalp.js';
import { datarader, kontrolleraFaltfel, kontrolleraOsparat, radknapp } from './radTesthjalp.js';

afterEach(cleanup);

function fyllFalt(etikett, varde) {
  fireEvent.change(screen.getByLabelText(etikett), { target: { value: varde } });
}

function skicka(etikett, knapp) {
  const formular = screen.getByLabelText(etikett).closest('form');
  fireEvent.click(within(formular).getByRole('button', { name: knapp, exact: true }));
}

function valjRattning(nr, knapp) {
  radknapp(String(nr), 'Välj');
  fireEvent.click(screen.getByRole('button', { name: knapp, exact: true }));
}

function kontrolleraDetaljer(start, slut, avgift, status) {
  for (const [etikett, varde] of [['Start', start], ['Slut', slut], ['Avgift', avgift]]) {
    expect(screen.getByText(etikett, { selector: 'dt', exact: true }).nextElementSibling)
      .toHaveTextContent(varde);
  }
  expect(screen.getByText(status, { selector: '[aria-current]', exact: true })).toBeVisible();
}

function kontrolleraIndata(datumetikett, tidsetikett, datum, tid) {
  expect(screen.getByLabelText(datumetikett)).toHaveValue(datum);
  expect(screen.getByLabelText(tidsetikett)).toHaveValue(tid);
  kontrolleraOsparat(false);
}

function tillbakaTillLista(forvantade) {
  fireEvent.click(screen.getByRole('button', { name: 'Avbryt', exact: true }));
  fireEvent.click(screen.getByRole('button', { name: 'Tillbaka', exact: true }));
  expect(datarader(7)).toEqual(forvantade);
  kontrolleraOsparat(false);
}

test('test_AK6_1_ratta_starttid', async () => {
  render(<App />);
  await oppnaRakneexempel();
  valjMeny('Tillfällen');
  valjRattning(7, 'Rätta starttid');
  expect(screen.getByRole('heading', { name: 'Rätta starttid för tillfälle 7' })).toBeVisible();
  kontrolleraIndata('Startdatum', 'Starttid', '2026-11-26', '07:30');
  fyllFalt('Starttid', '07:00');
  fireEvent.click(screen.getByRole('button', { name: 'Avbryt' }));
  expect(screen.queryByLabelText('Starttid')).not.toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Tillfälle 7', exact: true })).toBeVisible();
  kontrolleraDetaljer('2026-11-26 07:30', '–', '–', 'Pågående');
  expect(screen.getByRole('status')).toBeEmptyDOMElement();
  kontrolleraOsparat(false);
  fireEvent.click(screen.getByRole('button', { name: 'Rätta starttid', exact: true }));
  kontrolleraIndata('Startdatum', 'Starttid', '2026-11-26', '07:30');
  fyllFalt('Starttid', '07:15');
  skicka('Starttid', 'Rätta starttid');
  expect(screen.getByRole('status')).toHaveTextContent(
    'Klart: Starttiden för tillfälle 7 har rättats till 2026-11-26 07:15.',
  );
  expect(screen.queryByLabelText('Starttid')).not.toBeInTheDocument();
  kontrolleraDetaljer('2026-11-26 07:15', '–', '–', 'Pågående');
  kontrolleraOsparat(true);
});

test('test_AK6_2_ratta_starttid_nekas', async () => {
  render(<App />);
  await oppnaRakneexempel();
  valjMeny('Tillfällen');
  const ursprungliga = datarader(7);
  valjRattning(3, 'Rätta starttid');
  fyllFalt('Starttid', '22:00');
  skicka('Starttid', 'Rätta starttid');
  expect(screen.getByRole('status')).toHaveTextContent(
    'Fel: Starttiden kan bara rättas för ett Pågående tillfälle. Tillfälle 3 är Avslutat.',
  );
  kontrolleraIndata('Startdatum', 'Starttid', '2026-11-24', '22:00');
  kontrolleraDetaljer('2026-11-24 22:30', '2026-11-25 01:15', '30 kr', 'Avslutat');
  tillbakaTillLista(ursprungliga);
  valjRattning(1, 'Rätta starttid');
  fyllFalt('Starttid', '09:00');
  skicka('Starttid', 'Rätta starttid');
  expect(screen.getByRole('status')).toHaveTextContent('Fel: Tillfälle 1 är Betalt och kan inte ändras.');
  kontrolleraIndata('Startdatum', 'Starttid', '2026-11-24', '09:00');
  kontrolleraDetaljer('2026-11-24 10:00', '2026-11-24 12:00', '40 kr', 'Betalt');
  tillbakaTillLista(ursprungliga);
  valjRattning(7, 'Rätta starttid');
  for (const [datum, tid, falt, text] of [
    ['26/11', '07:30', 'Startdatum',
      'Fel: Ogiltigt datum: "26/11". Ange datum som ÅÅÅÅ-MM-DD, till exempel 2026-11-24.'],
    ['2026-11-26', '7.15', 'Starttid',
      'Fel: Ogiltigt klockslag: "7.15". Ange klockslag som HH:MM, till exempel 09:15.'],
    ['', '07:15', 'Startdatum', 'Fel: Startdatum måste fyllas i.'],
  ]) {
    fyllFalt('Startdatum', datum);
    fyllFalt('Starttid', tid);
    skicka('Starttid', 'Rätta starttid');
    kontrolleraFaltfel(falt, falt === 'Startdatum' ? datum : tid, text);
    kontrolleraIndata('Startdatum', 'Starttid', datum, tid);
    kontrolleraDetaljer('2026-11-26 07:30', '–', '–', 'Pågående');
  }
  tillbakaTillLista(ursprungliga);
});

test('test_AK6_1_andra_sluttid', async () => {
  render(<App />);
  await oppnaRakneexempel();
  valjMeny('Tillfällen');
  valjRattning(3, 'Ändra sluttid');
  expect(screen.getByRole('heading', { name: 'Ändra sluttid för tillfälle 3' })).toBeVisible();
  expect(screen.getByRole('main')).toHaveTextContent('2026-11-24 22:30');
  kontrolleraIndata('Slutdatum', 'Sluttid', '2026-11-25', '01:15');
  fyllFalt('Sluttid', '02:00');
  fireEvent.click(screen.getByRole('button', { name: 'Avbryt' }));
  expect(screen.queryByLabelText('Sluttid')).not.toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Tillfälle 3', exact: true })).toBeVisible();
  kontrolleraDetaljer('2026-11-24 22:30', '2026-11-25 01:15', '30 kr', 'Avslutat');
  expect(screen.getByRole('status')).toBeEmptyDOMElement();
  kontrolleraOsparat(false);
  fireEvent.click(screen.getByRole('button', { name: 'Ändra sluttid', exact: true }));
  kontrolleraIndata('Slutdatum', 'Sluttid', '2026-11-25', '01:15');
  fyllFalt('Sluttid', '03:15');
  skicka('Sluttid', 'Ändra sluttid');
  expect(screen.getByRole('status')).toHaveTextContent(
    'Klart: Sluttiden för tillfälle 3 har ändrats. Ny avgift: 50 kr (tidigare 30 kr).',
  );
  expect(screen.queryByLabelText('Sluttid')).not.toBeInTheDocument();
  kontrolleraDetaljer('2026-11-24 22:30', '2026-11-25 03:15', '50 kr', 'Avslutat');
  kontrolleraOsparat(true);
  fireEvent.click(screen.getByRole('button', { name: 'Tillbaka' }));
  valjRattning(4, 'Ändra sluttid');
  expect(screen.getByLabelText('Sluttid')).toHaveValue('09:00');
  fyllFalt('Slutdatum', '2026-11-25');
  skicka('Sluttid', 'Ändra sluttid');
  expect(screen.getByRole('status')).toHaveTextContent(
    'Klart: Sluttiden för tillfälle 4 har ändrats. Ny avgift: 60 kr (tidigare 90 kr).',
  );
  expect(screen.queryByLabelText('Sluttid')).not.toBeInTheDocument();
  kontrolleraDetaljer('2026-11-24 18:00', '2026-11-25 09:00', '60 kr', 'Avslutat');
  kontrolleraOsparat(true);
});

test('test_AK6_2_andra_sluttid_nekas', async () => {
  render(<App />);
  await oppnaRakneexempel();
  valjMeny('Tillfällen');
  const ursprungliga = datarader(7);
  valjRattning(7, 'Ändra sluttid');
  expect(screen.getByLabelText('Slutdatum')).toHaveValue('');
  expect(screen.getByLabelText('Sluttid')).toHaveValue('');
  fyllFalt('Slutdatum', '2026-11-26');
  fyllFalt('Sluttid', '10:00');
  skicka('Sluttid', 'Ändra sluttid');
  expect(screen.getByRole('status')).toHaveTextContent(
    'Fel: Sluttiden kan bara ändras för ett Avslutat tillfälle. Tillfälle 7 är Pågående. Välj Avsluta tillfälle.',
  );
  kontrolleraIndata('Slutdatum', 'Sluttid', '2026-11-26', '10:00');
  kontrolleraDetaljer('2026-11-26 07:30', '–', '–', 'Pågående');
  tillbakaTillLista(ursprungliga);
  valjRattning(8, 'Ändra sluttid');
  fyllFalt('Sluttid', '09:00');
  skicka('Sluttid', 'Ändra sluttid');
  expect(screen.getByRole('status')).toHaveTextContent('Fel: Tillfälle 8 är Betalt och kan inte ändras.');
  kontrolleraIndata('Slutdatum', 'Sluttid', '2026-11-24', '09:00');
  kontrolleraDetaljer('2026-11-24 07:00', '2026-11-24 08:10', '30 kr', 'Betalt');
  tillbakaTillLista(ursprungliga);
  valjRattning(3, 'Ändra sluttid');
  fyllFalt('Slutdatum', '2026-11-24');
  fyllFalt('Sluttid', '22:00');
  skicka('Sluttid', 'Ändra sluttid');
  kontrolleraFaltfel('Sluttid', '22:00',
    'Fel: Sluttiden får inte ligga före starttiden (2026-11-24 22:30).');
  kontrolleraIndata('Slutdatum', 'Sluttid', '2026-11-24', '22:00');
  kontrolleraDetaljer('2026-11-24 22:30', '2026-11-25 01:15', '30 kr', 'Avslutat');
  fyllFalt('Sluttid', '01:15');
  fyllFalt('Slutdatum', '');
  skicka('Sluttid', 'Ändra sluttid');
  kontrolleraFaltfel('Slutdatum', '', 'Fel: Slutdatum måste fyllas i.');
  kontrolleraIndata('Slutdatum', 'Sluttid', '', '01:15');
  kontrolleraDetaljer('2026-11-24 22:30', '2026-11-25 01:15', '30 kr', 'Avslutat');
  tillbakaTillLista(ursprungliga);
});
