import { Status } from '../model/Status.js';
import { Tidpunkt } from '../model/Tidpunkt.js';

export default function Tillfallesvy({ tillfallen }) {
  return (
    <table>
      <thead>
        <tr>
          {['Nr', 'Fordon', 'Zon', 'Start', 'Slut', 'Avgift', 'Status'].map((namn) => (
            <th key={namn} scope="col">{namn}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {[...tillfallen].sort((a, b) => a.nr - b.nr).map((tillfalle) => (
          <Tillfallesrad key={tillfalle.nr} tillfalle={tillfalle} />
        ))}
      </tbody>
    </table>
  );
}

function Tillfallesrad({ tillfalle }) {
  const statustexter = {
    [Status.PAGAENDE]: 'Pågående', [Status.AVSLUTAT]: 'Avslutat', [Status.BETALT]: 'Betalt',
  };
  return (
    <tr>
      <td>{tillfalle.nr}</td>
      <td>{tillfalle.fordon.regnr}</td>
      <td>{tillfalle.zon.kod}</td>
      <td>{Tidpunkt.formateraTidpunkt(tillfalle.start)}</td>
      <td>{tillfalle.slut === null ? '–' : Tidpunkt.formateraTidpunkt(tillfalle.slut)}</td>
      <td>{tillfalle.avgift === null ? '–' : `${tillfalle.avgift} kr`}</td>
      <td>{statustexter[tillfalle.status]}</td>
    </tr>
  );
}
