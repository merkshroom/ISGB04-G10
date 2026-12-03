import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';

function javascriptfiler(katalog) {
  return readdirSync(katalog, { withFileTypes: true }).flatMap((post) => {
    const sokvag = join(katalog, post.name);
    if (post.isDirectory()) return javascriptfiler(sokvag);
    return post.isFile() && post.name.endsWith('.js') ? [sokvag] : [];
  });
}

test('test_AK6_3_utan_granssnitt', () => {
  const filer = [
    ...javascriptfiler('model'),
    ...javascriptfiler('logic'),
    ...javascriptfiler('storage'),
    'tests/zontyper.test.js',
    'tests/avgift.test.js',
    'tests/dygnsrapport.test.js',
    'tests/filhanterare.test.js',
  ];
  for (const fil of filer) {
    const text = readFileSync(fil, 'utf8');
    const importer = [...text.matchAll(/\b(?:from\s*|import\s*(?:\(\s*)?)['"]([^'"]+)['"]/g)]
      .map((traff) => traff[1]);
    const otillatna = importer.filter((sokvag) =>
      /(^|[/\\])ui([/\\]|$)/.test(sokvag) || /^react(?:-dom)?(?:\/|$)/.test(sokvag));
    expect(otillatna, `Otillåtet beroende i ${fil}`).toEqual([]);
  }
});
