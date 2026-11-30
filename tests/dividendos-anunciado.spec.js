// 0.9j (30 nov 2026) · el próximo ex-dividendo anunciado sale en «Dividendos de los próximos 12 meses» aunque el pago del
// año pasado que le corresponde tenga algo más de un año. IAG pagó el 27 nov de 2025 y anunció el corte del 3 dic de 2026:
// el 30 nov, el del año pasado ya no estaba entre los últimos 365 días y el corte desaparecía de la lista (y, el día del
// corte, «Hoy corta dividendo» no salía). Fechas relativas a hoy: no depende del día en que se pase.
import { test as base, expect } from '@playwright/test';
import { preparar, crearCuenta, meterCartera, quitarCapas } from './ayuda.js';

const test = base.extend({
  errores: [async ({ context }, use) => {
    const errores = await preparar(context);
    await use(errores);
    expect(errores, 'errores de JavaScript en la página').toEqual([]);
  }, { auto: true }],
});
test.beforeEach(({}, info) => test.skip(info.project.name !== 'movil', 'lógica: una vez basta'));

test('el corte anunciado cuenta con el pago de hace algo más de un año, sin contarlo dos veces', async ({ page }) => {
  await crearCuenta(page); await meterCartera(page); await quitarCapas(page);
  const r = await page.evaluate(() => {
    const hoy = hoyIso(), I = S.precios.instrumentos, x0 = I.iag;
    const de = (pagos, ex) => {
      I.iag = { ...x0, ex_dividendo: ex, dividendos_pagos: pagos };
      const M = calcular(), uds = M.filas.find((f) => f.inst.id === 'iag').uds;
      const xs = dividendosMeses(M).meses.flatMap((m) => m.de).filter((x) => /IAG/.test(x.n)).sort((a, b) => (a.d < b.d ? -1 : 1));
      return { uds, xs: xs.map((x) => ({ d: x.d, porAccion: Math.round((x.bruto / uds) * 1e4) / 1e4 })) };
    };
    const ex = sumarDias(hoy, 3), viejo = sumarDias(hoy, -368), junio = sumarDias(hoy, -180);
    const out = {
      hoy, ex, junio12: sumarMeses(junio, 12),
      // el del año pasado, 368 días antes: con el corte anunciado dentro de 3 días, cuenta en esa fecha
      anunciado: de([[viejo, 0.05], [junio, 0.06]], ex),
      // sin corte anunciado, lo de hace más de un año no cuenta (como antes)
      sinAnunciar: de([[viejo, 0.05], [junio, 0.06]], null),
      // si ya hay un pago del último año cerca del anunciado, no se añade el viejo
      yaEsta: de([[viejo, 0.05], [sumarDias(hoy, -300), 0.07]], sumarDias(hoy, 70)),
      // el día del corte: sale hoy
      hoyCorta: de([[viejo, 0.05]], hoy),
    };
    I.iag = x0;
    return out;
  });
  expect(r.anunciado.xs).toEqual([{ d: r.ex, porAccion: 0.05 }, { d: r.junio12, porAccion: 0.06 }]);
  expect(r.sinAnunciar.xs).toEqual([{ d: r.junio12, porAccion: 0.06 }]);
  expect(r.yaEsta.xs).toHaveLength(1);
  expect(r.yaEsta.xs[0].porAccion).toBe(0.07);
  expect(r.hoyCorta.xs).toEqual([{ d: r.hoy, porAccion: 0.05 }]);
});
