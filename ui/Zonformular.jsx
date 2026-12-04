import { Zontyp } from '../model/zontyper.js';
import { useInmatningsformular } from './useInmatningsformular.js';

export default function Zonformular(props) {
  const { formularRef, felFalt, hanteraSpara, hanteraTangent } = useInmatningsformular(props);
  const { zon } = props;
  const knapptext = zon ? 'Ändra' : 'Lägg till';
  return (
    <form ref={formularRef} onSubmit={hanteraSpara} onKeyDown={hanteraTangent}
      noValidate aria-label={`${knapptext} zon`}>
      <h3>{knapptext} zon</h3>
      <label>Zonkod
        <input name="zonkod" defaultValue={zon?.kod ?? ''} readOnly={Boolean(zon)}
          aria-invalid={felFalt === 'zonkod' || undefined} />
      </label>
      <label>Gatunamn
        <input name="gatunamn" defaultValue={zon?.gatunamn ?? ''}
          aria-invalid={felFalt === 'gatunamn' || undefined} />
      </label>
      <label>Zontyp
        {zon ? <input name="zontyp" value={zon.zontyp.kod} readOnly /> :
        <select name="zontyp" defaultValue="" aria-invalid={felFalt === 'zontyp' || undefined}>
          <option value="">Välj zontyp</option>
          {Zontyp.listaZontyper().map((kod) => <option key={kod} value={kod}>{kod}</option>)}
        </select>}
      </label>
      <div className="formular-knappar">
        <button type="submit">{knapptext}</button>
        <button type="button" onClick={props.onAvbryt}>Avbryt</button>
      </div>
    </form>
  );
}
