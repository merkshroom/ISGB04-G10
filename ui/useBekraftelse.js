import { useState } from 'react';

export function useBekraftelse(onFel, onRensa) {
  const [dialog, setDialog] = useState(null);

  function visaDialog(text, atgard, knapptext = 'Ta bort') {
    onRensa();
    setDialog({ text, atgard, knapptext });
  }

  function stangDialog() {
    setDialog(null);
  }

  function bekrafta() {
    try {
      dialog.atgard();
    } catch (fel) {
      onFel(fel);
    } finally {
      stangDialog();
    }
  }

  return { dialog, visaDialog, stangDialog, bekrafta };
}
