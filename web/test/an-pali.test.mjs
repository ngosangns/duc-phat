// AN peyyāla rows point at Pali pages by a hand-read table: the page must carry
// the range marker (or heading) of the block the row belongs to.
import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { readFile } from 'node:fs/promises';
import { build } from 'esbuild';

const bundle = await build({ entryPoints: [new URL('../src/editions.ts', import.meta.url).pathname], bundle: true, platform: 'node', format: 'esm', write: false, logLevel: 'silent' });
const { parallelEdition, canonVolume } = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].contents).toString('base64')}`);
const catalog = JSON.parse(await readFile(new URL('../public/data/catalog.json', import.meta.url), 'utf8'));
const walk = (n) => [...(n.path ? [n] : []), ...(n.children ?? []).flatMap(walk)];
const rows = walk(canonVolume(catalog, 'an'));
const text = async (route) => (await readFile(new URL(`../public/data/texts/${route}.html`, import.meta.url), 'utf8')).replace(/<[^>]+>/g, ' ');

const CASES = [
  // [sidebar row (first sutta number), Pali page, text that must be on it]
  ['2.180', 'dukanipata/kodhapeyyalam', 'Kodhapeyyālaṃ'],
  ['2.230', 'dukanipata/2-akusalapeyyalam-191-200-dveme-bhikkhav', 'Akusalapeyyālaṃ'],
  ['2.280', 'dukanipata/2-akusalapeyyalam-191-200-dveme-bhikkhav', 'Vinayapeyyālaṃ'],
  ['2.310', 'dukanipata/2-akusalapeyyalam-191-200-dveme-bhikkhav', 'Rāgapeyyālaṃ'],
  ['3.47', 'tikanipata/5/7', 'Saṅkhatalakkhaṇa'],
  ['3.156', 'tikanipata/15/10', 'Acelakavaggo'],
  ['3.163', 'tikanipata/15/10', 'Kammapathapeyyālaṃ'],
  ['3.183', 'tikanipata/15/10', 'Rāgapeyyālaṃ'],
  ['4.105', 'catukkanipata/11/5', 'Ambasuttaṃ'],
  ['4.277', 'catukkanipata/27/3-iddhipadasuttam', '277-303.'],
  ['4.304', 'catukkanipata/27/3-iddhipadasuttam', '304-783.'],
  ['5.265', 'pancakanipata/26/14', '265-271.'],
  ['5.272', 'pancakanipata/sammutipeyyalam', 'Bhattuddesaka'],
  ['5.273', 'pancakanipata/sammutipeyyalam', '273-285.'],
  ['5.287', 'pancakanipata/2-sikkhapadapeyyalam/1', '287-292.'],
  ['5.294', 'pancakanipata/2-sikkhapadapeyyalam/8', '294-302.'],
  ['5.303', 'pancakanipata/3-ragapeyyalam', 'Rāgapeyyālaṃ'],
  ['5.308', 'pancakanipata/3-ragapeyyalam', '308-1151.'],
  ['6.120', 'chakkanipata/12/3', '120-139.'],
  ['8.91', 'atthakanipata/9/10', 'Sāmaññavaggo'],
  ['8.118', 'atthakanipata/9/10', 'Rāgapeyyālaṃ'],
  ['9.95', 'navakanipata/9', '95-112.'],
];

test('AN peyyāla rows open the Pali page that holds their block', async () => {
  for (const [number, page, marker] of CASES) {
    const row = rows.find((n) => new RegExp(`^AN ${number.replace('.', '\\.')}(\\D|$)`).test(n.title));
    assert.ok(row, `row AN ${number}`);
    const dest = parallelEdition(catalog, row, 'an', 'pali');
    assert.equal(dest, `pali/an/${page}`, row.title);
    assert.ok((await text(dest)).includes(marker), `${dest} lacks "${marker}"`);
  }
});

test('every AN row has a Pali page', () => {
  assert.deepEqual(rows.filter((row) => !parallelEdition(catalog, row, 'an', 'pali')).map((row) => row.title), []);
});

test('short Pali names are matched, not sent to a neighbour', () => {
  const yoga = walk(canonVolume(catalog, 'sn')).find((n) => n.title.startsWith('Kinh 45.172.'));
  assert.equal(parallelEdition(catalog, yoga, 'sn', 'pali'), 'pali/sn/mahavagga/8-oghavaggo/2');
});
