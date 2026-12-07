import { useRef, useState } from 'react';
import { Regelfel } from '../model/Regelfel.js';

export function useInmatningsformular({ onSpara, onAvbryt, onFel, faltetiketter }) {
  const formularRef = useRef(null);
  const [felFalt, setFelFalt] = useState(null);

  function hanteraSpara(event) {
    event.preventDefault();
    try {
      onSpara(Object.fromEntries(new FormData(event.currentTarget)));
      setFelFalt(null);
    } catch (fel) {
      const falt = faltForFel(fel);
      setFelFalt(falt);
      onFel(fel, undefined, faltetiketter);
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
  const kodTillFalt = {
    F01: 'regnr', F07: 'regnr', F10: 'regnr', F03: 'zonkod', F09: 'zonkod',
    F22: 'zonkod', F02: 'klockslag', F18: 'datum', F19: 'klockslag',
    F24: 'miljoklass',
  };
  return fel.varden.falt ?? kodTillFalt[fel.kod] ?? null;
}
