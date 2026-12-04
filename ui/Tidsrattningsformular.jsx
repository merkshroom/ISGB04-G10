import { Tidpunkt } from '../model/Tidpunkt.js';
import { useInmatningsformular } from './useInmatningsformular.js';

export default function Tidsrattningsformular({ tillfalle, typ, ...props }) {
  const start = typ === 'start';
  const knapptext = start ? 'Rätta starttid' : 'Ändra sluttid';
  const datumetikett = start ? 'Startdatum' : 'Slutdatum';
  const tidsetikett = start ? 'Starttid' : 'Sluttid';
  const tidpunkt = start ? tillfalle.start : tillfalle.slut;
  const [datum, klockslag] = tidpunkt === null ? ['', ''] : Tidpunkt.formateraTidpunkt(tidpunkt).split(' ');
  const rubrik = `${knapptext} för tillfälle ${tillfalle.nr}`;
  const { formularRef, felFalt, hanteraSpara, hanteraTangent } = useInmatningsformular({
    ...props, faltetiketter: { datum: datumetikett, klockslag: tidsetikett },
  });

  return (
    <form ref={formularRef} noValidate aria-label={rubrik}
      onSubmit={hanteraSpara} onKeyDown={hanteraTangent}>
      <h3>{rubrik}</h3>
      {!start && <p>Start: {Tidpunkt.formateraTidpunkt(tillfalle.start)}</p>}
      <label>{datumetikett}
        <input name="datum" defaultValue={datum} placeholder="ÅÅÅÅ-MM-DD"
          aria-invalid={felFalt === 'datum' || undefined} />
      </label>
      <label>{tidsetikett}
        <input name="klockslag" defaultValue={klockslag} placeholder="HH:MM"
          aria-invalid={felFalt === 'klockslag' || undefined} />
      </label>
      <div className="formular-knappar">
        <button type="submit">{knapptext}</button>
        <button type="button" onClick={props.onAvbryt}>Avbryt</button>
      </div>
    </form>
  );
}
