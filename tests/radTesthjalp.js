import { expect } from 'vitest';
import { fireEvent, screen, within } from '@testing-library/react';
import { valjMeny } from './uiTesthjalp.js';

export function datarader(antalKolumner) {
  return within(screen.getByRole('table')).getAllByRole('row').slice(1)
    .map((rad) => within(rad).getAllByRole('cell').slice(0, antalKolumner)
      .map((cell) => cell.textContent));
}

export function radknapp(identifierare, knapp) {
  const rad = screen.getByRole('cell', { name: identifierare, exact: true }).closest('tr');
  fireEvent.click(within(rad).getByRole('button', { name: knapp, exact: true }));
}

export function kontrolleraLastFalt(etikett, varde) {
  const falt = screen.getByLabelText(etikett);
  expect(falt).toHaveValue(varde);
  expect(falt.disabled || falt.readOnly).toBe(true);
}

export function kontrolleraFaltfel(etikett, varde, text) {
  expect(screen.getByRole('status')).toHaveTextContent(text);
  const falt = screen.getByLabelText(etikett);
  expect(falt).toHaveValue(varde);
  expect(falt).toHaveAttribute('aria-invalid', 'true');
  expect(falt).toHaveFocus();
  kontrolleraOsparat(false);
}

export function kontrolleraOsparat(visas) {
  const indikator = screen.queryByText('● Osparade ändringar');
  if (visas) expect(indikator).toBeVisible();
  else expect(indikator).not.toBeInTheDocument();
}

export function kontrolleraDialog(text) {
  const dialog = screen.getByRole('dialog');
  expect(dialog).toHaveTextContent(text);
  expect(within(dialog).getAllByRole('button').map((knapp) => knapp.textContent))
    .toEqual(['Ta bort', 'Avbryt']);
  expect(within(dialog).getByRole('button', { name: 'Avbryt' })).toHaveFocus();
  for (const knapp of within(screen.getByRole('navigation')).getAllByRole('button')) {
    expect(knapp).toBeDisabled();
  }
  return dialog;
}

export function bekraftaBorttagning(identifierare) {
  radknapp(identifierare, 'Ta bort');
  fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Ta bort' }));
}

export function kontrolleraListor(vy, forvantadeRader, tillfallen, osparat) {
  const dialog = screen.queryByRole('dialog');
  if (dialog) fireEvent.click(within(dialog).getByRole('button', { name: 'Avbryt' }));
  expect(datarader(forvantadeRader[0].length)).toEqual(forvantadeRader);
  valjMeny('Tillfällen');
  expect(datarader(7)).toEqual(tillfallen);
  kontrolleraOsparat(osparat);
  valjMeny(vy);
}
