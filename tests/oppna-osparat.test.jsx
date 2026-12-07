import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { File } from 'node:buffer';
import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import App from '../ui/App.jsx';
import { fyllFordon, oppnaRakneexempel, tabellrader, valjMeny } from './uiTesthjalp.js';
import { kontrolleraOsparat } from './radTesthjalp.js';

afterEach(cleanup);

function laggTillExtraFordon() {
  valjMeny('Fordon');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till fordon' }));
  fyllFordon('EEE 555', 'Grön Saab');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));
  kontrolleraOsparat(true);
}

function kontrolleraB04() {
  const dialog = screen.getByRole('dialog');
  expect(dialog).toHaveTextContent('Det finns osparade ändringar. Om du öppnar en annan fil försvinner de.');
  expect(within(dialog).getAllByRole('button').map((knapp) => knapp.textContent))
    .toEqual(['Fortsätt utan att spara', 'Avbryt']);
  expect(within(dialog).getByRole('button', { name: 'Avbryt' })).toHaveFocus();
  for (const knapp of within(screen.getByRole('navigation')).getAllByRole('button')) {
    expect(knapp).toBeDisabled();
  }
  return dialog;
}

test('test_AK6_1_oppna_osparade_andringar_B04', async () => {
  render(<App />);
  await oppnaRakneexempel();
  const filinput = screen.getByLabelText('Öppna fil');
  const klick = vi.spyOn(filinput, 'click').mockImplementation(() => {});
  try {
    laggTillExtraFordon();
    valjMeny('Öppna');
    const dialog = kontrolleraB04();
    expect(klick).not.toHaveBeenCalled();
    fireEvent.click(within(dialog).getByRole('button', { name: 'Avbryt' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(klick).not.toHaveBeenCalled();
    kontrolleraOsparat(true);
    valjMeny('Start');
    expect(screen.getByText('I minnet finns 3 zoner, 5 fordon och 8 tillfällen.')).toBeVisible();
    valjMeny('Öppna');
    fireEvent.click(within(kontrolleraB04()).getByRole('button', { name: 'Fortsätt utan att spara' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(klick).toHaveBeenCalledTimes(1);
    const text = readFileSync(resolve('docs/exempel/rakneexempel.txt'), 'utf8');
    const fil = new File([text], 'rakneexempel.txt', { type: 'text/plain', lastModified: 0 });
    fireEvent.change(filinput, { target: { files: [fil] } });
    expect(await screen.findByText(
      'Klart: Filen rakneexempel.txt har öppnats: 3 zoner, 4 fordon och 8 tillfällen.',
    )).toBeVisible();
    kontrolleraOsparat(false);
    valjMeny('Fordon');
    expect(tabellrader()).toEqual([
      ['AAA 111', 'Röd Volvo', 'Övrig'], ['BBB 222', 'Vit Saab', 'Övrig'],
      ['CCC 333', 'Röd kombi', 'Övrig'], ['DDD 444', 'Blå skåpbil', 'Övrig'],
    ]);
    expect(screen.queryByRole('cell', { name: 'EEE 555', exact: true })).not.toBeInTheDocument();
    valjMeny('Start');
    expect(screen.getByText('I minnet finns 3 zoner, 4 fordon och 8 tillfällen.')).toBeVisible();
  } finally {
    klick.mockRestore();
  }
});

test('test_AK6_1_oppna_avbrutet_filval_T20', async () => {
  render(<App />);
  await oppnaRakneexempel();
  const filinput = screen.getByLabelText('Öppna fil');
  const klick = vi.spyOn(filinput, 'click').mockImplementation(() => {});
  const neutralText = 'Öppna avbröts. Data i programmet är oförändrade.';
  try {
    valjMeny('Öppna');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(klick).toHaveBeenCalledTimes(1);
    fireEvent.change(filinput, { target: { files: [] } });
    expect(screen.getByRole('status').textContent).toBe(neutralText);
    kontrolleraOsparat(false);
    valjMeny('Start');
    expect(screen.getByText('I minnet finns 3 zoner, 4 fordon och 8 tillfällen.')).toBeVisible();
    laggTillExtraFordon();
    valjMeny('Öppna');
    fireEvent.click(within(kontrolleraB04()).getByRole('button', { name: 'Fortsätt utan att spara' }));
    expect(klick).toHaveBeenCalledTimes(2);
    fireEvent(filinput, new Event('cancel', { bubbles: true }));
    expect(await screen.findByText(neutralText)).toBeVisible();
    expect(screen.getByRole('status').textContent).toBe(neutralText);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    kontrolleraOsparat(true);
    expect(tabellrader()).toEqual([
      ['AAA 111', 'Röd Volvo', 'Övrig'], ['BBB 222', 'Vit Saab', 'Övrig'], ['CCC 333', 'Röd kombi', 'Övrig'],
      ['DDD 444', 'Blå skåpbil', 'Övrig'], ['EEE 555', 'Grön Saab', 'Övrig'],
    ]);
    valjMeny('Start');
    expect(screen.getByText('I minnet finns 3 zoner, 5 fordon och 8 tillfällen.')).toBeVisible();
    kontrolleraOsparat(true);
  } finally {
    klick.mockRestore();
  }
});
