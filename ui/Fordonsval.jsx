import { useEffect, useId, useRef, useState } from 'react';
import { fordonsalternativ } from './Forslagslistor.jsx';

// Sökbart fordonsfält i V11 (design-extern 1.9). Filtreringen är bara visning;
// registreringsnumret valideras i logikdelen.
export default function Fordonsval({ fordon, ogiltigt }) {
  const id = useId();
  const listaRef = useRef(null);
  const [varde, setVarde] = useState('');
  const [oppen, setOppen] = useState(false);
  const [markerad, setMarkerad] = useState(-1);
  const traffar = filtrera(fordonsalternativ(fordon), varde);
  const visas = oppen && traffar.length > 0;
  const alternativId = (index) => `${id}-alternativ-${index}`;

  useEffect(() => {
    // jsdom saknar scrollIntoView.
    if (visas && markerad >= 0) listaRef.current.children[markerad]?.scrollIntoView?.({ block: 'nearest' });
  }, [visas, markerad]);

  function oppna() {
    if (visas) return;
    setOppen(true);
    setMarkerad(-1);
  }

  function skriv(event) {
    setVarde(event.target.value);
    setOppen(true);
    setMarkerad(-1);
  }

  function valj(alternativ) {
    setVarde(alternativ.value);
    setOppen(false);
  }

  // Utan markerat fordon betyder Enter samma sak som knappen Starta.
  function skickaFormular(formular) {
    setOppen(false);
    formular.requestSubmit();
  }

  function hanteraTangent(event) {
    if (!visas) return;
    if (event.key === 'ArrowDown') setMarkerad(Math.min(markerad + 1, traffar.length - 1));
    else if (event.key === 'ArrowUp') setMarkerad(Math.max(markerad - 1, 0));
    else if (event.key === 'Escape') setOppen(false);
    else if (event.key === 'Enter') {
      if (markerad >= 0) valj(traffar[markerad]);
      else skickaFormular(event.currentTarget.form);
    } else return;
    // Tangenten är hanterad här och ska inte nå formuläret eller webbläsarens standardåtgärd.
    event.preventDefault();
    event.stopPropagation();
  }

  return (
    <div className="fordonsval">
      <label>Fordon
        <input name="regnr" value={varde} autoComplete="off" role="combobox"
          aria-autocomplete="list" aria-expanded={visas} aria-controls={`${id}-lista`}
          aria-activedescendant={visas && markerad >= 0 ? alternativId(markerad) : undefined}
          aria-invalid={ogiltigt || undefined}
          onChange={skriv} onFocus={oppna} onClick={oppna} onBlur={() => setOppen(false)}
          onKeyDown={hanteraTangent} />
      </label>
      {visas && (
        // preventDefault vid mousedown behåller fokus i fältet, så att listan inte stängs före klicket.
        <ul ref={listaRef} id={`${id}-lista`} role="listbox" aria-label="Fordonslista"
          onMouseDown={(event) => event.preventDefault()}>
          {traffar.map((alternativ, index) => (
            <li key={alternativ.value} id={alternativId(index)} role="option"
              aria-selected={index === markerad} onClick={() => valj(alternativ)}>
              {alternativ.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function filtrera(alternativ, sokt) {
  const prefix = sokform(sokt);
  return alternativ.filter(({ value }) => sokform(value).startsWith(prefix));
}

function sokform(text) {
  return text.replace(/\s/g, '').toUpperCase();
}
