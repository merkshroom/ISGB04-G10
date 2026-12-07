import { useState } from 'react';
import Fordonsformular from './Fordonsformular.jsx';
import { fordonTillagt, fordonAndrat, fordonMiljoklassAndrad, fordonBorttaget } from './kvittotext.js';
import { taBortFordonText } from './dialogtext.js';

export default function Fordonsvy({ system, onAndring, onFel, onRensa, onBekrafta, onTillfallen }) {
  const [formular, setFormular] = useState(null);
  const fordon = system.fordon.sort((a, b) => a.regnr.localeCompare(b.regnr, 'sv'));

  function spara(indata) {
    if (formular.fordon) {
      const tidigareMiljoklass = formular.fordon.miljoklass;
      const andratFordon = system.andraFordon(formular.fordon.regnr, indata.beskrivning, indata.miljoklass);
      onAndring(tidigareMiljoklass !== andratFordon.miljoklass
        ? fordonMiljoklassAndrad(andratFordon) : fordonAndrat(andratFordon));
    } else {
      const nyttFordon = system.laggTillFordon(indata.regnr, indata.beskrivning, indata.miljoklass);
      onAndring(fordonTillagt(nyttFordon));
    }
    setFormular(null);
  }

  function visaFormular(nasta) {
    onRensa();
    setFormular(nasta);
  }

  function taBort(objekt) {
    setFormular(null);
    onBekrafta(taBortFordonText(objekt), () => {
      const antalFore = system.tillfallen.length;
      system.taBortFordon(objekt.regnr);
      onAndring(fordonBorttaget(objekt, antalFore - system.tillfallen.length));
    });
  }

  return (
    <>
      {fordon.length === 0 && <p>Inga fordon finns. Välj Lägg till fordon.</p>}
      <table>
        <thead><tr>
          <th scope="col">Registreringsnummer</th><th scope="col">Beskrivning</th>
          <th scope="col">Miljöklass</th><td />
        </tr></thead>
        <tbody>
          {fordon.map((f) => (
            <tr key={f.regnr}>
              <td>{f.regnr}</td><td>{f.beskrivning}</td><td>{f.miljoklass}</td>
              <td className="radknappar">
                <button type="button" onClick={() => onTillfallen(f.regnr)}>Tillfällen</button>
                <button type="button" onClick={() => visaFormular({ fordon: f })}>Ändra</button>
                <button type="button" onClick={() => taBort(f)}>Ta bort</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button type="button" onClick={() => visaFormular({})}>Lägg till fordon</button>
      {formular && <Fordonsformular key={formular.fordon?.regnr ?? 'ny'} fordon={formular.fordon}
        onSpara={spara} onFel={onFel} onAvbryt={() => visaFormular(null)} />}
    </>
  );
}
