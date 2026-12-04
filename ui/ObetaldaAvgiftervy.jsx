import { obetaldaAvgifterRubrik, tomObetaldaAvgifterText } from './informationstext.js';

export default function ObetaldaAvgiftervy({ rader, onTillbaka }) {
  return (
    <section>
      <h2>{obetaldaAvgifterRubrik()}</h2>
      {rader.length === 0 && <p>{tomObetaldaAvgifterText()}</p>}
      <table>
        <thead><tr><th scope="col">Fordon</th><th scope="col">Tillfällen</th><th scope="col">Summa</th></tr></thead>
        <tbody>
          {rader.map((rad) => (
            <tr key={rad.fordon.regnr}>
              <td>{rad.fordon.regnr}</td>
              <td>{rad.tillfallen.map((tillfalle) => tillfalle.nr).join(', ')}</td>
              <td>{rad.summa} kr</td>
            </tr>
          ))}
        </tbody>
      </table>
      <button type="button" onClick={onTillbaka}>Tillbaka</button>
    </section>
  );
}
