import { useId } from 'react';
import Tillfallesvy from './Tillfallesvy.jsx';
import { Fordonsforslag } from './Forslagslistor.jsx';
import { useInmatningsformular } from './useInmatningsformular.js';
import {
  fordonstillfallenText, fordonstillfallenRubrik, ingaFordonstillfallenText,
  registreringsnummerText, visaFordonText,
} from './informationstext.js';

export default function Fordonstillfallesvy({ system, regnr, onVisa, onValj, onFel, onRensa, onTillbaka }) {
  const listaId = useId();
  const { formularRef, felFalt, hanteraSpara, hanteraTangent } = useInmatningsformular({
    onSpara: visa, onFel, onAvbryt: onTillbaka,
  });
  const fordon = regnr === null ? null : system.hamtaFordon(regnr);
  const tillfallen = fordon ? system.listaTillfallen(fordon.regnr) : [];

  function visa(indata) {
    onVisa(null);
    const valtFordon = system.hamtaFordon(indata.regnr);
    onVisa(valtFordon.regnr);
    onRensa();
  }

  return (
    <>
      <h2>{fordon ? fordonstillfallenText(fordon) : fordonstillfallenRubrik()}</h2>
      {fordon && tillfallen.length > 0 && <Tillfallesvy tillfallen={tillfallen} fordon onValj={onValj} />}
      {fordon && tillfallen.length === 0 && <p>{ingaFordonstillfallenText(fordon)}</p>}
      <form ref={formularRef} noValidate aria-label={fordonstillfallenRubrik()}
        onSubmit={hanteraSpara} onKeyDown={hanteraTangent}>
        <label>{registreringsnummerText()}
          <input name="regnr" list={listaId} defaultValue={regnr ?? ''}
            aria-invalid={felFalt === 'regnr' || undefined} />
        </label>
        <Fordonsforslag id={listaId} fordon={system.fordon} />
        <button type="submit">{visaFordonText()}</button>
      </form>
    </>
  );
}
