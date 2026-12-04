import { useEffect, useId, useRef } from 'react';

export default function Bekraftelsedialog({ text, knapptext, onBekrafta, onAvbryt }) {
  const avbrytRef = useRef(null);
  const taBortRef = useRef(null);
  const textId = useId();

  useEffect(() => {
    const foregaendeFokus = document.activeElement;
    avbrytRef.current.focus();
    return () => foregaendeFokus?.focus();
  }, []);

  function hanteraTangent(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      onAvbryt();
    } else if (event.key === 'Tab') {
      event.preventDefault();
      const nasta = document.activeElement === avbrytRef.current ? taBortRef : avbrytRef;
      nasta.current.focus();
    }
  }

  return (
    <div className="dialog-bakgrund">
      <div role="dialog" aria-modal="true" aria-labelledby={textId}
        className="bekraftelsedialog" onKeyDown={hanteraTangent}>
        <p id={textId}>{text}</p>
        <div className="formular-knappar">
          <button ref={taBortRef} type="button" onClick={onBekrafta}>{knapptext}</button>
          <button ref={avbrytRef} type="button" onClick={onAvbryt}>Avbryt</button>
        </div>
      </div>
    </div>
  );
}
