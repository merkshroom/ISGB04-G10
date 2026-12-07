import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import App from '../ui/App.jsx';
import { Parkeringssystem } from '../logic/Parkeringssystem.js';
import { Regelfel } from '../model/Regelfel.js';
import { fyllFordon, fyllZon, oppnaRakneexempel, tabellrader, valjMeny } from './uiTesthjalp.js';
import { datarader, kontrolleraFaltfel, kontrolleraOsparat, radknapp } from './radTesthjalp.js';

afterEach(cleanup);

function ursprungligaFordon() {
  return [
    ['AAA 111', 'Röd Volvo', 'Övrig'], ['BBB 222', 'Vit Saab', 'Övrig'],
    ['CCC 333', 'Röd kombi', 'Övrig'], ['DDD 444', 'Blå skåpbil', 'Övrig'],
  ];
}

function fyllFalt(etikett, varde) {
  fireEvent.change(screen.getByLabelText(etikett), { target: { value: varde } });
}

function skickaFormular(namn, knapp) {
  fireEvent.click(within(screen.getByRole('form', { name: namn }))
    .getByRole('button', { name: knapp, exact: true }));
}

function kontrolleraDdd(beskrivning, miljoklass) {
  expect(tabellrader()).toEqual([
    ...ursprungligaFordon().slice(0, 3), ['DDD 444', beskrivning, miljoklass],
  ]);
}

test('test_AK6_1_AK10_c_fordon_med_miljoklass', async () => {
  render(<App />);
  await oppnaRakneexempel();
  valjMeny('Fordon');
  expect(within(screen.getByRole('table')).getAllByRole('columnheader').map((cell) => cell.textContent))
    .toEqual(['Registreringsnummer', 'Beskrivning', 'Miljöklass']);
  expect(tabellrader()).toEqual(ursprungligaFordon());
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till fordon' }));
  const miljoklass = screen.getByRole('combobox', { name: 'Miljöklass' });
  expect(miljoklass).toHaveAttribute('name', 'miljoklass');
  expect(within(miljoklass).getAllByRole('option').map((option) => [option.textContent, option.value]))
    .toEqual([['El', 'El'], ['Hybrid', 'Hybrid'], ['Övrig', 'Övrig']]);
  expect(miljoklass).toHaveValue('Övrig');
  fyllFordon('EEE 555', 'Grön Saab');
  skickaFormular('Lägg till fordon', 'Lägg till');
  expect(screen.getByRole('status')).toHaveTextContent('Klart: Fordonet EEE 555 har lagts till.');
  expect(tabellrader()).toEqual([...ursprungligaFordon(), ['EEE 555', 'Grön Saab', 'Övrig']]);
  expect(screen.queryByLabelText('Miljöklass')).not.toBeInTheDocument();
  kontrolleraOsparat(true);
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till fordon' }));
  fyllFordon('FFF 666', 'Gul Fiat');
  fyllFalt('Miljöklass', 'El');
  skickaFormular('Lägg till fordon', 'Lägg till');
  expect(screen.getByRole('status')).toHaveTextContent('Klart: Fordonet FFF 666 har lagts till.');
  expect(tabellrader()).toEqual([
    ...ursprungligaFordon(), ['EEE 555', 'Grön Saab', 'Övrig'], ['FFF 666', 'Gul Fiat', 'El'],
  ]);
  kontrolleraOsparat(true);
});

test('test_AK6_1_AK10_c_andra_miljoklass_K15', async () => {
  render(<App />);
  await oppnaRakneexempel();
  valjMeny('Fordon');
  radknapp('DDD 444', 'Ändra');
  expect(screen.getByRole('heading', { name: 'Ändra fordon', exact: true })).toBeVisible();
  expect(screen.getByLabelText('Miljöklass')).toHaveValue('Övrig');
  expect(screen.getByText(
    'En ändrad miljöklass gäller tillfällen som avslutas därefter. Avslutade och Betalda tillfällen räknas inte om.',
  )).toBeVisible();
  fyllFalt('Miljöklass', 'El');
  skickaFormular('Ändra fordon', 'Avbryt');
  expect(screen.queryByLabelText('Miljöklass')).not.toBeInTheDocument();
  kontrolleraDdd('Blå skåpbil', 'Övrig');
  expect(screen.getByRole('status')).toBeEmptyDOMElement();
  kontrolleraOsparat(false);
  radknapp('DDD 444', 'Ändra');
  fyllFalt('Miljöklass', 'El');
  skickaFormular('Ändra fordon', 'Ändra');
  expect(screen.getByRole('status')).toHaveTextContent('Klart: Fordonet DDD 444 har ändrats. Miljöklass: El.');
  kontrolleraDdd('Blå skåpbil', 'El');
  kontrolleraOsparat(true);
  radknapp('DDD 444', 'Ändra');
  expect(screen.getByLabelText('Miljöklass')).toHaveValue('El');
  fyllFalt('Beskrivning', 'Blå buss');
  fyllFalt('Miljöklass', 'Hybrid');
  skickaFormular('Ändra fordon', 'Ändra');
  expect(screen.getByRole('status')).toHaveTextContent('Klart: Fordonet DDD 444 har ändrats. Miljöklass: Hybrid.');
  kontrolleraDdd('Blå buss', 'Hybrid');
  radknapp('DDD 444', 'Ändra');
  expect(screen.getByLabelText('Miljöklass')).toHaveValue('Hybrid');
  fyllFalt('Beskrivning', 'Blå skåpbil');
  skickaFormular('Ändra fordon', 'Ändra');
  expect(screen.getByRole('status')).toHaveTextContent('Klart: Beskrivningen för fordonet DDD 444 har ändrats.');
  kontrolleraDdd('Blå skåpbil', 'Hybrid');
  valjMeny('Tillfällen');
  expect(datarader(7).find((rad) => rad[0] === '4')).toEqual([
    '4', 'DDD 444', 'BO', '2026-11-24 18:00', '2026-11-26 09:00', '90 kr', 'Avslutat',
  ]);
});

test('test_AK6_1_AK10_a_laddzon_i_granssnittet', async () => {
  render(<App />);
  await oppnaRakneexempel();
  valjMeny('Zoner');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till zon' }));
  const zontyp = screen.getByRole('combobox', { name: 'Zontyp' });
  expect(zontyp).toHaveValue('');
  expect(within(zontyp).getAllByRole('option').map((option) => [option.textContent, option.value]))
    .toEqual([['Välj zontyp', ''], ['A', 'A'], ['B', 'B'], ['BOENDE', 'BOENDE'], ['LADD', 'LADD']]);
  fyllZon('L1', 'Laddgatan', 'LADD');
  skickaFormular('Lägg till zon', 'Lägg till');
  expect(screen.getByRole('status')).toHaveTextContent('Klart: Zonen L1 Laddgatan (LADD) har lagts till.');
  expect(tabellrader()).toContainEqual(['L1', 'Laddgatan', 'LADD']);
  valjMeny('Tillfällen');
  fireEvent.click(screen.getByRole('button', { name: 'Starta tillfälle' }));
  fyllFalt('Fordon', 'CCC 333');
  fyllFalt('Zon', 'L1');
  fyllFalt('Startdatum', '2026-11-27');
  fyllFalt('Starttid', '10:00');
  skickaFormular('Starta tillfälle', 'Starta');
  expect(screen.getByRole('status')).toHaveTextContent('Klart: Tillfälle 9 har startats för CCC 333 i zon L1.');
  radknapp('9', 'Välj');
  fireEvent.click(screen.getByRole('button', { name: 'Avsluta tillfälle', exact: true }));
  fyllFalt('Slutdatum', '2026-11-27');
  fyllFalt('Sluttid', '12:00');
  skickaFormular('Avsluta tillfälle 9', 'Avsluta tillfälle');
  expect(screen.getByRole('status')).toHaveTextContent('Klart: Tillfälle 9 har avslutats. Avgift: 30 kr.');
});

test('test_AK6_2_AK10_c_F24_i_granssnittet', async () => {
  render(<App />);
  await oppnaRakneexempel();
  const laggTill = vi.spyOn(Parkeringssystem.prototype, 'laggTillFordon').mockImplementation(() => {
    throw new Regelfel('F24', { miljoklass: 'Grön' }, 'Ogiltig miljöklass.');
  });
  const andra = vi.spyOn(Parkeringssystem.prototype, 'andraFordon').mockImplementation(() => {
    throw new Regelfel('F24', { miljoklass: 'Grön' }, 'Ogiltig miljöklass.');
  });
  try {
    valjMeny('Fordon');
    fireEvent.click(screen.getByRole('button', { name: 'Lägg till fordon' }));
    fyllFordon('EEE 555', 'Grön Saab');
    skickaFormular('Lägg till fordon', 'Lägg till');
    kontrolleraFaltfel('Miljöklass', 'Övrig', 'Fel: Ogiltig miljöklass: "Grön". Välj El, Hybrid eller Övrig.');
    expect(screen.getByLabelText('Registreringsnummer')).toHaveValue('EEE 555');
    expect(screen.getByLabelText('Beskrivning')).toHaveValue('Grön Saab');
    expect(tabellrader()).toEqual(ursprungligaFordon());
    skickaFormular('Lägg till fordon', 'Avbryt');
    radknapp('DDD 444', 'Ändra');
    skickaFormular('Ändra fordon', 'Ändra');
    kontrolleraFaltfel('Miljöklass', 'Övrig', 'Fel: Ogiltig miljöklass: "Grön". Välj El, Hybrid eller Övrig.');
    expect(screen.getByLabelText('Registreringsnummer')).toHaveValue('DDD 444');
    expect(screen.getByLabelText('Beskrivning')).toHaveValue('Blå skåpbil');
    expect(tabellrader()).toEqual(ursprungligaFordon());
    expect(laggTill).toHaveBeenCalledTimes(1);
    expect(andra).toHaveBeenCalledTimes(1);
  } finally {
    laggTill.mockRestore();
    andra.mockRestore();
  }
});
