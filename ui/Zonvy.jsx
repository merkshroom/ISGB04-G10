import { useState } from 'react';
import Zonformular from './Zonformular.jsx';
import { zonTillagd, zonAndrad, zonBorttagen } from './kvittotext.js';

export default function Zonvy({ system, onAndring, onFel, onRensa, onBekrafta }) {
  const [formular, setFormular] = useState(null);
  const zoner = system.zoner.sort((a, b) => a.kod.localeCompare(b.kod, 'sv'));

  function spara(indata) {
    if (formular.zon) {
      const zon = system.andraZon(formular.zon.kod, indata.gatunamn);
      onAndring(zonAndrad(zon));
    } else {
      const zon = system.laggTillZon(indata.zonkod, indata.gatunamn, indata.zontyp);
      onAndring(zonTillagd(zon));
    }
    setFormular(null);
  }

  function visaFormular(nasta) {
    onRensa();
    setFormular(nasta);
  }

  function taBort(zon) {
    setFormular(null);
    onBekrafta(`Ta bort zonen ${zon.kod} ${zon.gatunamn} (${zon.zontyp.kod})? Betalda tillfällen i zonen tas också bort. Det går inte att ångra.`, () => {
      const antalFore = system.tillfallen.length;
      system.taBortZon(zon.kod);
      onAndring(zonBorttagen(zon, antalFore - system.tillfallen.length));
    });
  }

  return (
    <>
      {zoner.length === 0 && <p>Inga zoner finns. Välj Lägg till zon.</p>}
      <table>
        <thead><tr><th scope="col">Zonkod</th><th scope="col">Gatunamn</th><th scope="col">Zontyp</th><td /></tr></thead>
        <tbody>
          {zoner.map((zon) => (
            <tr key={zon.kod}>
              <td>{zon.kod}</td><td>{zon.gatunamn}</td><td>{zon.zontyp.kod}</td>
              <td className="radknappar">
                <button type="button" onClick={() => visaFormular({ zon })}>Ändra</button>
                <button type="button" onClick={() => taBort(zon)}>Ta bort</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button type="button" onClick={() => visaFormular({})}>Lägg till zon</button>
      {formular && <Zonformular key={formular.zon?.kod ?? 'ny'} zon={formular.zon}
        onSpara={spara} onFel={onFel} onAvbryt={() => visaFormular(null)} />}
    </>
  );
}
