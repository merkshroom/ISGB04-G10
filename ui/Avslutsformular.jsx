import { Tidpunkt } from '../model/Tidpunkt.js';
import { useInmatningsformular } from './useInmatningsformular.js';

export default function Avslutsformular({ tillfalle, ...props }) {
  const { formularRef, felFalt, hanteraSpara, hanteraTangent } = useInmatningsformular({
    ...props, faltetiketter: { datum: 'Slutdatum', klockslag: 'Sluttid' },
  });
  return (
    <form ref={formularRef} noValidate aria-label={`Avsluta tillfälle ${tillfalle.nr}`}
      onSubmit={hanteraSpara} onKeyDown={hanteraTangent}>
      <h3>Avsluta tillfälle {tillfalle.nr}</h3>
      <p>Fordon: {tillfalle.fordon.regnr}. Zon: {tillfalle.zon.kod}.</p>
      <p>Start: {Tidpunkt.formateraTidpunkt(tillfalle.start)}</p>
      <label>Slutdatum
        <input name="datum" placeholder="ÅÅÅÅ-MM-DD" aria-invalid={felFalt === 'datum' || undefined} />
      </label>
      <label>Sluttid
        <input name="klockslag" placeholder="HH:MM" aria-invalid={felFalt === 'klockslag' || undefined} />
      </label>
      <div className="formular-knappar">
        <button type="submit">Avsluta tillfälle</button>
        <button type="button" onClick={props.onAvbryt}>Avbryt</button>
      </div>
    </form>
  );
}
