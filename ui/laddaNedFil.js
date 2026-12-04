export function laddaNedFil(text, filnamn, typ = 'text/plain;charset=utf-8') {
  const blob = new Blob([text], { type: typ });
  const adress = URL.createObjectURL(blob);
  const lank = document.createElement('a');
  try {
    lank.href = adress;
    lank.download = filnamn;
    document.body.append(lank);
    lank.click();
  } finally {
    lank.remove();
    URL.revokeObjectURL(adress);
  }
}
