export default function Filvaljare({ filvaljareRef, onChange }) {
  return (
    <input type="file" aria-label="Öppna fil" hidden
      ref={filvaljareRef} onChange={onChange} />
  );
}
