import { useInmatningsformular } from './useInmatningsformular.js';

export default function Sparvy({ filnamn, ...props }) {
  const { formularRef, felFalt, hanteraSpara, hanteraTangent } = useInmatningsformular(props);
  return (
    <section>
      <h2>Spara</h2>
      <form ref={formularRef} noValidate aria-label="Spara"
        onSubmit={hanteraSpara} onKeyDown={hanteraTangent}>
        <label>Filnamn
          <input name="filnamn" defaultValue={filnamn}
            aria-invalid={felFalt === 'filnamn' || undefined} />
        </label>
        <div className="formular-knappar">
          <button type="submit">Spara till fil</button>
          <button type="button" onClick={props.onAvbryt}>Avbryt</button>
        </div>
      </form>
    </section>
  );
}
