// The content files themselves: every catalog entry has its text, every text has
// an entry, and every page is prerendered.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const catalog = JSON.parse(await readFile('public/data/catalog.json', 'utf8'));
const nodes = [];
const visit = (col, vol, node, parent) => {
  nodes.push({ col, vol, node, parent });
  for (const child of node.children ?? []) visit(col, vol, child, node);
};
for (const col of catalog.collections) for (const vol of col.volumes) visit(col, vol, vol, null);
const pages = nodes.filter((n) => n.node.path);
const text = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const head = (list) => list.slice(0, 10);

test('routes are unique and follow the tree', () => {
  const seen = new Set();
  const bad = [];
  for (const { col, vol, node, parent } of nodes) {
    const want = `${parent ? parent.route : `${col.id}`}/${node.id}`;
    if (node.route !== want) bad.push(`${node.route} != ${want}`);
    if (seen.has(node.route)) bad.push(`duplicate ${node.route}`);
    seen.add(node.route);
  }
  assert.deepEqual(head(bad), [], `${bad.length} bad routes`);
});

test('every node has a normalised title and is a page or a group', () => {
  const bad = nodes
    .filter(({ node }) => !node.title?.trim() || node.title !== node.title.normalize('NFC') || (!node.path && !node.children?.length))
    .map(({ node }) => node.route);
  assert.deepEqual(head(bad), [], `${bad.length} bad nodes`);
});

test('every page has a text file with content', async () => {
  const bad = [];
  for (const { node } of pages) {
    const file = join('public/data', node.path);
    if (!existsSync(file)) bad.push(`missing ${node.path}`);
    else if (text(await readFile(file, 'utf8')).length < 20) bad.push(`empty ${node.path}`);
    if (node.path !== `texts/${node.route}.html`) bad.push(`path ${node.path} is not the route ${node.route}`);
  }
  assert.deepEqual(head(bad), [], `${bad.length} bad pages`);
});

test('every text file belongs to a catalog page', async () => {
  const known = new Set(pages.map((n) => n.node.path));
  const files = (await readdir('public/data/texts', { recursive: true, withFileTypes: true }))
    .filter((f) => f.isFile())
    .map((f) => relative('public/data', join(f.parentPath, f.name)));
  const orphans = files.filter((f) => !known.has(f));
  assert.deepEqual(head(orphans), [], `${orphans.length} orphan files`);
});

test('every page is prerendered with its text', async () => {
  const bad = [];
  for (const { node } of pages) {
    // prerender.mjs writes <route>.html and drops dist/data/texts.
    const file = join('dist', `${node.route}.html`);
    if (!existsSync(file)) {
      bad.push(`missing ${file}`);
      continue;
    }
    const html = await readFile(file, 'utf8');
    const body = html.split('<!--sutta-->')[1]?.split('<!--/sutta-->')[0];
    if (body === undefined || body.trim() !== (await readFile(join('public/data', node.path), 'utf8')).trim()) bad.push(`stale ${file}`);
  }
  assert.deepEqual(head(bad), [], `${bad.length} bad prerendered pages`);
});

test('every Typst source named by the catalog exists', async () => {
  const sources = [...new Set(nodes.map((n) => n.node.source).filter(Boolean))];
  const missing = [];
  for (const source of sources) if (!existsSync(join('..', source)) && !existsSync(join('..', 'kinh', source))) missing.push(source);
  assert.deepEqual(head(missing), [], `${missing.length} of ${sources.length} sources missing`);
  await stat('../kinh');
});
