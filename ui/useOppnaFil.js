import { useRef } from 'react';
import { Filhanterare } from '../storage/Filhanterare.js';
import { migreraVersion1 } from '../logic/Filmigrering.js';

export function useOppnaFil(system, onOppnad, onFel, onAvbrutet) {
  const filvaljare = useRef(null);

  async function oppnaFil(event) {
    const falt = event.currentTarget;
    const fil = falt.files[0];
    if (!fil) {
      onAvbrutet();
      return;
    }
    try {
      const data = await new Filhanterare().oppna(fil);
      system.ersattData(data.version === 1 ? migreraVersion1(data) : data);
      onOppnad(fil.name);
    } catch (fel) {
      onFel(fel, fil.name);
    } finally {
      falt.value = '';
    }
  }

  function oppnaFilvaljare() {
    filvaljare.current.click();
  }

  return { filvaljare, oppnaFil, oppnaFilvaljare, avbrytFilval: onAvbrutet };
}
