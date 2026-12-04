import { useState } from 'react';
import { Tidpunkt } from '../model/Tidpunkt.js';
import { useInmatningsformular } from './useInmatningsformular.js';
import { dygnsrapportText, tomRapportText } from './informationstext.js';

export default function Dygnsrapportvy({ system, onFel, onRensa }) {
  const [rapport, setRapport] = useState(null);
  const { formularRef, felFalt, hanteraSpara } = useInmatningsformular({
    onFel,
    onSpara({ datum }) {
      const resultat = system.dygnsrapport(datum);
      onRensa();
      setRapport({ datum, ...resultat });
    },
  });
  return (
    <>
      <form ref={formularRef} noValidate onSubmit={hanteraSpara}>
        <label>Datum
          <input name="datum" placeholder="ÅÅÅÅ-MM-DD"
            aria-invalid={felFalt === 'datum' || undefined} />
        </label>
        <button type="submit">Visa rapport</button>
      </form>
      {rapport && <Rapporttabell rapport={rapport} />}
    </>
  );
}

function Rapporttabell({ rapport }) {
  return (
    <section>
      <h3>{dygnsrapportText(rapport.datum)}</h3>
      {rapport.tillfallen.length === 0 && <p>{tomRapportText()}</p>}
      <table>
        <thead><tr>{['Plac', 'Fordon', 'Zon', 'Start', 'Slut', 'Avgift'].map((namn) => (
          <th key={namn} scope="col">{namn}</th>
        ))}</tr></thead>
        <tbody>
          {rapport.tillfallen.map((tillfalle, index) => {
            const start = Tidpunkt.formateraTidpunkt(tillfalle.start);
            return (
              <tr key={tillfalle.nr}>
                <td>{index + 1}</td><td>{tillfalle.fordon.regnr}</td><td>{tillfalle.zon.kod}</td>
                <td>{start.slice(0, 10) === rapport.datum ? start.slice(11) : start}</td>
                <td>{Tidpunkt.formateraTidpunkt(tillfalle.slut).slice(11)}</td>
                <td>{tillfalle.avgift} kr</td>
              </tr>
            );
          })}
        </tbody>
        <tfoot><tr><td colSpan="5">Summa</td><td>{rapport.summa} kr</td></tr></tfoot>
      </table>
    </section>
  );
}
