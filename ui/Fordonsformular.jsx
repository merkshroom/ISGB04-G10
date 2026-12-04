import { useInmatningsformular } from './useInmatningsformular.js';

export default function Fordonsformular(props) {
  const { formularRef, felFalt, hanteraSpara, hanteraTangent } = useInmatningsformular(props);
  return (
    <form ref={formularRef} onSubmit={hanteraSpara} onKeyDown={hanteraTangent}
      noValidate aria-label="Lägg till fordon">
      <h3>Lägg till fordon</h3>
      <label>Registreringsnummer
        <input name="regnr" placeholder="AAA 111" aria-invalid={felFalt === 'regnr' || undefined} />
      </label>
      <label>Beskrivning
        <input name="beskrivning" aria-invalid={felFalt === 'beskrivning' || undefined} />
      </label>
      <div className="formular-knappar">
        <button type="submit">Lägg till</button>
        <button type="button" onClick={props.onAvbryt}>Avbryt</button>
      </div>
    </form>
  );
}
