import { fordonsforslagText, zonforslagText } from './informationstext.js';

export function fordonsalternativ(fordon) {
  return [...fordon]
    .sort((a, b) => a.regnr.localeCompare(b.regnr, 'sv'))
    .map((f) => ({ value: f.regnr, text: fordonsforslagText(f) }));
}

export function zonalternativ(zoner) {
  return [...zoner]
    .sort((a, b) => a.kod.localeCompare(b.kod, 'sv'))
    .map((z) => ({ value: z.kod, text: zonforslagText(z) }));
}

export function Fordonsforslag({ id, fordon }) {
  return (
    <datalist id={id}>
      {fordonsalternativ(fordon).map(({ value, text }) => (
        <option key={value} value={value} label={text} />
      ))}
    </datalist>
  );
}

export function Zonforslag({ id, zoner }) {
  return (
    <datalist id={id}>
      {zonalternativ(zoner).map(({ value, text }) => (
        <option key={value} value={value} label={text} />
      ))}
    </datalist>
  );
}
