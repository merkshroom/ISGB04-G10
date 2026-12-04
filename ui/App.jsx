import { useState } from 'react';
import { Parkeringssystem } from '../logic/Parkeringssystem.js';
import Rubrikrad from './Rubrikrad.jsx';
import Menyrad from './Menyrad.jsx';
import Meddelanderuta from './Meddelanderuta.jsx';
import Startvy from './Startvy.jsx';
import Tillfallesvy from './Tillfallesvy.jsx';
import Filvaljare from './Filvaljare.jsx';
import Zonvy from './Zonvy.jsx';
import Fordonsvy from './Fordonsvy.jsx';
import { useOppnaFil } from './useOppnaFil.js';
import { feltext } from './feltext.js';
import { kvittotext } from './kvittotext.js';
import './app.css';

export default function App() {
  const [system] = useState(() => new Parkeringssystem());
  const [aktivVy, setAktivVy] = useState('Start');
  const [osparadeAndringar, setOsparadeAndringar] = useState(false);
  const [meddelande, setMeddelande] = useState(null);
  const [, setRevision] = useState(0);
  const { filvaljare, oppnaFil, oppnaFilvaljare } = useOppnaFil(system,
    (filnamn) => visaKvitto('K13', {
      filnamn, zoner: system.zoner.length,
      fordon: system.fordon.length, tillfallen: system.tillfallen.length,
    }, false), visaFel);
  const antal = {
    zoner: system.zoner.length,
    fordon: system.fordon.length,
    tillfallen: system.tillfallen.length,
  };

  function visaKvitto(kod, objekt, osparat = true) {
    setOsparadeAndringar(osparat);
    setRevision((revision) => revision + 1);
    setMeddelande({ typ: 'klart', text: kvittotext(kod, objekt) });
  }

  function visaFel(fel, filnamn) {
    setMeddelande({ typ: 'fel', text: feltext(fel, filnamn) });
  }

  const vyProps = {
    system, onAndring: visaKvitto, onFel: visaFel, onRensa: () => setMeddelande(null),
  };

  function valjVy(namn) {
    setMeddelande(null);
    if (namn === 'Öppna') oppnaFilvaljare();
    else setAktivVy(namn);
  }

  return (
    <div className="app-skal">
      <Rubrikrad osparadeAndringar={osparadeAndringar} />
      <Menyrad aktivVy={aktivVy} onVal={valjVy} />
      <Filvaljare filvaljareRef={filvaljare} onChange={oppnaFil} />
      <Meddelanderuta meddelande={meddelande?.text ?? ''} typ={meddelande?.typ} />
      <main>
        <h2>{aktivVy}</h2>
        {aktivVy === 'Start' && <Startvy antal={antal} />}
        {aktivVy === 'Tillfällen' && <Tillfallesvy tillfallen={system.tillfallen} />}
        {aktivVy === 'Zoner' && <Zonvy {...vyProps} />}
        {aktivVy === 'Fordon' && <Fordonsvy {...vyProps} />}
      </main>
    </div>
  );
}
