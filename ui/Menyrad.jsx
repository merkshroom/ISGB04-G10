export default function Menyrad({ aktivVy, onVal, sparrad = false }) {
  const val = ['Start', 'Zoner', 'Fordon', 'Tillfällen', 'Dygnsrapport', 'Spara', 'Öppna', 'Avsluta'];

  return (
    <nav aria-label="Huvudmeny">
      {val.map((namn) => (
        <button key={namn} type="button" disabled={sparrad} onClick={() => onVal(namn)}
          aria-current={aktivVy === namn ? 'page' : undefined}>
          {namn}
        </button>
      ))}
    </nav>
  );
}
