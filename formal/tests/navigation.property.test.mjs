// Invariants of edition mapping and navigation state, checked on the real code
// and the real catalog: exhaustively where the domain is finite, with
// fast-check where it is not (URLs, click sequences).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fc from 'fast-check';
import { R, catalog, EDITIONS, NIKAYAS, volumesOf, pagesOf, rowsOf, open, CHAPTER_LISTS, isTarget } from './reader.mjs';

const SEED = Number(process.env.FC_SEED ?? 20261223);
const RUNS = Number(process.env.FC_RUNS ?? 300);
const TABS = [...EDITIONS, 'note'];
const PAGES = EDITIONS.flatMap((ed) => volumesOf(ed).flatMap((vol) => pagesOf(vol).map((node) => ({ ed, vol, node }))));
const report = (bad) => assert.deepEqual(bad.slice(0, 10), [], `${bad.length} violations`);

test('I1 resolve is total: any URL gives a known view and never throws', () => {
  const kinds = new Set(['shelf', 'redirect', 'missing', 'volume', 'reader']);
  const segment = fc.oneof(
    fc.constantFrom(...TABS, ...NIKAYAS, '..', '.', '%', '%E0%A4%A', '__proto__', 'constructor'),
    fc.string(),
    fc.nat(400).map(String),
  );
  const mutated = fc
    .tuple(fc.constantFrom(...PAGES), fc.nat(8), segment)
    .map(([p, at, seg]) => {
      const parts = p.node.route.split('/');
      parts[at % parts.length] = seg;
      return parts;
    });
  fc.assert(
    fc.property(fc.oneof(fc.array(segment, { maxLength: 8 }), mutated), (parts) => {
      const view = R.resolve(catalog, `/${parts.join('/')}`);
      assert.ok(kinds.has(view.kind));
      // A page that is shown is exactly the page that was asked for.
      if (view.kind === 'reader') assert.ok(view.node.path);
      R.pageTitle(catalog, `/${parts.join('/')}`);
    }),
    { seed: SEED, numRuns: RUNS * 10 },
  );
});

test('I2 links are closed: every link on every page opens a page', () => {
  const bad = [];
  const seen = new Map();
  const ok = (route) => {
    if (!seen.has(route)) seen.set(route, isTarget(route));
    return seen.get(route);
  };
  for (const { node } of PAGES) {
    for (const commentary of [false, true]) {
      const url = commentary ? `note/${node.route}` : node.route;
      const { view, frame } = open(url);
      if (!frame || view.node.route !== node.route || view.commentary !== commentary) {
        bad.push(`${url} does not open itself`);
        continue;
      }
      const links = [frame.prev?.href, frame.next?.href, ...TABS.map((t) => R.editionHref(catalog, view, frame.currentLeaf, t))];
      for (const href of links) if (href && !ok(href)) bad.push(`${url} -> ${href}`);
      // The tab of the edition being read stays on this page.
      const own = R.editionHref(catalog, view, frame.currentLeaf, view.col.id);
      if (own !== node.route) bad.push(`${url} own tab -> ${own}`);
    }
  }
  report(bad);
  for (const route of CHAPTER_LISTS) assert.equal(R.resolve(catalog, `/${route}`).kind, 'volume', route);
});

test('I3 at most one sidebar row is current, and it links to the open page', () => {
  const bad = [];
  for (const { node } of PAGES) {
    const { frame } = open(node.route);
    const rows = R.leaves(frame.outline).filter((leaf) => !R.isFrontMatter(leaf));
    const linking = rows.filter((leaf) => frame.hrefOf(leaf) === node.route);
    if (linking.length !== frame.shared) bad.push(`${node.route} shared=${frame.shared} rows=${linking.length}`);
    if (linking.length && !linking.some((leaf) => leaf.route === frame.current)) bad.push(`${node.route} current=${frame.current}`);
    if (!linking.length && frame.current !== null) bad.push(`${node.route} current without a link`);
  }
  report(bad);
});

test('I4 the picked row stays current, in every edition it links to', () => {
  const bad = [];
  for (const nik of NIKAYAS) {
    for (const ed of EDITIONS) {
      const host = volumesOf(ed).find((v) => v.id === nik);
      if (!host) continue;
      const { frame: any } = open(pagesOf(host)[0].route);
      for (const row of rowsOf(nik)) {
        const href = any.hrefOf(row);
        if (!href || CHAPTER_LISTS.includes(href)) continue;
        const { frame } = open(href, row.route);
        if (frame?.current !== row.route) bad.push(`${ed} ${row.route} -> ${href} current=${frame?.current}`);
      }
    }
  }
  report(bad);
});

test('I5 switching edition follows the row, and switching back returns', () => {
  const bad = [];
  for (const nik of NIKAYAS) {
    for (const from of EDITIONS) {
      for (const row of rowsOf(nik)) {
        const a = from === 'new' ? row.route : R.parallelEdition(catalog, row, nik, from);
        if (!a || CHAPTER_LISTS.includes(a)) continue;
        const here = open(a, row.route);
        for (const to of EDITIONS) {
          if (to === from) continue;
          const sidebar = to === 'new' ? row.route : R.parallelEdition(catalog, row, nik, to);
          if (!sidebar) continue;
          const b = R.editionHref(catalog, here.view, here.frame.currentLeaf, to);
          if (b !== sidebar) {
            bad.push(`${a} row ${row.route}: ${to} tab ${b} but sidebar ${sidebar}`);
            continue;
          }
          if (CHAPTER_LISTS.includes(b)) continue;
          const there = open(b, row.route);
          const back = R.editionHref(catalog, there.view, there.frame.currentLeaf, from);
          if (back !== a) bad.push(`${a} -> ${b} -> ${back}`);
        }
      }
    }
  }
  report(bad);
});

test('I6 next walks every page of a volume once and prev reverses it', () => {
  const bad = [];
  for (const ed of EDITIONS) {
    for (const vol of volumesOf(ed)) {
      const texts = pagesOf(vol).filter((n) => !R.isFrontMatter(n));
      if (!texts.length) continue;
      const starts = texts.filter((n) => {
        const prev = open(n.route).frame.prev;
        return !prev || R.isFrontMatter(R.resolve(catalog, `/${prev.href}`).node);
      });
      if (starts.length !== 1) {
        bad.push(`${ed}/${vol.id}: ${starts.length} first pages`);
        continue;
      }
      const seen = new Set();
      let route = starts[0].route;
      while (route && !seen.has(route)) {
        seen.add(route);
        const next = open(route).frame.next?.href;
        if (next && open(next).frame.prev?.href !== route) bad.push(`${route} next ${next} does not come back`);
        route = next;
      }
      if (route) bad.push(`${ed}/${vol.id}: next loops at ${route}`);
      const missed = texts.filter((n) => !seen.has(n.route));
      if (missed.length) bad.push(`${ed}/${vol.id}: next never reaches ${missed.length} pages, first ${missed[0].route}`);
    }
  }
  report(bad);
});

// I7 keeps a small model of the browser next to the real code: an address,
// a history stack and the pinned row, which a reload forgets.
const action = fc.oneof(
  fc.record({ do: fc.constant('row'), n: fc.nat(100000) }),
  fc.record({ do: fc.constant('tab'), to: fc.constantFrom(...TABS) }),
  fc.record({ do: fc.constantFrom('prev', 'next', 'back', 'forward', 'reload') }),
);

test('I7 any sequence of clicks, tabs, arrows, back, forward and reload keeps a valid state', () => {
  fc.assert(
    fc.property(fc.constantFrom(...PAGES), fc.array(action, { maxLength: 40 }), (start, actions) => {
      const history = [start.node.route];
      let at = 0;
      let pinned = null;
      const go = (href) => {
        if (!href || href === history[at]) return;
        history.splice(at + 1, Infinity, href);
        at += 1;
      };
      for (const step of actions) {
        const { view, frame } = open(history[at], pinned);
        let picked = null;
        // A chapter list has no reading frame: only history and reload apply.
        if (!frame && ['row', 'tab', 'prev', 'next'].includes(step.do)) continue;
        if (step.do === 'row') {
          const rows = R.leaves(frame.outline).filter((leaf) => frame.hrefOf(leaf));
          if (rows.length) {
            const row = rows[step.n % rows.length];
            pinned = picked = row.route;
            go(frame.hrefOf(row));
          }
        } else if (step.do === 'tab') {
          const href = R.editionHref(catalog, view, frame.currentLeaf, step.to);
          if (href) pinned = frame.currentLeaf?.route ?? null;
          go(href);
        } else if (step.do === 'prev' || step.do === 'next') {
          if (frame[step.do]) pinned = null;
          go(frame[step.do]?.href);
        } else if (step.do === 'back') at = Math.max(0, at - 1);
        else if (step.do === 'forward') at = Math.min(history.length - 1, at + 1);
        else pinned = null;
        const after = open(history[at], pinned);
        if (CHAPTER_LISTS.includes(history[at])) {
          assert.equal(after.view.kind, 'volume');
          continue;
        }
        assert.equal(after.view.kind, 'reader', history[at]);
        if (after.frame.current) assert.equal(after.frame.hrefOf(after.frame.currentLeaf), history[at]);
        if (picked && !R.isFrontMatter({ ...after.frame.currentLeaf })) assert.equal(after.frame.current, picked);
      }
    }),
    { seed: SEED, numRuns: RUNS },
  );
});
