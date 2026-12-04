import { useInmatningsformular } from './useInmatningsformular.js';
import { exporteraCsvText, exporteraText } from './informationstext.js';

export default function Exportformular({ datum, ...props }) {
  const { formularRef, felFalt, hanteraSpara, hanteraTangent } = useInmatningsformular(props);
  return (
    <form ref={formularRef} noValidate aria-label={exporteraCsvText()}
      onSubmit={hanteraSpara} onKeyDown={hanteraTangent}>
      <label>Filnamn
        <input name="filnamn" defaultValue={`dygnsrapport-${datum}.csv`}
          aria-invalid={felFalt === 'filnamn' || undefined} />
      </label>
      <div className="formular-knappar">
        <button type="submit">{exporteraText()}</button>
        <button type="button" onClick={props.onAvbryt}>Avbryt</button>
      </div>
    </form>
  );
}
