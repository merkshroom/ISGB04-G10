import { useState } from 'react';
import { Tidpunkt } from '../model/Tidpunkt.js';
import { useInmatningsformular } from './useInmatningsformular.js';
import { dygnsrapportText, tomRapportText, exporteraCsvText } from './informationstext.js';
import { rapportExporterad } from './kvittotext.js';
import { exporteraRapport } from './exporteraRapport.js';
import Exportformular from './Exportformular.jsx';

export default function Dygnsrapportvy({ system, onFel, onRensa, onKvitto }) {
  const [rapport, setRapport] = useState(null);
  const [visarExport, setVisarExport] = useState(false);
  const { formularRef, felFalt, hanteraSpara } = useInmatningsformular({
    onFel,
    onSpara({ datum }) {
      const resultat = system.dygnsrapport(datum);
      onRensa();
      setRapport({ datum, ...resultat });
      setVisarExport(false);
    },
  });

  function visaExport(visa) {
    onRensa();
    setVisarExport(visa);
  }

  function exportera({ filnamn }) {
    exporteraRapport(rapport.datum, rapport, filnamn);
    onKvitto(rapportExporterad(rapport.datum, filnamn));
    setVisarExport(false);
  }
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
      {rapport && <button type="button" onClick={() => visaExport(true)}>{exporteraCsvText()}</button>}
      {rapport && visarExport && <Exportformular datum={rapport.datum} onSpara={exportera}
        onFel={onFel} onAvbryt={() => visaExport(false)} />}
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
