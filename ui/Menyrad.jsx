export default function Menyrad({ aktivVy, onVal }) {
  const val = ['Start', 'Zoner', 'Fordon', 'Tillfällen', 'Dygnsrapport', 'Spara', 'Öppna', 'Avsluta'];

  return (
    <nav aria-label="Huvudmeny">
      {val.map((namn) => (
        <button key={namn} type="button" onClick={() => onVal(namn)}
          aria-current={aktivVy === namn ? 'page' : undefined}>
          {namn}
        </button>
      ))}
    </nav>
  );
}
