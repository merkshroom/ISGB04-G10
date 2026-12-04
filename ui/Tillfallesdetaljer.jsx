import { Tidpunkt } from '../model/Tidpunkt.js';
import { Status } from '../model/Status.js';

export default function Tillfallesdetaljer({
  tillfalle, onAvsluta, onBetala, onTillbaka, onRattaStarttid, onAndraSluttid,
}) {
  const statusar = [
    [Status.PAGAENDE, 'Pågående'], [Status.AVSLUTAT, 'Avslutat'], [Status.BETALT, 'Betalt'],
  ];
  return (
    <section>
      <h2>Tillfälle {tillfalle.nr}</h2>
      <p aria-label="Statuskedja">
        {statusar.map(([status, text], index) => (
          <span key={status}>
            {index > 0 && ' → '}
            <span aria-current={tillfalle.status === status ? 'step' : undefined}>{text}</span>
          </span>
        ))}
      </p>
      <dl>
        <dt>Fordon</dt><dd>{tillfalle.fordon.regnr} – {tillfalle.fordon.beskrivning}</dd>
        <dt>Zon</dt><dd>{tillfalle.zon.kod} {tillfalle.zon.gatunamn} ({tillfalle.zon.zontyp.kod})</dd>
        <dt>Start</dt><dd>{Tidpunkt.formateraTidpunkt(tillfalle.start)}</dd>
        <dt>Slut</dt><dd>{tillfalle.slut === null ? '–' : Tidpunkt.formateraTidpunkt(tillfalle.slut)}</dd>
        <dt>Avgift</dt><dd>{tillfalle.avgift === null ? '–' : `${tillfalle.avgift} kr`}</dd>
      </dl>
      <div className="formular-knappar">
        <button type="button" onClick={onAvsluta}>Avsluta tillfälle</button>
        <button type="button" onClick={onBetala}>Registrera betalning</button>
        <button type="button" onClick={onRattaStarttid}>Rätta starttid</button>
        <button type="button" onClick={onAndraSluttid}>Ändra sluttid</button>
        <button type="button" onClick={onTillbaka}>Tillbaka</button>
      </div>
    </section>
  );
}
