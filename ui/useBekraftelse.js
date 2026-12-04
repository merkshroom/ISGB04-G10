import { useState } from 'react';

export function useBekraftelse(onFel, onRensa) {
  const [dialog, setDialog] = useState(null);

  function visaDialog(text, atgard, knapptext = 'Ta bort', flerKnappar = []) {
    onRensa();
    setDialog({ text, knappar: [{ text: knapptext, atgard }, ...flerKnappar] });
  }

  function stangDialog() {
    setDialog(null);
  }

  function bekrafta(atgard) {
    try {
      atgard();
    } catch (fel) {
      onFel(fel);
    } finally {
      stangDialog();
    }
  }

  return { dialog, visaDialog, stangDialog, bekrafta };
}
