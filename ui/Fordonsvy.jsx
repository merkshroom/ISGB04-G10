import { useState } from 'react';
import Fordonsformular from './Fordonsformular.jsx';

export default function Fordonsvy({ system, onAndring, onFel, onRensa }) {
  const [visarFormular, setVisarFormular] = useState(false);
  const fordon = system.fordon.sort((a, b) => a.regnr < b.regnr ? -1 : a.regnr > b.regnr ? 1 : 0);

  function spara(indata) {
    const nyttFordon = system.laggTillFordon(indata.regnr, indata.beskrivning);
    onAndring('K04', nyttFordon);
    setVisarFormular(false);
  }

  function visaFormular(visa) {
    onRensa();
    setVisarFormular(visa);
  }

  return (
    <>
      {fordon.length === 0 && <p>Inga fordon finns. Välj Lägg till fordon.</p>}
      <table>
        <thead><tr><th scope="col">Registreringsnummer</th><th scope="col">Beskrivning</th></tr></thead>
        <tbody>
          {fordon.map((f) => <tr key={f.regnr}><td>{f.regnr}</td><td>{f.beskrivning}</td></tr>)}
        </tbody>
      </table>
      <button type="button" onClick={() => visaFormular(true)}>Lägg till fordon</button>
      {visarFormular && <Fordonsformular onSpara={spara} onFel={onFel} onAvbryt={() => visaFormular(false)} />}
    </>
  );
}
