import { useState } from 'react';
import { Parkeringssystem } from '../logic/Parkeringssystem.js';
import Rubrikrad from './Rubrikrad.jsx';
import Menyrad from './Menyrad.jsx';
import Meddelanderuta from './Meddelanderuta.jsx';
import Startvy from './Startvy.jsx';
import './app.css';

export default function App() {
  const [system] = useState(() => new Parkeringssystem());
  const [aktivVy, setAktivVy] = useState('Start');
  const [osparadeAndringar] = useState(false);
  const antal = {
    zoner: system.zoner.length,
    fordon: system.fordon.length,
    tillfallen: system.tillfallen.length,
  };

  return (
    <div className="app-skal">
      <Rubrikrad osparadeAndringar={osparadeAndringar} />
      <Menyrad aktivVy={aktivVy} onVal={setAktivVy} />
      <Meddelanderuta meddelande="" />
      <main>
        <h2>{aktivVy}</h2>
        {aktivVy === 'Start' && <Startvy antal={antal} />}
        {aktivVy === 'Zoner' && antal.zoner === 0 && (
          <p>Inga zoner finns. Välj Lägg till zon.</p>
        )}
      </main>
    </div>
  );
}
