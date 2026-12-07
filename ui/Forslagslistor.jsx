import { fordonsforslagText, zonforslagText } from './informationstext.js';

export function Fordonsforslag({ id, fordon }) {
  const sorterade = [...fordon].sort((a, b) => a.regnr.localeCompare(b.regnr, 'sv'));
  return (
    <datalist id={id}>
      {sorterade.map((f) => <option key={f.regnr} value={f.regnr} label={fordonsforslagText(f)} />)}
    </datalist>
  );
}

export function Zonforslag({ id, zoner }) {
  const sorterade = [...zoner].sort((a, b) => a.kod.localeCompare(b.kod, 'sv'));
  return (
    <datalist id={id}>
      {sorterade.map((z) => <option key={z.kod} value={z.kod} label={zonforslagText(z)} />)}
    </datalist>
  );
}
