import { useId } from 'react';
import { useInmatningsformular } from './useInmatningsformular.js';
import { Fordonsforslag, Zonforslag } from './Forslagslistor.jsx';

export default function Startformular(props) {
  const fordonListaId = useId();
  const zonListaId = useId();
  const { formularRef, felFalt, hanteraSpara, hanteraTangent } = useInmatningsformular({
    ...props, faltetiketter: { regnr: 'Fordon', zonkod: 'Zon', datum: 'Startdatum', klockslag: 'Starttid' },
  });
  return (
    <form ref={formularRef} noValidate aria-label="Starta tillfälle"
      onSubmit={hanteraSpara} onKeyDown={hanteraTangent}>
      <h3>Starta tillfälle</h3>
      <label>Fordon
        <input name="regnr" list={fordonListaId} aria-invalid={felFalt === 'regnr' || undefined} />
      </label>
      <Fordonsforslag id={fordonListaId} fordon={props.system.fordon} />
      <label>Zon
        <input name="zonkod" list={zonListaId} aria-invalid={felFalt === 'zonkod' || undefined} />
      </label>
      <Zonforslag id={zonListaId} zoner={props.system.zoner} />
      <label>Startdatum
        <input name="datum" placeholder="ÅÅÅÅ-MM-DD" aria-invalid={felFalt === 'datum' || undefined} />
      </label>
      <label>Starttid
        <input name="klockslag" placeholder="HH:MM" aria-invalid={felFalt === 'klockslag' || undefined} />
      </label>
      <div className="formular-knappar">
        <button type="submit">Starta</button>
        <button type="button" onClick={props.onAvbryt}>Avbryt</button>
      </div>
    </form>
  );
}
