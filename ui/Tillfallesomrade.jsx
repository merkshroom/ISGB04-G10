import { useState } from 'react';
import Tillfallesvy from './Tillfallesvy.jsx';
import Tillfallesdetaljer from './Tillfallesdetaljer.jsx';
import Startformular from './Startformular.jsx';
import Avslutsformular from './Avslutsformular.jsx';
import Tidsrattningsformular from './Tidsrattningsformular.jsx';
import ObetaldaAvgiftervy from './ObetaldaAvgiftervy.jsx';
import Fordonstillfallesvy from './Fordonstillfallesvy.jsx';
import {
  tillfalleStartat, tillfalleAvslutat, betalningRegistrerad, starttidRattad, sluttidAndrad,
} from './kvittotext.js';
import { betalningText } from './dialogtext.js';
import { tomTillfalleslistaText, visaObetaldaAvgifterText, visaFordonstillfallenText } from './informationstext.js';

export default function Tillfallesomrade({ system, regnr, onAndring, onFel, onRensa, onBekrafta }) {
  const [valtNr, setValtNr] = useState(null);
  const [formular, setFormular] = useState(null);
  const [obetalda, setObetalda] = useState(null);
  const [fordonsvy, setFordonsvy] = useState(regnr !== null);
  const [valtRegnr, setValtRegnr] = useState(regnr);

  function visaObetalda() {
    try {
      const rader = system.obetaldaAvgifter();
      onRensa();
      setFormular(null);
      setObetalda(rader);
    } catch (fel) {
      onFel(fel);
    }
  }

  if (obetalda !== null) {
    return <ObetaldaAvgiftervy rader={obetalda} onTillbaka={() => {
      onRensa();
      setObetalda(null);
    }} />;
  }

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

  function rattaStarttid(indata) {
    const tillfalle = system.andraStarttid(valtNr, `${indata.datum} ${indata.klockslag}`);
    onAndring(starttidRattad(tillfalle));
    setFormular(null);
  }

  function andraSluttid(indata) {
    const tidigareAvgift = system.hamtaTillfalle(valtNr).avgift;
    const tillfalle = system.andraSluttid(valtNr, `${indata.datum} ${indata.klockslag}`);
    onAndring(sluttidAndrad(tillfalle, tidigareAvgift));
    setFormular(null);
  }

  if (valtNr !== null) {
    const tillfalle = system.hamtaTillfalle(valtNr);
    return (
      <>
        <Tillfallesdetaljer tillfalle={tillfalle} onAvsluta={() => visaFormular('avsluta')}
          onRattaStarttid={() => visaFormular('rattaStarttid')}
          onAndraSluttid={() => visaFormular('andraSluttid')}
          onBetala={() => betala(tillfalle)} onTillbaka={() => valjTillfalle(null)} />
        {formular === 'avsluta' && <Avslutsformular tillfalle={tillfalle}
          onSpara={avsluta} onFel={onFel} onAvbryt={() => visaFormular(null)} />}
        {(formular === 'rattaStarttid' || formular === 'andraSluttid') &&
          <Tidsrattningsformular key={formular} tillfalle={tillfalle}
            typ={formular === 'rattaStarttid' ? 'start' : 'slut'}
            onSpara={formular === 'rattaStarttid' ? rattaStarttid : andraSluttid}
            onFel={onFel} onAvbryt={() => visaFormular(null)} />}
      </>
    );
  }

  if (fordonsvy) {
    return <Fordonstillfallesvy system={system} regnr={valtRegnr} onVisa={setValtRegnr}
      onValj={valjTillfalle} onFel={onFel} onRensa={onRensa}
      onTillbaka={() => { onRensa(); setFordonsvy(false); }} />;
  }

  const tillfallen = system.tillfallen;
  return (
    <>
      <h2>Tillfällen</h2>
      <button type="button" onClick={() => visaFormular('starta')}>Starta tillfälle</button>
      <button type="button" onClick={() => {
        onRensa(); setFormular(null); setValtRegnr(null); setFordonsvy(true);
      }}>{visaFordonstillfallenText()}</button>
      <button type="button" onClick={visaObetalda}>{visaObetaldaAvgifterText()}</button>
      {tillfallen.length === 0 && <p>{tomTillfalleslistaText()}</p>}
      <Tillfallesvy tillfallen={tillfallen} onValj={valjTillfalle} />
      {formular === 'starta' && <Startformular system={system} onSpara={starta} onFel={onFel}
        onAvbryt={() => visaFormular(null)} />}
    </>
  );
}
