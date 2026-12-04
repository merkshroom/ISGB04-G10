import { Zontyp } from '../model/zontyper.js';
import { useInmatningsformular } from './useInmatningsformular.js';

export default function Zonformular(props) {
  const { formularRef, felFalt, hanteraSpara, hanteraTangent } = useInmatningsformular(props);
  return (
    <form ref={formularRef} onSubmit={hanteraSpara} onKeyDown={hanteraTangent}
      noValidate aria-label="Lägg till zon">
      <h3>Lägg till zon</h3>
      <label>Zonkod
        <input name="zonkod" aria-invalid={felFalt === 'zonkod' || undefined} />
      </label>
      <label>Gatunamn
        <input name="gatunamn" aria-invalid={felFalt === 'gatunamn' || undefined} />
      </label>
      <label>Zontyp
        <select name="zontyp" defaultValue="" aria-invalid={felFalt === 'zontyp' || undefined}>
          <option value="">Välj zontyp</option>
          {Zontyp.listaZontyper().map((kod) => <option key={kod} value={kod}>{kod}</option>)}
        </select>
      </label>
      <div className="formular-knappar">
        <button type="submit">Lägg till</button>
        <button type="button" onClick={props.onAvbryt}>Avbryt</button>
      </div>
    </form>
  );
}
