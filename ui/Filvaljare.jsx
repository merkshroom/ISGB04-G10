import { useEffect } from 'react';

export default function Filvaljare({ filvaljareRef, onChange, onAvbrutet }) {
  useEffect(() => {
    const falt = filvaljareRef.current;
    falt.addEventListener('cancel', onAvbrutet);
    return () => falt.removeEventListener('cancel', onAvbrutet);
  }, [filvaljareRef, onAvbrutet]);

  return (
    <input type="file" aria-label="Öppna fil" hidden
      ref={filvaljareRef} onChange={onChange} />
  );
}
