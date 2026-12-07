import { useInmatningsformular } from './useInmatningsformular.js';
import { miljoklasser, andradMiljoklassText } from './informationstext.js';

export default function Fordonsformular(props) {
  const { formularRef, felFalt, hanteraSpara, hanteraTangent } = useInmatningsformular(props);
  const { fordon } = props;
  const knapptext = fordon ? 'Ändra' : 'Lägg till';
  return (
    <form ref={formularRef} onSubmit={hanteraSpara} onKeyDown={hanteraTangent}
      noValidate aria-label={`${knapptext} fordon`}>
      <h3>{knapptext} fordon</h3>
      <label>Registreringsnummer
        <input name="regnr" placeholder="AAA 111" defaultValue={fordon?.regnr ?? ''}
          readOnly={Boolean(fordon)} aria-invalid={felFalt === 'regnr' || undefined} />
      </label>
      <label>Beskrivning
        <input name="beskrivning" defaultValue={fordon?.beskrivning ?? ''}
          aria-invalid={felFalt === 'beskrivning' || undefined} />
      </label>
      <label>Miljöklass
        <select name="miljoklass" defaultValue={fordon?.miljoklass ?? 'Övrig'}
          aria-invalid={felFalt === 'miljoklass' || undefined}
          aria-describedby={fordon ? 'miljoklass-information' : undefined}>
          {miljoklasser().map((klass) => <option key={klass} value={klass}>{klass}</option>)}
        </select>
      </label>
      {fordon && <p id="miljoklass-information">{andradMiljoklassText()}</p>}
      <div className="formular-knappar">
        <button type="submit">{knapptext}</button>
        <button type="button" onClick={props.onAvbryt}>Avbryt</button>
      </div>
    </form>
  );
}
