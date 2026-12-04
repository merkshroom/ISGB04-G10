import { useRef, useState } from 'react';
import { Filhanterare } from '../storage/Filhanterare.js';
import { feltext } from './feltext.js';

export function useOppnaFil(system) {
  const filvaljare = useRef(null);
  const [meddelande, setMeddelande] = useState(null);
  const [osparadeAndringar, setOsparadeAndringar] = useState(false);

  async function oppnaFil(event) {
    const falt = event.currentTarget;
    const fil = falt.files[0];
    if (!fil) return;
    try {
      const data = await new Filhanterare().oppna(fil);
      system.ersattData(data);
      setOsparadeAndringar(false);
      setMeddelande({
        typ: 'klart',
        text: `Klart: Filen ${fil.name} har öppnats: ${system.zoner.length} zoner, ${system.fordon.length} fordon och ${system.tillfallen.length} tillfällen.`,
      });
    } catch (fel) {
      setMeddelande({ typ: 'fel', text: feltext(fel, fil.name) });
    } finally {
      falt.value = '';
    }
  }

  function oppnaFilvaljare() {
    filvaljare.current.click();
  }

  return { filvaljare, oppnaFil, oppnaFilvaljare, meddelande, setMeddelande, osparadeAndringar };
}
