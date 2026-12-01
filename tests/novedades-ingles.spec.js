// 1 dic 2026 · las novedades que ven todos (título, cosas y arreglos que no son solo del dueño) tienen su inglés en en.json
// desde la 0.8.6c. A la 0.9i, la 0.9d, la 0.9b, la 0.9a y las 0.8.6c, d y e les faltaba (en inglés salían en español).
// El historial de antes se queda como estaba: no se exige.
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

test.beforeEach(({}, info) => test.skip(info.project.name !== 'movil', 'archivos: una vez basta'));

const novedades = () => {
  const s = readFileSync(new URL('../src/js/39-versiones-y-novedades.js', import.meta.url), 'utf8');
  const ini = s.indexOf('const NOVEDADES = [') + 'const NOVEDADES = '.length;
  let d = 0, j = ini;
  for (; j < s.length; j++) { if (s[j] === '[') d++; else if (s[j] === ']' && !--d) break; }
  return new Function(`return ${s.slice(ini, j + 1)}`)();
};
const mayor = (a, b) => { const x = a.split(/[.]/), y = b.split(/[.]/); for (let i = 0; i < 3; i++) { const p = x[i] || '', q = y[i] || ''; const np = parseInt(p, 10) || 0, nq = parseInt(q, 10) || 0; if (np !== nq) return np > nq; const lp = p.replace(/\d/g, ''), lq = q.replace(/\d/g, ''); if (lp !== lq) return lp > lq; } return true; };

test('las novedades para todos desde la 0.8.6c, con su inglés', () => {
  const en = JSON.parse(readFileSync(new URL('../en.json', import.meta.url), 'utf8')).t;
  const falta = [];
  for (const n of novedades().filter((n) => mayor(n.v, '0.8.6c'))) {
    const mira = (x) => { if (typeof x === 'string' && x.trim() && !en[x]) falta.push(`${n.v}: ${x.slice(0, 70)}`); };
    mira(n.t);
    for (const lista of [n.cosas, n.arreglos]) for (const e of lista || []) {
      if (typeof e === 'string') mira(e);
      else if (e && e.solo !== 'dueno') ['t', 'x', 'g'].forEach((k) => mira(e[k]));
    }
  }
  expect(falta).toEqual([]);
});
