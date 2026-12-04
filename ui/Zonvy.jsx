import { useState } from 'react';
import Zonformular from './Zonformular.jsx';

export default function Zonvy({ system, onAndring, onFel, onRensa }) {
  const [visarFormular, setVisarFormular] = useState(false);
  const zoner = system.zoner.sort((a, b) => a.kod < b.kod ? -1 : a.kod > b.kod ? 1 : 0);

  function spara(indata) {
    const zon = system.laggTillZon(indata.zonkod, indata.gatunamn, indata.zontyp);
    onAndring('K01', zon);
    setVisarFormular(false);
  }

  function visaFormular(visa) {
    onRensa();
    setVisarFormular(visa);
  }

  return (
    <>
      {zoner.length === 0 && <p>Inga zoner finns. Välj Lägg till zon.</p>}
      <table>
        <thead><tr><th scope="col">Zonkod</th><th scope="col">Gatunamn</th><th scope="col">Zontyp</th></tr></thead>
        <tbody>
          {zoner.map((zon) => (
            <tr key={zon.kod}><td>{zon.kod}</td><td>{zon.gatunamn}</td><td>{zon.zontyp.kod}</td></tr>
          ))}
        </tbody>
      </table>
      <button type="button" onClick={() => visaFormular(true)}>Lägg till zon</button>
      {visarFormular && <Zonformular onSpara={spara} onFel={onFel} onAvbryt={() => visaFormular(false)} />}
    </>
  );
}
