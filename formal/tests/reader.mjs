// The real navigation code of the reader, bundled once so its caches are shared.
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

export const WEB = fileURLToPath(new URL('../../web/', import.meta.url));
const { build } = createRequire(`${WEB}package.json`)('esbuild');

const bundle = await build({
  stdin: {
    contents: ['editions', 'reading', 'resolve', 'catalog'].map((m) => `export * from './src/${m}';`).join('\n'),
    resolveDir: WEB,
    loader: 'ts',
  },
  bundle: true,
  platform: 'node',
  format: 'esm',
  write: false,
  logLevel: 'silent',
  define: { 'import.meta.env.BASE_URL': '"/"' },
});
export const R = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].contents).toString('base64')}`);
export const catalog = JSON.parse(await readFile(`${WEB}public/data/catalog.json`, 'utf8'));

export const EDITIONS = ['new', 'vn', 'pali'];
export const volumesOf = (ed) => catalog.collections.find((c) => c.id === ed).volumes;
export const pagesOf = (node) => R.leaves(node);
export const NIKAYAS = volumesOf('new').map((v) => v.id);
export const rowsOf = (nik) => R.leaves(R.sharedVolume(catalog, nik)).filter((n) => !R.isFrontMatter(n));

/** What the reader page computes for a URL (route without the leading slash). */
const frames = new Map();
export function open(route, pinned = null) {
  const key = `${route}|${pinned}`;
  if (!frames.has(key)) frames.set(key, compute(route, pinned));
  return frames.get(key);
}

function compute(route, pinned) {
  const view = R.resolve(catalog, `/${route}`);
  if (view.kind !== 'reader') return { view, frame: null };
  return { view, frame: R.readingFrame(catalog, view.col, view.vol, view.node, view.commentary, pinned) };
}

/**
 * Some collected saṃyuttas are split into phẩm while the other editions keep one
 * page: the link deliberately opens the collected chapter list.
 */
export const CHAPTER_LISTS = ['vn/sn/49', 'vn/sn/50', 'vn/sn/53'];
export const isTarget = (route) => CHAPTER_LISTS.includes(route) || R.resolve(catalog, `/${route}`).kind === 'reader';
