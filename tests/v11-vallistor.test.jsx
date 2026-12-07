import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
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

function vallista(etikett) {
  const falt = screen.getByRole('combobox', { name: etikett });
  expect(falt.tagName).toBe('SELECT');
  return {
    falt,
    alternativ: Array.from(falt.options).map((option) => [option.textContent, option.value]),
  };
}

test('test_AK6_1_V11_vallistor_fordon_och_zon', async () => {
  render(<App />);
  await oppnaRakneexempel();
  valjMeny('Tillfällen');
  startaFormular();

  const fordon = vallista('Fordon');
  expect(fordon.alternativ).toEqual([
    ['Välj fordon', ''], ['AAA 111 – Röd Volvo', 'AAA 111'], ['BBB 222 – Vit Saab', 'BBB 222'],
    ['CCC 333 – Röd kombi', 'CCC 333'], ['DDD 444 – Blå skåpbil', 'DDD 444'],
  ]);
  expect(fordon.falt).toHaveValue('');
  const zon = vallista('Zon');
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
  expect(vallista('Fordon').alternativ.at(-1)).toEqual(['EEE 555 – Grön Saab', 'EEE 555']);
  expect(vallista('Zon').alternativ.at(-1)).toEqual(['L1 Laddgatan (LADD)', 'L1']);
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
