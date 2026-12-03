import { afterEach, expect, test } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import App from '../ui/App.jsx';

afterEach(cleanup);

function kontrolleraMeny() {
  const meny = screen.getByRole('navigation');
  expect(within(meny).getAllByRole('button').map((knapp) => knapp.textContent)).toEqual([
    'Start', 'Zoner', 'Fordon', 'Tillfällen', 'Dygnsrapport', 'Spara', 'Öppna', 'Avsluta',
  ]);
  return meny;
}

test('test_AK6_1_startvy_och_menyrad', () => {
  render(<App />);

  expect(screen.getByRole('heading', {
    name: 'Parkeringsavgifterna – Älvstranden Parkering',
  })).toBeVisible();
  expect(screen.queryByText('● Osparade ändringar')).not.toBeInTheDocument();
  const meny = kontrolleraMeny();
  expect(within(meny).getByRole('button', { name: 'Start', current: 'page' })).toBeVisible();
  expect(screen.getByRole('status')).toBeInTheDocument();
  expect(screen.getByText(
    'Välkommen till Parkeringsavgifterna. Välj i menyn vad du vill göra.',
  )).toBeVisible();
  expect(screen.getByText(
    'Inga data är inlästa. Välj Öppna för att läsa in en sparad fil, eller börja med Zoner och Fordon.',
  )).toBeVisible();

  fireEvent.click(within(meny).getByRole('button', { name: 'Zoner' }));

  expect(screen.getByRole('heading', { name: 'Zoner' })).toBeVisible();
  expect(screen.getByText('Inga zoner finns. Välj Lägg till zon.')).toBeVisible();
  kontrolleraMeny();
});
