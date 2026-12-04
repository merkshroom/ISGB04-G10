import { useState } from 'react';
import Tillfallesvy from './Tillfallesvy.jsx';
import Tillfallesdetaljer from './Tillfallesdetaljer.jsx';
import Startformular from './Startformular.jsx';
import Avslutsformular from './Avslutsformular.jsx';
import { tillfalleStartat, tillfalleAvslutat, betalningRegistrerad } from './kvittotext.js';
import { betalningText } from './dialogtext.js';
import { fordonstillfallenText } from './informationstext.js';

export default function Tillfallesomrade({ system, regnr, onAndring, onFel, onRensa, onBekrafta }) {
  const [valtNr, setValtNr] = useState(null);
  const [formular, setFormular] = useState(null);

  function visaFormular(namn) {
    onRensa();
    setFormular(namn);
  }

  function valjTillfalle(nr) {
    onRensa();
    setFormular(null);
    setValtNr(nr);
  }

  function starta(indata) {
    const tillfalle = system.starta(indata.regnr, indata.zonkod, `${indata.datum} ${indata.klockslag}`);
    onAndring(tillfalleStartat(tillfalle));
    setFormular(null);
  }

  function avsluta(indata) {
    const tillfalle = system.avsluta(valtNr, `${indata.datum} ${indata.klockslag}`);
    onAndring(tillfalleAvslutat(tillfalle));
    setFormular(null);
  }

  function betala(tillfalle) {
    onBekrafta(betalningText(tillfalle), () => {
      onAndring(betalningRegistrerad(system.registreraBetalning(tillfalle.nr)));
      setFormular(null);
    }, 'Registrera betalning');
  }

  if (valtNr !== null) {
    const tillfalle = system.hamtaTillfalle(valtNr);
    return (
      <>
        <Tillfallesdetaljer tillfalle={tillfalle} onAvsluta={() => visaFormular('avsluta')}
          onBetala={() => betala(tillfalle)} onTillbaka={() => valjTillfalle(null)} />
        {formular === 'avsluta' && <Avslutsformular tillfalle={tillfalle}
          onSpara={avsluta} onFel={onFel} onAvbryt={() => visaFormular(null)} />}
      </>
    );
  }

  const tillfallen = regnr === null ? system.tillfallen : system.listaTillfallen(regnr);
  const rubrik = regnr === null ? 'Tillfällen' : fordonstillfallenText(system.hamtaFordon(regnr));
  return (
    <>
      <h2>{rubrik}</h2>
      <Tillfallesvy tillfallen={tillfallen} fordon={regnr !== null} onValj={valjTillfalle} />
      {regnr === null && <button type="button" onClick={() => visaFormular('starta')}>Starta tillfälle</button>}
      {formular === 'starta' && <Startformular onSpara={starta} onFel={onFel}
        onAvbryt={() => visaFormular(null)} />}
    </>
  );
}
