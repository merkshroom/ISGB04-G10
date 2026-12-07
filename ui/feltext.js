import { Regelfel } from '../model/Regelfel.js';

export function feltext(fel, filnamn, etiketter = {}) {
  if (!(fel instanceof Regelfel)) return programfeltext(fel);
  const mall = felmallar()[fel.kod];
  if (!mall) return programfeltext(fel);
  const faltetiketter = {
    zonkod: 'Zonkod', gatunamn: 'Gatunamn', zontyp: 'Zontyp', regnr: 'Registreringsnummer',
    beskrivning: 'Beskrivning', datum: 'Datum', klockslag: 'Klockslag', filnamn: 'Filnamn',
    ...etiketter,
  };
  const varden = { ...fel.varden, filnamn };
  if (varden.falt) varden.falt = faltetiketter[varden.falt];
  return `Fel: ${mall.replace(/\{(\w+)\}/g, (_, nyckel) => String(varden[nyckel]))}`;
}

function programfeltext(fel) {
  return `Fel: Ett oväntat fel inträffade: ${fel?.message ?? String(fel)}. Inga data har ändrats.`;
}

function felmallar() {
  return {
    F01: 'Fordonet {regnr} finns inte. Lägg till det under Fordon först.',
    F02: 'Sluttiden får inte ligga före starttiden ({starttid}).',
    F03: 'Zonen {zonkod} finns inte. Välj en zon i listan eller lägg till den under Zoner.',
    F04: 'Tillfälle {nr} är Pågående och kan inte betalas. Avsluta tillfället först.',
    F05: 'Tillfälle {nr} är Betalt och kan inte avslutas.',
    F06: 'Fordonet {regnr} har redan ett Pågående tillfälle (nr {nr}). Avsluta det först.',
    F07: 'Ogiltigt registreringsnummer: "{regnr}". Ange tre bokstäver följda av tre siffror, till exempel AAA 111.',
    F08: 'Filen {filnamn} kunde inte öppnas. Rad {rad}: {orsak}. Data i programmet är oförändrade.',
    F09: 'Zonkoden {zonkod} finns redan.',
    F10: 'Fordonet {regnr} finns redan.',
    F11: 'Zonen {zonkod} kan inte tas bort eftersom den har tillfällen som är Pågående eller Avslutade.',
    F12: 'Fordonet {regnr} kan inte tas bort eftersom det har tillfällen som är Pågående eller Avslutade.',
    F13: 'Tillfälle {nr} är Betalt och kan inte ändras.',
    F14: 'Starttiden kan bara rättas för ett Pågående tillfälle. Tillfälle {nr} är Avslutat.',
    F15: 'Sluttiden kan bara ändras för ett Avslutat tillfälle. Tillfälle {nr} är Pågående. Välj Avsluta tillfälle.',
    F16: 'Tillfälle {nr} är redan Avslutat.',
    F17: 'Tillfälle {nr} är redan Betalt.',
    F18: 'Ogiltigt datum: "{datum}". Ange datum som ÅÅÅÅ-MM-DD, till exempel 2026-11-24.',
    F19: 'Ogiltigt klockslag: "{klockslag}". Ange klockslag som HH:MM, till exempel 09:15.',
    F20: '{falt} måste fyllas i.',
    F21: 'Filen kunde inte sparas: {orsak}. Inga data har ändrats.',
    F22: 'Zonkoden {zonkod} är ogiltig. Använd bara bokstäver och siffror, utan mellanslag eller andra tecken.',
    F23: '{falt} får inte innehålla semikolon.',
    F24: 'Ogiltig miljöklass: "{miljoklass}". Välj El, Hybrid eller Övrig.',
  };
}
