import { useState } from 'react';

export function useBekraftelse(onFel, onRensa) {
  const [dialog, setDialog] = useState(null);

  function visaDialog(text, atgard) {
    onRensa();
    setDialog({ text, atgard });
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
