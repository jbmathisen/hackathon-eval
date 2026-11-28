/*
 * dash-runtime.js
 * A small runtime that lets dashboard/index.html run in any browser, without a specific AI host.
 * It reads the CSV files in data/ and provides the interface the page uses:
 *   dash.data(id)      -> { status, data, columns }
 *   dash.calc(id, def) -> a value computed from other datasets, read like a dataset
 *   dash.draw(name, fn)-> fn(el) runs for every element with data-draw="name"; dash.draw(name) reruns it
 *   dash.onData(fn)    -> fn runs before the drawings, whenever data or size changes
 *   dash.colors        -> series colours
 */
(function () {
  const DATASETS = {
    kriterier: '../data/kriterier.csv',
    poang: '../data/poang.csv',
    jury: '../data/jury.csv',
    jury_intresse: '../data/jury_intresse.csv',
    nasta_steg: '../data/nasta_steg.csv',
  };

  function parseCSV(text) {
    const rows = []; let row = [], cell = '', q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) {
        if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
        else if (c === '"') q = false;
        else cell += c;
      } else if (c === '"') q = true;
      else if (c === ',') { row.push(cell); cell = ''; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && text[i + 1] === '\n') i++;
        row.push(cell); rows.push(row); row = []; cell = '';
      } else cell += c;
    }
    if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
    const clean = rows.filter((r) => r.some((x) => x !== ''));
    if (!clean.length) return { columns: [], data: [] };
    const columns = clean[0].map((h) => h.replace(/^﻿/, '').trim());
    const data = clean.slice(1).map((r) => Object.fromEntries(columns.map((c, i) => [c, r[i] === undefined || r[i] === '' ? null : r[i]])));
    return { columns, data };
  }

  const store = {};
  const calcs = {};
  const draws = new Map();
  const listeners = [];
  let cache = {};

  function data(id) {
    if (calcs[id]) {
      if (cache[id]) return cache[id];
      const ins = calcs[id].inputs.map(data);
      const bad = ins.find((d) => d.status !== 'ok');
      if (bad) return { status: bad.status, data: null, message: bad.message };
      try { cache[id] = { status: 'ok', data: calcs[id].fn(...ins.map((d) => d.data)) }; }
      catch (e) { console.error('calc', id, e); cache[id] = { status: 'error', data: null, message: String(e) }; }
      return cache[id];
    }
    return store[id] || { status: DATASETS[id] ? 'loading' : 'missing', data: [] };
  }

  function runDraw(name) {
    const fn = draws.get(name); if (!fn) return;
    document.querySelectorAll('[data-draw="' + name + '"]').forEach((el) => {
      if (el.closest('[hidden]')) return;
      try { fn(el); } catch (e) { console.error('draw', name, e); }
    });
  }

  let pending = false;
  function render() {
    cache = {};
    listeners.forEach((fn) => { try { fn(); } catch (e) { console.error(e); } });
    draws.forEach((_, name) => runDraw(name));
  }
  function schedule() { if (pending) return; pending = true; requestAnimationFrame(() => { pending = false; render(); }); }

  window.dash = {
    data,
    calc(id, def) { calcs[id] = def; },
    loader() {},
    draw(name, fn) { if (fn) { draws.set(name, typeof fn === 'function' ? fn : (el) => fn.update ? fn.update(el, fn.mount && fn.mount(el)) : null); schedule(); } else runDraw(name); },
    onData(fn) { listeners.push(fn); schedule(); },
    refresh() { schedule(); },
    params() { return {}; }, setParams() {}, resetParams() {}, setLink() {},
    colors: ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)', 'var(--c6)'],
  };

  window.addEventListener('resize', schedule);

  Object.entries(DATASETS).forEach(([id, url]) => {
    fetch(url).then((r) => {
      if (!r.ok) throw new Error(r.status + ' ' + url);
      return r.text();
    }).then((text) => {
      const { columns, data: rows } = parseCSV(text);
      store[id] = { status: 'ok', data: rows, columns };
    }).catch((e) => {
      // A missing optional file (for example no jury yet) behaves like an empty file.
      console.warn('Kunde inte läsa', url, e);
      store[id] = { status: 'ok', data: [], columns: [] };
    }).finally(schedule);
  });

  // Load the page itself and run its scripts in order.
  window.dashMount = async function (rootId, pageUrl) {
    const root = document.getElementById(rootId);
    const html = await (await fetch(pageUrl)).text();
    const tpl = document.createElement('template'); tpl.innerHTML = html;
    const scripts = [...tpl.content.querySelectorAll('script')];
    scripts.forEach((s) => s.remove());
    tpl.content.querySelectorAll('meta').forEach((m) => m.remove());
    root.replaceChildren(tpl.content);
    for (const s of scripts) { const n = document.createElement('script'); n.textContent = s.textContent; document.body.append(n); }
    schedule();
  };
})();
