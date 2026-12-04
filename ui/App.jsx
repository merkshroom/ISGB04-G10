import { useState } from 'react';
import { Parkeringssystem } from '../logic/Parkeringssystem.js';
import Rubrikrad from './Rubrikrad.jsx';
import Menyrad from './Menyrad.jsx';
import Meddelanderuta from './Meddelanderuta.jsx';
import Startvy from './Startvy.jsx';
import Tillfallesomrade from './Tillfallesomrade.jsx';
import Filvaljare from './Filvaljare.jsx';
import Zonvy from './Zonvy.jsx';
import Fordonsvy from './Fordonsvy.jsx';
import { useOppnaFil } from './useOppnaFil.js';
import { feltext } from './feltext.js';
import { filOppnad } from './kvittotext.js';
import { useBekraftelse } from './useBekraftelse.js';
import Bekraftelsedialog from './Bekraftelsedialog.jsx';
import './app.css';

export default function App() {
  const [system] = useState(() => new Parkeringssystem());
  const [vy, setVy] = useState({ namn: 'Start', regnr: null, nyckel: 0 });
  const aktivVy = vy.namn;
  const [osparadeAndringar, setOsparadeAndringar] = useState(false);
  const [meddelande, setMeddelande] = useState(null);
  const [, setRevision] = useState(0);
  const rensaMeddelande = () => setMeddelande(null);
  const { dialog, visaDialog, stangDialog, bekrafta } = useBekraftelse(visaFel, rensaMeddelande);
  const { filvaljare, oppnaFil, oppnaFilvaljare } = useOppnaFil(system,
    (filnamn) => {
      visaKvitto(filOppnad(filnamn, system), false);
      setVy((foregaende) => ({ ...foregaende, regnr: null, nyckel: foregaende.nyckel + 1 }));
    }, visaFel);
  const antal = {
    zoner: system.zoner.length,
    fordon: system.fordon.length,
    tillfallen: system.tillfallen.length,
  };

  function visaKvitto(text, osparat = true) {
    setOsparadeAndringar(osparat);
    setRevision((revision) => revision + 1);
    setMeddelande({ typ: 'klart', text });
  }

  function visaFel(fel, filnamn, etiketter) {
    setMeddelande({ typ: 'fel', text: feltext(fel, filnamn, etiketter) });
  }

  const vyProps = {
    system, onAndring: visaKvitto, onFel: visaFel, onRensa: rensaMeddelande,
    onBekrafta: visaDialog,
  };

  function valjVy(namn, regnr = null) {
    setMeddelande(null);
    if (namn === 'Öppna') oppnaFilvaljare();
    else setVy((foregaende) => ({ namn, regnr, nyckel: foregaende.nyckel + 1 }));
  }

  return (
    <div className="app-skal">
      <Rubrikrad osparadeAndringar={osparadeAndringar} />
      <Menyrad aktivVy={aktivVy} onVal={valjVy} sparrad={Boolean(dialog)} />
      <Filvaljare filvaljareRef={filvaljare} onChange={oppnaFil} />
      <Meddelanderuta meddelande={meddelande?.text ?? ''} typ={meddelande?.typ} />
      <main inert={Boolean(dialog)}>
        {aktivVy !== 'Tillfällen' && <h2>{aktivVy}</h2>}
        {aktivVy === 'Start' && <Startvy antal={antal} />}
        {aktivVy === 'Tillfällen' && <Tillfallesomrade key={vy.nyckel} regnr={vy.regnr} {...vyProps} />}
        {aktivVy === 'Zoner' && <Zonvy {...vyProps} />}
        {aktivVy === 'Fordon' && <Fordonsvy {...vyProps} onTillfallen={(regnr) => valjVy('Tillfällen', regnr)} />}
      </main>
      {dialog && <Bekraftelsedialog text={dialog.text} knapptext={dialog.knapptext}
        onBekrafta={bekrafta} onAvbryt={stangDialog} />}
    </div>
  );
}
