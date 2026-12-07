import { useInmatningsformular } from './useInmatningsformular.js';
import { fordonsalternativ, zonalternativ } from './Forslagslistor.jsx';

export default function Startformular(props) {
  const { formularRef, felFalt, hanteraSpara, hanteraTangent } = useInmatningsformular({
    ...props, faltetiketter: { regnr: 'Fordon', zonkod: 'Zon', datum: 'Startdatum', klockslag: 'Starttid' },
  });
  return (
    <form ref={formularRef} noValidate aria-label="Starta tillfälle"
      onSubmit={hanteraSpara} onKeyDown={hanteraTangent}>
      <h3>Starta tillfälle</h3>
      <label>Fordon
        <select name="regnr" defaultValue="" aria-invalid={felFalt === 'regnr' || undefined}>
          <option value="">Välj fordon</option>
          {fordonsalternativ(props.system.fordon).map(({ value, text }) => (
            <option key={value} value={value}>{text}</option>
          ))}
        </select>
      </label>
      <label>Zon
        <select name="zonkod" defaultValue="" aria-invalid={felFalt === 'zonkod' || undefined}>
          <option value="">Välj zon</option>
          {zonalternativ(props.system.zoner).map(({ value, text }) => (
            <option key={value} value={value}>{text}</option>
          ))}
        </select>
      </label>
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
