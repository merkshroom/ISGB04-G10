import { useState } from 'react';
import { useOppnaFil } from './useOppnaFil.js';
import { useBekraftelse } from './useBekraftelse.js';
import { feltext } from './feltext.js';
import { filOppnad, filSparad } from './kvittotext.js';
import { avslutaText, avslutaMedAndringarText, oppnaMedAndringarText } from './dialogtext.js';
import { oppnaAvbrotsText } from './informationstext.js';
import { sparaFil } from './sparaFil.js';

export function useProgramflode(system) {
  const [vy, setVy] = useState({ namn: 'Start', regnr: null, nyckel: 0 });
  const [osparadeAndringar, setOsparadeAndringar] = useState(false);
  const [meddelande, setMeddelande] = useState(null);
  const [filnamn, setFilnamn] = useState('');
  const [sparvy, setSparvy] = useState(false);
  const [avslutaEfterSparning, setAvslutaEfterSparning] = useState(false);
  const [avslutat, setAvslutat] = useState(false);
  const [, setRevision] = useState(0);
  const rensaMeddelande = () => setMeddelande(null);
  const { dialog, visaDialog, stangDialog, bekrafta } = useBekraftelse(visaFel, rensaMeddelande);
  const filval = useOppnaFil(system, (namn) => {
    setFilnamn(namn);
    visaKvitto(filOppnad(namn, system), false);
    setVy((foregaende) => ({ ...foregaende, regnr: null, nyckel: foregaende.nyckel + 1 }));
  }, visaFel, () => setMeddelande({ typ: 'neutral', text: oppnaAvbrotsText() }));

  function visaKvitto(text, osparat = true) {
    setOsparadeAndringar(osparat);
    setRevision((revision) => revision + 1);
    visaBesked(text);
  }

  function visaBesked(text) {
    setMeddelande({ typ: 'klart', text });
  }

  function visaFel(fel, namn, etiketter) {
    setMeddelande({ typ: 'fel', text: feltext(fel, namn, etiketter) });
  }

  function visaSpara(avslutaSedan = false) {
    rensaMeddelande();
    setAvslutaEfterSparning(avslutaSedan);
    setSparvy(true);
  }

  function avbrytSpara() {
    rensaMeddelande();
    setAvslutaEfterSparning(false);
    setSparvy(false);
  }

  function spara({ filnamn: namn }) {
    sparaFil(system, namn);
    setFilnamn(namn);
    visaKvitto(filSparad(namn), false);
    setSparvy(false);
    if (avslutaEfterSparning) setAvslutat(true);
    setAvslutaEfterSparning(false);
  }

  function avsluta() {
    rensaMeddelande();
    setAvslutat(true);
    setSparvy(false);
  }

  function fragaOmAvslut() {
    if (osparadeAndringar) {
      visaDialog(avslutaMedAndringarText(), () => visaSpara(true), 'Spara och avsluta', [
        { text: 'Avsluta utan att spara', atgard: avsluta },
      ]);
    } else {
      visaDialog(avslutaText(), avsluta, 'Avsluta');
    }
  }

  function fragaOmOppna() {
    if (osparadeAndringar) {
      visaDialog(oppnaMedAndringarText(), filval.oppnaFilvaljare, 'Fortsätt utan att spara');
    } else {
      filval.oppnaFilvaljare();
    }
  }

  function valjVy(namn, regnr = null) {
    rensaMeddelande();
    if (namn === 'Öppna') fragaOmOppna();
    else if (namn === 'Spara') visaSpara();
    else if (namn === 'Avsluta') fragaOmAvslut();
    else {
      setSparvy(false);
      setAvslutaEfterSparning(false);
      setVy((foregaende) => ({ namn, regnr, nyckel: foregaende.nyckel + 1 }));
    }
  }

  return {
    vy, valjVy, osparadeAndringar, meddelande, filnamn, sparvy, avslutat,
    dialog, stangDialog, bekrafta, filval, spara, avbrytSpara,
    vyProps: { system, onAndring: visaKvitto, onKvitto: visaBesked, onFel: visaFel,
      onRensa: rensaMeddelande, onBekrafta: visaDialog },
  };
}
