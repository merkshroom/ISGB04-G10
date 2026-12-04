import { useEffect, useId, useRef } from 'react';

export default function Bekraftelsedialog({ text, knappar, onBekrafta, onAvbryt }) {
  const avbrytRef = useRef(null);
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
      const dialogknappar = [...event.currentTarget.querySelectorAll('button')];
      const index = dialogknappar.indexOf(document.activeElement);
      const steg = event.shiftKey ? -1 : 1;
      dialogknappar[(index + steg + dialogknappar.length) % dialogknappar.length].focus();
    }
  }

  return (
    <div className="dialog-bakgrund">
      <div role="dialog" aria-modal="true" aria-labelledby={textId}
        className="bekraftelsedialog" onKeyDown={hanteraTangent}>
        <p id={textId}>{text}</p>
        <div className="formular-knappar">
          {knappar.map((knapp) => (
            <button key={knapp.text} type="button" onClick={() => onBekrafta(knapp.atgard)}>
              {knapp.text}
            </button>
          ))}
          <button ref={avbrytRef} type="button" onClick={onAvbryt}>Avbryt</button>
        </div>
      </div>
    </div>
  );
}
