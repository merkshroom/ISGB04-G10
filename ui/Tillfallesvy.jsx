import { Status } from '../model/Status.js';
import { Tidpunkt } from '../model/Tidpunkt.js';

export default function Tillfallesvy({ tillfallen, onValj, fordon = false }) {
  const sorterade = [...tillfallen].sort(fordon
    ? (a, b) => a.start - b.start || a.nr - b.nr
    : (a, b) => a.nr - b.nr);
  const kolumner = fordon ? ['Nr', 'Zon', 'Start', 'Slut', 'Avgift', 'Status']
    : ['Nr', 'Fordon', 'Zon', 'Start', 'Slut', 'Avgift', 'Status'];
  return (
    <table>
      <thead>
        <tr>
          {kolumner.map((namn) => (
            <th key={namn} scope="col">{namn}</th>
          ))}
          <td />
        </tr>
      </thead>
      <tbody>
        {sorterade.map((tillfalle) => (
          <Tillfallesrad key={tillfalle.nr} tillfalle={tillfalle} onValj={onValj} fordon={fordon} />
        ))}
      </tbody>
    </table>
  );
}

function Tillfallesrad({ tillfalle, onValj, fordon }) {
  const statustexter = {
    [Status.PAGAENDE]: 'Pågående', [Status.AVSLUTAT]: 'Avslutat', [Status.BETALT]: 'Betalt',
  };
  return (
    <tr>
      <td>{tillfalle.nr}</td>
      {!fordon && <td>{tillfalle.fordon.regnr}</td>}
      <td>{tillfalle.zon.kod}</td>
      <td>{Tidpunkt.formateraTidpunkt(tillfalle.start)}</td>
      <td>{tillfalle.slut === null ? '–' : Tidpunkt.formateraTidpunkt(tillfalle.slut)}</td>
      <td>{tillfalle.avgift === null ? '–' : `${tillfalle.avgift} kr`}</td>
      <td>{statustexter[tillfalle.status]}</td>
      <td className="radknappar">
        <button type="button" onClick={() => onValj(tillfalle.nr)}>Välj</button>
      </td>
    </tr>
  );
}
