import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import App from '../ui/App.jsx';
import { Parkeringssystem } from '../logic/Parkeringssystem.js';
import { Regelfel } from '../model/Regelfel.js';
import { fyllFordon, fyllZon, oppnaRakneexempel, valjMeny } from './uiTesthjalp.js';
import { kontrolleraFaltfel, kontrolleraOsparat, datarader } from './radTesthjalp.js';

afterEach(cleanup);

function fyllFalt(etikett, varde) {
  fireEvent.change(screen.getByLabelText(etikett), { target: { value: varde } });
}

function startaFormular() {
  fireEvent.click(screen.getByRole('button', { name: 'Starta tillfälle' }));
}

function zonvallista() {
  const falt = screen.getByRole('combobox', { name: 'Zon' });
  expect(falt.tagName).toBe('SELECT');
  return {
    falt,
    alternativ: Array.from(falt.options).map((option) => [option.textContent, option.value]),
  };
}

function listtexter() {
  return within(screen.getByRole('listbox')).getAllByRole('option')
    .map((alternativ) => alternativ.textContent);
}

function fordonsalternativ() {
  const falt = screen.getByRole('combobox', { name: 'Fordon' });
  fireEvent.focus(falt);
  return listtexter();
}

test('test_AK6_1_V11_vallistor_fordon_och_zon', async () => {
  render(<App />);
  await oppnaRakneexempel();
  valjMeny('Tillfällen');
  startaFormular();

  const fordon = screen.getByRole('combobox', { name: 'Fordon' });
  expect(fordon.tagName).toBe('INPUT');
  expect(fordon).toHaveValue('');
  expect(screen.queryByText('Välj fordon')).not.toBeInTheDocument();
  expect(fordonsalternativ()).toEqual([
    'AAA 111 – Röd Volvo', 'BBB 222 – Vit Saab', 'CCC 333 – Röd kombi', 'DDD 444 – Blå skåpbil',
  ]);
  const zon = zonvallista();
  expect(zon.alternativ).toEqual([
    ['Välj zon', ''], ['A1 Torggatan (A)', 'A1'], ['B2 Pendlarvägen (B)', 'B2'],
    ['BO Strandvägen (BOENDE)', 'BO'],
  ]);
  expect(zon.falt).toHaveValue('');

  fyllFalt('Startdatum', '2026-11-27');
  fyllFalt('Starttid', '10:00');
  fireEvent.click(screen.getByRole('button', { name: 'Starta', exact: true }));
  kontrolleraFaltfel('Fordon', '', 'Fel: Fordon måste fyllas i.');
  expect(datarader(7)).toHaveLength(8);
  fyllFalt('Fordon', 'BBB 222');
  fireEvent.click(screen.getByRole('button', { name: 'Starta', exact: true }));
  kontrolleraFaltfel('Zon', '', 'Fel: Zon måste fyllas i.');
  expect(screen.getByLabelText('Fordon')).toHaveValue('BBB 222');
  expect(datarader(7)).toHaveLength(8);

  fireEvent.click(screen.getByRole('button', { name: 'Avbryt', exact: true }));
  valjMeny('Fordon');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till fordon' }));
  fyllFordon('EEE 555', 'Grön Saab');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));
  valjMeny('Zoner');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till zon' }));
  fyllZon('L1', 'Laddgatan', 'LADD');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));

  valjMeny('Tillfällen');
  startaFormular();
  expect(screen.getByLabelText('Fordon')).toHaveValue('');
  expect(fordonsalternativ().at(-1)).toBe('EEE 555 – Grön Saab');
  expect(zonvallista().alternativ.at(-1)).toEqual(['L1 Laddgatan (LADD)', 'L1']);
  fyllFalt('Fordon', 'EEE 555');
  fyllFalt('Zon', 'L1');
  expect(screen.getByLabelText('Fordon')).toHaveValue('EEE 555');
  expect(screen.getByLabelText('Zon')).toHaveValue('L1');
  fyllFalt('Startdatum', '2026-11-27');
  fyllFalt('Starttid', '10:00');
  fireEvent.click(screen.getByRole('button', { name: 'Starta', exact: true }));
  expect(screen.getByRole('status')).toHaveTextContent(
    'Klart: Tillfälle 9 har startats för EEE 555 i zon L1.',
  );
  expect(datarader(7)).toHaveLength(9);
  kontrolleraOsparat(true);

  startaFormular();
  fyllFalt('Fordon', 'BBB 222');
  fyllFalt('Zon', 'A1');
  fyllFalt('Startdatum', '2026-11-27');
  fyllFalt('Starttid', '11:00');
  const tillfallenForeFel = datarader(7);
  const starta = vi.spyOn(Parkeringssystem.prototype, 'starta').mockImplementation(() => {
    throw new Regelfel('F03', { zonkod: 'A9' }, 'Zonen A9 finns inte.');
  });
  try {
    fireEvent.click(screen.getByRole('button', { name: 'Starta', exact: true }));
    expect(screen.getByRole('status')).toHaveTextContent(
      'Fel: Zonen A9 finns inte. Välj en zon i listan eller lägg till den under Zoner.',
    );
    expect(screen.getByLabelText('Zon')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText('Zon')).toHaveFocus();
    expect(datarader(7)).toEqual(tillfallenForeFel);
    expect(datarader(7)).toHaveLength(9);
    expect(screen.getByLabelText('Fordon')).toHaveValue('BBB 222');
    kontrolleraOsparat(true);
  } finally {
    starta.mockRestore();
  }
});

test('test_AK6_1_V11_sokbart_fordonsfalt', async () => {
  const allaFordon = [
    'AAA 111 – Röd Volvo', 'BBB 222 – Vit Saab', 'CCC 333 – Röd kombi', 'DDD 444 – Blå skåpbil',
  ];
  const kontrolleraStangdLista = () => {
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'Fordon' })).toHaveAttribute('aria-expanded', 'false');
  };
  const kontrolleraFormularetKvar = () => {
    expect(screen.getByRole('heading', { name: 'Starta tillfälle' })).toBeVisible();
    expect(datarader(7)).toHaveLength(8);
  };
  render(<App />);
  await oppnaRakneexempel();
  valjMeny('Tillfällen');

  // a) Tomt fält visar alla fordon.
  startaFormular();
  const falt = screen.getByRole('combobox', { name: 'Fordon' });
  expect(falt.tagName).toBe('INPUT');
  expect(fordonsalternativ()).toEqual(allaFordon);
  expect(falt).toHaveAttribute('aria-expanded', 'true');
  expect(falt).toHaveAttribute('aria-controls', screen.getByRole('listbox').id);

  // b) Filtrering utan hänsyn till stora och små bokstäver.
  fyllFalt('Fordon', 'ccc');
  expect(listtexter()).toEqual(['CCC 333 – Röd kombi']);

  // c) Val med musen.
  fireEvent.click(screen.getByRole('option', { name: 'CCC 333 – Röd kombi' }));
  expect(falt).toHaveValue('CCC 333');
  kontrolleraStangdLista();

  // d) Val med tangentbordet. jsdom skickar inte formuläret vid Enter, så att
  // webbläsarens standardåtgärd är stoppad (false) kontrolleras direkt.
  fyllFalt('Fordon', '');
  fireEvent.click(falt);
  expect(listtexter()).toEqual(allaFordon);
  fireEvent.keyDown(falt, { key: 'ArrowDown' });
  expect(falt).toHaveAttribute('aria-activedescendant',
    screen.getByRole('option', { name: 'AAA 111 – Röd Volvo' }).id);
  expect(fireEvent.keyDown(falt, { key: 'Enter' })).toBe(false);
  expect(falt).toHaveValue('AAA 111');
  kontrolleraStangdLista();
  kontrolleraFormularetKvar();
  expect(screen.getByRole('status')).not.toHaveTextContent('Fel:');
  kontrolleraOsparat(false);

  // e) Escape stänger bara listan.
  fyllFalt('Fordon', '');
  fyllFalt('Fordon', 'a');
  expect(listtexter()).toEqual(['AAA 111 – Röd Volvo']);
  fireEvent.keyDown(falt, { key: 'Escape' });
  kontrolleraStangdLista();
  kontrolleraFormularetKvar();
  expect(falt).toHaveValue('a');

  // f) Inga träffar.
  fyllFalt('Fordon', 'xyz');
  kontrolleraStangdLista();

  // g) Fritext: fordonet finns inte (F01).
  fyllFalt('Fordon', 'EEE 555');
  fyllFalt('Zon', 'A1');
  fyllFalt('Startdatum', '2026-11-27');
  fyllFalt('Starttid', '10:00');
  fireEvent.click(screen.getByRole('button', { name: 'Starta', exact: true }));
  kontrolleraFaltfel('Fordon', 'EEE 555',
    'Fel: Fordonet EEE 555 finns inte. Lägg till det under Fordon först.');
  kontrolleraFormularetKvar();

  // h) Fritext: ogiltigt registreringsnummer (F07).
  fyllFalt('Fordon', 'ABC 12D');
  fireEvent.click(screen.getByRole('button', { name: 'Starta', exact: true }));
  kontrolleraFaltfel('Fordon', 'ABC 12D',
    'Fel: Ogiltigt registreringsnummer: "ABC 12D". Ange tre bokstäver följda av tre siffror, till exempel AAA 111.');
  kontrolleraFormularetKvar();

  // i) Ett nytt fordon syns sist i listan.
  fireEvent.click(screen.getByRole('button', { name: 'Avbryt', exact: true }));
  valjMeny('Fordon');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till fordon' }));
  fyllFordon('EEE 555', 'Grön Saab');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));
  valjMeny('Tillfällen');
  startaFormular();
  expect(fordonsalternativ()).toEqual([...allaFordon, 'EEE 555 – Grön Saab']);

  // j) Enter i en öppen lista utan markerat fordon skickar formuläret.
  fyllFalt('Zon', 'A1');
  fyllFalt('Startdatum', '2026-11-27');
  fyllFalt('Starttid', '10:00');
  const nyttFalt = screen.getByRole('combobox', { name: 'Fordon' });
  fireEvent.click(nyttFalt);
  fyllFalt('Fordon', 'EEE 555');
  expect(listtexter()).toEqual(['EEE 555 – Grön Saab']);
  expect(nyttFalt).not.toHaveAttribute('aria-activedescendant');
  fireEvent.keyDown(nyttFalt, { key: 'Enter' });
  expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  expect(screen.getByRole('status')).toHaveTextContent(
    'Klart: Tillfälle 9 har startats för EEE 555 i zon A1.',
  );
  expect(screen.getByRole('status')).not.toHaveTextContent('Fel:');
  expect(screen.queryByRole('heading', { name: 'Starta tillfälle' })).not.toBeInTheDocument();
  expect(datarader(7)).toHaveLength(9);
  expect(datarader(7).find((rad) => rad[0] === '9')).toEqual([
    '9', 'EEE 555', 'A1', '2026-11-27 10:00', '–', '–', 'Pågående',
  ]);
});
