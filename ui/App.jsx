import { useState } from 'react';
import { Parkeringssystem } from '../logic/Parkeringssystem.js';
import Rubrikrad from './Rubrikrad.jsx';
import Menyrad from './Menyrad.jsx';
import Meddelanderuta from './Meddelanderuta.jsx';
import Startvy from './Startvy.jsx';
import Tillfallesvy from './Tillfallesvy.jsx';
import Filvaljare from './Filvaljare.jsx';
import { useOppnaFil } from './useOppnaFil.js';
import './app.css';

export default function App() {
  const [system] = useState(() => new Parkeringssystem());
  const [aktivVy, setAktivVy] = useState('Start');
  const { filvaljare, oppnaFil, oppnaFilvaljare, osparadeAndringar,
    meddelande, setMeddelande } = useOppnaFil(system);
  const antal = {
    zoner: system.zoner.length,
    fordon: system.fordon.length,
    tillfallen: system.tillfallen.length,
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
        {aktivVy === 'Zoner' && antal.zoner === 0 && (
          <p>Inga zoner finns. Välj Lägg till zon.</p>
        )}
      </main>
    </div>
  );
}
