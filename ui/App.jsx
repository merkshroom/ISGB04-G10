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
import { useProgramflode } from './useProgramflode.js';
import Dygnsrapportvy from './Dygnsrapportvy.jsx';
import Sparvy from './Sparvy.jsx';
import { avslutatText } from './informationstext.js';
import Bekraftelsedialog from './Bekraftelsedialog.jsx';
import './app.css';

export default function App() {
  const [system] = useState(() => new Parkeringssystem());
  const {
    vy, valjVy, osparadeAndringar, meddelande, filnamn, sparvy, avslutat,
    dialog, stangDialog, bekrafta, filval, spara, avbrytSpara, vyProps,
  } = useProgramflode(system);
  const aktivVy = vy.namn;
  const antal = {
    zoner: system.zoner.length,
    fordon: system.fordon.length,
    tillfallen: system.tillfallen.length,
  };

  return (
    <div className="app-skal">
      <Rubrikrad osparadeAndringar={osparadeAndringar} />
      <Menyrad aktivVy={sparvy ? 'Spara' : aktivVy} onVal={valjVy} sparrad={Boolean(dialog) || avslutat} />
      <Filvaljare filvaljareRef={filval.filvaljare} onChange={filval.oppnaFil}
        onAvbrutet={filval.avbrytFilval} />
      <Meddelanderuta meddelande={meddelande?.text ?? ''} typ={meddelande?.typ} />
      <main inert={Boolean(dialog)}>
        <div hidden={sparvy || avslutat}>
          {aktivVy !== 'Tillfällen' && <h2>{aktivVy}</h2>}
          {aktivVy === 'Start' && <Startvy antal={antal} />}
          {aktivVy === 'Tillfällen' && <Tillfallesomrade key={vy.nyckel} regnr={vy.regnr} {...vyProps} />}
          {aktivVy === 'Zoner' && <Zonvy {...vyProps} />}
          {aktivVy === 'Fordon' && <Fordonsvy {...vyProps} onTillfallen={(regnr) => valjVy('Tillfällen', regnr)} />}
          {aktivVy === 'Dygnsrapport' && <Dygnsrapportvy key={vy.nyckel} {...vyProps} />}
        </div>
        {sparvy && <Sparvy key={filnamn} filnamn={filnamn} onSpara={spara}
          onFel={vyProps.onFel} onAvbryt={avbrytSpara} />}
        {avslutat && <p>{avslutatText()}</p>}
      </main>
      {dialog && <Bekraftelsedialog text={dialog.text} knappar={dialog.knappar}
        onBekrafta={bekrafta} onAvbryt={stangDialog} />}
    </div>
  );
}
