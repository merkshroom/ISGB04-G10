export function taBortZonText(zon) {
  return `Ta bort zonen ${zon.kod} ${zon.gatunamn} (${zon.zontyp.kod})? Betalda tillfällen i zonen tas också bort. Det går inte att ångra.`;
}

export function taBortFordonText(fordon) {
  return `Ta bort fordonet ${fordon.regnr}? Betalda tillfällen för fordonet tas också bort. Det går inte att ångra.`;
}

export function betalningText(tillfalle) {
  return `Registrera betalning för tillfälle ${tillfalle.nr}, ${tillfalle.fordon.regnr} i zon ${tillfalle.zon.kod}, ${tillfalle.avgift ?? '–'} kr?`;
}

export function avslutaMedAndringarText() {
  return 'Det finns osparade ändringar. Vill du spara innan du avslutar?';
}

export function avslutaText() {
  return 'Vill du avsluta programmet?';
}

export function oppnaMedAndringarText() {
  return 'Det finns osparade ändringar. Om du öppnar en annan fil försvinner de.';
}
