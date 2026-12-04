export default function Startvy({ antal }) {
  return (
    <>
      <p>Välkommen till Parkeringsavgifterna. Välj i menyn vad du vill göra.</p>
      <p>I minnet finns {antal.zoner} zoner, {antal.fordon} fordon och {antal.tillfallen} tillfällen.</p>
      {antal.zoner === 0 && antal.fordon === 0 && antal.tillfallen === 0 && (
        <p>Inga data är inlästa. Välj Öppna för att läsa in en sparad fil, eller börja med Zoner och Fordon.</p>
      )}
    </>
  );
}
