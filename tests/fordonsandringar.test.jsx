import { afterEach, expect, test } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import App from '../ui/App.jsx';
import { oppnaRakneexempel, valjMeny } from './uiTesthjalp.js';
import {
  bekraftaBorttagning, datarader, kontrolleraDialog, kontrolleraFaltfel,
  kontrolleraLastFalt, kontrolleraListor, kontrolleraOsparat, radknapp,
} from './radTesthjalp.js';

afterEach(cleanup);

test('test_AK6_1_andra_fordon', async () => {
  render(<App />);
  await oppnaRakneexempel();
  valjMeny('Fordon');
  const ursprungligaRader = datarader(2);
  radknapp('CCC 333', 'Ändra');
  expect(screen.getByRole('heading', { name: 'Ändra fordon' })).toBeVisible();
  kontrolleraLastFalt('Registreringsnummer', 'CCC 333');
  expect(screen.getByLabelText('Beskrivning')).toHaveValue('Röd kombi');
  const formular = screen.getByLabelText('Beskrivning').closest('form');
  expect(within(formular).getAllByRole('button').map((knapp) => knapp.textContent))
    .toEqual(['Ändra', 'Avbryt']);
  for (const [varde, text] of [
    ['   ', 'Fel: Beskrivning måste fyllas i.'],
    ['Röd;kombi', 'Fel: Beskrivning får inte innehålla semikolon.'],
  ]) {
    fireEvent.change(screen.getByLabelText('Beskrivning'), { target: { value: varde } });
    fireEvent.click(within(formular).getByRole('button', { name: 'Ändra', exact: true }));
    kontrolleraFaltfel('Beskrivning', varde, text);
    expect(datarader(2)).toEqual(ursprungligaRader);
  }
  fireEvent.click(screen.getByRole('button', { name: 'Avbryt' }));
  expect(screen.queryByLabelText('Beskrivning')).not.toBeInTheDocument();
  expect(datarader(2)).toEqual(ursprungligaRader);
  kontrolleraOsparat(false);
  radknapp('CCC 333', 'Ändra');
  expect(screen.getByLabelText('Beskrivning')).toHaveValue('Röd kombi');
  fireEvent.change(screen.getByLabelText('Beskrivning'), { target: { value: 'Grå kombi' } });
  fireEvent.click(within(screen.getByLabelText('Beskrivning').closest('form'))
    .getByRole('button', { name: 'Ändra', exact: true }));
  expect(screen.getByRole('status')).toHaveTextContent(
    'Klart: Beskrivningen för fordonet CCC 333 har ändrats.',
  );
  expect(screen.queryByLabelText('Beskrivning')).not.toBeInTheDocument();
  expect(datarader(2)).toEqual([
    ['AAA 111', 'Röd Volvo'], ['BBB 222', 'Vit Saab'],
    ['CCC 333', 'Grå kombi'], ['DDD 444', 'Blå skåpbil'],
  ]);
  kontrolleraOsparat(true);
});

test('test_AK6_1_ta_bort_fordon', async () => {
  render(<App />);
  await oppnaRakneexempel();
  valjMeny('Tillfällen');
  const tillfallen = datarader(7);
  expect(tillfallen).toHaveLength(8);
  valjMeny('Fordon');
  const fordon = datarader(2);
  radknapp('BBB 222', 'Ta bort');
  const dialog = kontrolleraDialog(
    'Ta bort fordonet BBB 222? Betalda tillfällen för fordonet tas också bort. Det går inte att ångra.',
  );
  fireEvent.click(within(dialog).getByRole('button', { name: 'Avbryt' }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  kontrolleraListor('Fordon', fordon, tillfallen, false);
  for (const regnr of ['AAA 111', 'DDD 444']) {
    bekraftaBorttagning(regnr);
    expect(screen.getByRole('status')).toHaveTextContent(
      `Fel: Fordonet ${regnr} kan inte tas bort eftersom det har tillfällen som är Pågående eller Avslutade.`,
    );
    kontrolleraListor('Fordon', fordon, tillfallen, false);
  }
  bekraftaBorttagning('BBB 222');
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(screen.getByRole('status')).toHaveTextContent(
    'Klart: Fordonet BBB 222 har tagits bort. 1 betalda tillfällen togs också bort.',
  );
  kontrolleraListor('Fordon', [
    ['AAA 111', 'Röd Volvo'], ['CCC 333', 'Röd kombi'], ['DDD 444', 'Blå skåpbil'],
  ], tillfallen.filter((rad) => rad[0] !== '2'), true);
});
