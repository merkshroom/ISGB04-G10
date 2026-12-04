import { useRef, useState } from 'react';
import { Regelfel } from '../model/Regelfel.js';

export function useInmatningsformular({ onSpara, onAvbryt, onFel }) {
  const formularRef = useRef(null);
  const [felFalt, setFelFalt] = useState(null);

  function hanteraSpara(event) {
    event.preventDefault();
    try {
      onSpara(Object.fromEntries(new FormData(event.currentTarget)));
    } catch (fel) {
      const falt = faltForFel(fel);
      setFelFalt(falt);
      onFel(fel);
      if (falt) formularRef.current.elements.namedItem(falt)?.focus();
    }
  }

  function hanteraTangent(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      onAvbryt();
    }
  }

  return { formularRef, felFalt, hanteraSpara, hanteraTangent };
}

function faltForFel(fel) {
  if (!(fel instanceof Regelfel)) return null;
  const kodTillFalt = { F07: 'regnr', F10: 'regnr', F09: 'zonkod', F22: 'zonkod' };
  return fel.varden.falt ?? kodTillFalt[fel.kod] ?? null;
}
