/* =========================== Análisis =========================== */
/* cuatro pestañas: qué hacer, lo que opina la IA, tus números (cinco vistas) y la fiscalidad */
const ANALISIS_P = [['ia', 'La IA explica'], ['numeros', 'Tus números']];
const NUM_T = { rent: ['Rentabilidad', 'lo que ha dado cada posición en 1 y 3 meses, en lo que va de año, a 1, 3, 5 y 10 años y año a año'], riesgo: ['Riesgo', 'tu peor caída y cuánto tardó en recuperarse, y cuánto se mueve cada posición'], costes: ['Costes y dividendos', 'gastos de los fondos y lo que cobrarás de dividendos, mes a mes'], dentro: ['Por dentro', 'si se pisan tus fondos y las empresas en las que tienes más dinero'], apuestas: ['Tus acciones frente al índice', 'cada acción comparada con el mismo dinero en el S&P 500'] };
const NUMEROS = ['rent', 'riesgo', 'costes', 'dentro', 'apuestas'];
const ANALISIS = [['ruta', 'Paso a paso'], ['ia', 'La IA explica'], ['rent', 'Rentabilidad'], ['riesgo', 'Riesgo'], ['costes', 'Costes y dividendos'], ['dentro', 'Por dentro'], ['apuestas', 'Acciones sueltas'], ['impuestos', 'Hacienda']];
/* =====================================================================
   Paso a paso: qué hacer con la cartera este mes, en 6 meses, en un año y de 1 a 5 años.
   Los pasos de la web salen de sus cálculos (planes de venta, fechas, impuestos, aportaciones y
   proyección) y se recalculan con cada precio; los de la IA salen de su última revisión.
   Lo que marques como hecho se guarda en tu cartera cifrada.
   ===================================================================== */
const PLAZOS = [['mes', 'Este mes'], ['seis', 'Próximos 6 meses'], ['anio', 'Próximo año'], ['largo', 'De 1 a 5 años']];
const PLAZO_CORTO = { mes: 'Este mes', seis: '6 meses', anio: '1 año', largo: '1 a 5 años' };
function plazoDe(d) {
  if (!d) return null;
  const n = diasEntre(hoyIso(), d);
  return n <= 31 ? 'mes' : n <= 183 ? 'seis' : n <= 366 ? 'anio' : 'largo';
}
/* dos pasos dicen lo mismo si hablan de la misma empresa y de lo mismo (resultados, revisar, vender, comprar…), o si
   comparten casi todas sus palabras con sentido */
const PALABRAS_VACIAS = new Set('para con los las del que por una uno unos unas sus tus este esta como cada desde hasta sobre entre antes despues después tienes tiene'.split(' '));
function pasosParecidos(a, b) {
  const pal = (t) => new Set(normTxt(String(t || '').replace(/<[^>]+>/g, ' ')).split(/[^a-z0-9]+/).filter((w) => w.length > 3 && !PALABRAS_VACIAS.has(w)));
  const A = pal(a), B = pal(b);
  if (!A.size || !B.size) return false;
  const comunes = [...A].filter((w) => B.has(w)).length;
  if (comunes / Math.min(A.size, B.size) >= 0.6) return true;
  const temas = [['resultados'], ['revisa', 'repasa'], ['vende', 'vender'], ['compra', 'comprar'], ['dividendo']];
  const nombres = ((S.M && S.M.filas) || []).map((f) => normTxt(f.inst.corto)).filter((n) => n.length > 2);
  const empresa = nombres.find((n) => normTxt(a).includes(n) && normTxt(b).includes(n));
  const revisarAcciones = (S2) => S2.has('revisa') && ['accion', 'acciones', 'apuestas'].some((w) => S2.has(w));
  if (revisarAcciones(A) && revisarAcciones(B)) return true;
  return !!empresa && temas.some((ts) => ts.some((t) => A.has(t)) && ts.some((t) => B.has(t)));
}
function pasosRuta(M) {
  // 0.5: en el modo público no hay Paso a paso (ni nada sacado de él: lo que toca en Inicio, el widget, el resumen del día)
  // 0.9: y solo con el modo de la cuenta ya leído, nunca encendido desde fuera (pasoVisible, 16b-paso-mes.js)
  if (!pasoVisible()) return { mes: [], seis: [], anio: [], largo: [] };
  // un segundo vale: si cambias algo del paso a paso se vuelve a pintar con un cálculo nuevo
  const c = cacheDe(M, '__ruta'), x = c.get('r');
  if (x && performance.now() - x.t < 1000) return x.v;
  const v = pasosRuta0(M); c.set('r', { v, t: performance.now() });
  return v;
}
function pasosRuta0(M) {
  const P = { mes: [], seis: [], anio: [], largo: [] };
  const hoy = hoyIso(), anio = new Date().getFullYear();
  // 0.9: lo que sale de una opción apagada en «Qué mira cada mes» no se añade
  const add = (plazo, o) => { const k = opcionDe(o); if (k && !opRuta(k)) return; P[plazo].push({ fuente: 'web', ...o }); };
  // con «Recortar lo que pasa de tu límite» apagada, la venta de recorte no sale, y tampoco lo que cuelga de ella (a dónde
  // va lo que cobras) ni su ganancia en las cuentas de fin de año (revisión del 15 nov: se quedaban los pasos huérfanos)
  const planes = M.filas.map((f) => planVenta(f, M)).filter(Boolean).filter((pl) => pl.nivel !== 'reducir' || opRuta('limite'));
  // 1. ventas que propone la web
  for (const pl of planes) {
    const f = pl.f, p = f.p || {}, res = p.proximos_resultados && p.proximos_resultados >= hoy && diasEntre(hoy, p.proximos_resultados) <= 31 ? p.proximos_resultados : null;
    const destino = [pl.aColchon > 0.5 ? `${eur(pl.aColchon, 0)} a tu colchón` : '', pl.aIdea > 0 && pl.ideas[0] ? `${eur(pl.aIdea, 0)} a ${esc(nombreRadar(pl.ideas[0]))}` : '', pl.aNucleo > 0.5 ? `${eur(pl.aNucleo, 0)} ${nucleo(M).a}` : ''].filter(Boolean).join(IDIOMA === 'en' ? ' and ' : ' y ');
    add('mes', { id: `venta:${f.pos.id}:${anio}-${new Date().getMonth()}`, urgente: true, d: res ? sumarDias(res, -1) : hoy, cuando: res ? `antes del ${fechaCorta(res)}` : 'ya',
      t: `${pl.nivel === 'vender' ? 'Vender' : 'Vender parte de'} ${esc(f.inst.corto)}: ${oc(fmtNum(pl.uds, pl.accion && esEntero(pl.uds) ? 0 : f.inst.clase === 'Cripto' ? 4 : 2))} ${pl.accion ? 'acciones' : f.inst.clase === 'Cripto' || f.inst.tipo === 'ETC' ? 'unidades' : 'participaciones'}, unos ${eur(pl.importe, 0)}`,
      pq: esc(f.senal.motivos[0] || ''),
      como: `${esc(pl.cuando[0].replace(/^(Ya|Now): /, '').replace(/^./, (c) => c.toUpperCase()))}${destino ? L(` Con lo que cobres: ${destino}.`, ` With what you collect: ${destino}.`) : ''}`,
      // 19 nov (mejorar-ia-2, parte B): una venta con ganancia que hace contar una pérdida aplazada mayor no paga: antes decía «unos 0 €… Déjalos en efectivo»
      imp: `${pl.ganancia > 0 && (pl.computa ?? pl.ganancia) < -0.5 ? L(`Declaras ${eurS(pl.ganancia, 0)} de ganancia, pero con esta venta vuelve a restar una pérdida que la regla de recompra tenía aplazada: no pagas por ella${pl.ahorro > 0.5 ? ` y la renta de ${anio} te baja unos ${eur(pl.ahorro, 0)}` : ''}. No la recompres hasta que pasen ${(pl.fiscal.recompra && pl.fiscal.recompra.plazo) || 'dos meses'} desde aquella venta: si la compras antes, esa pérdida se vuelve a aplazar.`, `You declare a gain of ${eurS(pl.ganancia, 0)}, but with this sale a loss the wash-sale rule had deferred counts again: you pay nothing on it${pl.ahorro > 0.5 ? ` and your ${anio} tax bill drops by about ${eur(pl.ahorro, 0)}` : ''}. Don't buy it back until ${(pl.fiscal.recompra && pl.fiscal.recompra.plazo) === 'un año' ? 'one year has' : 'two months have'} passed since that earlier sale: if you buy sooner, that loss is deferred again.`) : pl.ganancia > 0 ? L(`Declaras ${eurS(pl.ganancia, 0)} de ganancia: unos ${eur(pl.impuesto, 0)} en la renta de ${anio}, que se paga entre abril y junio de ${anio + 1}. Déjalos en efectivo hasta entonces. ${pl.fiscal && pl.fiscal.recompra && pl.fiscal.recompra.liberada < -0.5 ? `Con esta venta vuelve a restar una pérdida que la regla de recompra tenía aplazada (ya está contada): no la recompres hasta que pasen ${pl.fiscal.recompra.plazo || 'dos meses'} desde aquella venta o se vuelve a aplazar.` : 'Como vendes con ganancia, puedes volver a comprarla cuando quieras.'}`, `You declare a gain of ${eurS(pl.ganancia, 0)}: about ${eur(pl.impuesto, 0)} in your ${anio} tax return, paid between April and June ${anio + 1}. Keep it in cash until then. ${pl.fiscal && pl.fiscal.recompra && pl.fiscal.recompra.liberada < -0.5 ? `With this sale a loss the wash-sale rule had deferred counts again (already included): don't buy it back until ${pl.fiscal.recompra.plazo === 'un año' ? 'one year has' : 'two months have'} passed since that earlier sale, or it is deferred again.` : "Since you're selling at a gain, you can buy it back whenever you like."}`) : `${(pl.computa ?? pl.ganancia) > -0.5 ? L(`Pierdes ${eur(-pl.ganancia, 0)}, pero este año no resta: la regla de recompra la aplaza hasta que vendas lo que compraste en el plazo.`, `You lose ${eur(-pl.ganancia, 0)}, but it doesn't count this year: the wash-sale rule defers it until you sell what you bought within the period.`) : L(`Declaras una pérdida de ${eur(-pl.ganancia, 0)}${Math.abs((pl.computa ?? pl.ganancia) - pl.ganancia) > 0.5 ? ((pl.computa ?? pl.ganancia) < pl.ganancia ? ` (y vuelve a restar una pérdida de otra venta que la regla de recompra tenía aplazada: este año cuentan ${eur(-pl.computa, 0)})` : ` (por la regla de recompra, este año cuentan ${eur(-pl.computa, 0)})`) : ''}: resta de ${esRCMVenta(f.inst) ? 'tus rendimientos del capital del año (dividendos, intereses y otros ETC)' : 'tus ganancias del año'}.`, `You declare a loss of ${eur(-pl.ganancia, 0)}${Math.abs((pl.computa ?? pl.ganancia) - pl.ganancia) > 0.5 ? ` (because of the wash-sale rule, ${eur(-pl.computa, 0)} counts this year)` : ''}: it reduces ${esRCMVenta(f.inst) ? "this year's investment income (dividends, interest and other ETCs)" : "this year's gains"}.`)} ${(() => { const l = libreRecompra(f.inst, res ? sumarDias(res, -1) : hoy); return l ? L(`No la recompres hasta el ${fechaLarga(l)}: ${reglaRecompra(f.inst).corto}`, `Don't buy it back until ${fechaCortaL(l)} ${l.slice(0, 4)}: ${trad(reglaRecompra(f.inst).corto)}`) : reglaRecompra(f.inst).corto; })()}`}`,
      acc: `<a class="enlace" href="#expertos" data-exp="resumen">Ver el plan completo</a>`, ref: { pl } });
    const top = pl.ideas[0], dVenta = res ? sumarDias(res, -1) : hoy;
    if (pl.aColchon > 0.5) add('mes', { id: `colchonv:${pl.f.pos.id}:${anio}-${new Date().getMonth()}`, urgente: true, d: dVenta, cuando: 'después de vender', t: `Poner ${eur(pl.aColchon, 0)} en tu colchón`,
      pq: `Te faltan ${eur(faltaColchon(M), 0)} para los meses de gastos que te pusiste: va antes que meter más en bolsa.`,
      como: 'Déjalo en el efectivo remunerado de tu bróker o en un fondo monetario: no baja y lo tienes cuando lo necesites.', ref: { pl } });
    if (pl.aIdea > 0 && top) {
      const e = esperadaRadar(top), tasa = tasaRadar(top), fis = fiscalidadSede(origenRadar(top).sede);
      add('mes', { id: `compra:${top.s}:${anio}-${new Date().getMonth()}`, urgente: true, d: dVenta, cuando: 'después de vender', t: (() => { const n = accionesRadar(top, pl.aIdea); return n ? L(`Comprar ${n} de ${esc(nombreRadar(top))} (${eur(pl.aIdea, 0)})`, `Buy ${n} of ${esc(nombreRadar(top))} (${eur(pl.aIdea, 0)})`) : `Comprar ${eur(pl.aIdea, 0)} de ${esc(nombreRadar(top))}`; })(),
        pq: `De las ${radarVals().length} empresas del radar, la mejor contrastada para una acción nueva que no repita lo que ya tienes: ${top.ctr.favor} de ${top.ctr.total} señales a favor. ${e ? planTxt(e) : ''}`,
        como: `En ${esc(pl.f.pos.plataforma || 'Trade Republic')}: busca ${esc(nombreRadar(top))} (${esc(top.s)}), Comprar, orden limitada a ${precioR(top.p, top.m)} (el precio de ahora) por unos ${eur(pl.aIdea, 0)}. Ponle tu regla de salida en su ficha cuando la tengas.`,
        imp: `${tasa ? `Al comprar, ${fmtNum(tasa.tipo * 100, 1)} % de ${esc(tasa.nombre)} (unos ${eur(pl.aIdea * tasa.tipo, 0)}).` : 'Sin tasa al comprar.'} ${esc(fis.txt)}`,
        acc: `<button class="enlace" data-accion="asesor" data-q="${esc(preguntasDelEstandar() ? `¿Qué supondría comprar ${eur(pl.aIdea, 0)} de ${top.n} (${top.s}) con lo que saque de ${pl.f.inst.corto}? Contrástalo con las noticias de esta semana y dime la tasa, la comisión y cómo quedarían mis límites.` : `Voy a comprar ${eur(pl.aIdea, 0)} de ${top.n} (${top.s}) con lo que saque de ${pl.f.inst.corto}. Contrástalo con las noticias de esta semana: ¿lo hago, a qué precio y con qué regla de salida?`)}">Que la IA la contraste antes</button>`, ref: { pl, top } });
    }
    if (pl.aNucleo > 0.5) add('mes', { id: `nucleo:${pl.f.pos.id}:${anio}-${new Date().getMonth()}`, urgente: true, d: dVenta, cuando: 'después de vender', t: L(`Meter ${eur(pl.aNucleo, 0)} ${nucleo(M).a.replace(/^a /, 'en ')}`, `Putting ${eur(pl.aNucleo, 0)} ${nucleo(M).a.replace(/^to /, 'into ')}`),
      pq: pl.nivel === 'reducir' ? L('Bajas riesgo sin dejar de estar invertido.', 'You lower risk without stopping being invested.') : pl.aIdea > 0 ? L('La otra parte, a lo seguro.', 'The other part, somewhere safe.') : L('Tus acciones sueltas no tienen más hueco dentro de tu límite.', 'Your individual stocks have no more room within your limit.'),
      como: (() => { const nf = (S.M && S.M.filas || []).filter((f) => f.inst.tipo === 'Fondo indexado' && f.inst.clase === 'Renta variable').sort((x, y) => y.valor - x.valor)[0]; const de = pl.f.pos.plataforma, a = nf && nf.pos.plataforma; return nf ? (a && de && a !== de ? `Pasa el dinero de ${de} a ${a} y compra participaciones de ${nf.inst.corto}.` : `Compra participaciones de ${nf.inst.corto}${a ? ` en ${a}` : ''}.`) : 'Elige un fondo indexado de todo el mundo con comisión baja (en Mercados puedes buscarlo) y compra participaciones.'; })(), imp: 'Fondo de acumulación: no paga nada hasta que vendas, y entre fondos ni eso (traspaso).', ref: { pl } });
  }
  // 2. tus reglas de salida cerca
  for (const f of M.filas) {
    const stop = +f.pos.stop;
    if (stop && f.precio && f.precio > stop && (f.precio / stop - 1) * 100 < 6) add('mes', { id: `stop:${f.pos.id}:${hoy.slice(0, 7)}`, urgente: true, cuando: 'vigila', t: `${esc(f.inst.corto)} está a un ${fmtNum((f.precio / stop - 1) * 100, 1)} % de tu precio de salida`, pq: `Tu regla de salida: si cierra por debajo de ${precioFmt(stop)}, la tesis se ha roto y se vende.`, como: `En ${esc(f.pos.plataforma || 'tu bróker')}: orden stop de venta a ${precioFmt(stop)} para toda la posición, si no la tienes ya.`, ref: { f } });
  }
  // 3. fechas de tus empresas: resultados y dividendos
  const vistos = new Set();
  for (const f of M.filas) {
    if (vistos.has(f.inst.id)) continue; vistos.add(f.inst.id);
    const p = f.p || {};
    if (p.proximos_resultados && p.proximos_resultados >= hoy) {
      const pz = plazoDe(p.proximos_resultados);
      if (pz === 'mes' || pz === 'seis') add(pz, { id: `res:${f.inst.id}:${p.proximos_resultados}`, d: p.proximos_resultados, cuando: fechaCorta(p.proximos_resultados), t: `Resultados de ${esc(f.inst.corto)}`, pq: L('Presenta sus cuentas: es el día que más se mueve.', 'It reports its results: the day it moves the most.'), como: (() => { const st = +f.pos.stop, h = cierreBolsa(f.inst), d = diaSemCorto(p.proximos_resultados); return st ? L(`El ${d}, al cerrar la bolsa (${h}), abre su ficha. Si ha cerrado por debajo de tu precio de salida (${precioFmt(st)}), véndela al día siguiente. Si no, no hagas nada.`, `On ${d}, when the market closes (${h}), open its page. If it closed below your exit price (${precioFmt(st)}), sell it the next day. Otherwise, do nothing.`) : L(`Antes del ${d}, pon tu precio de salida en su ficha (no tienes). Ese día, al cerrar la bolsa (${h}), mira el precio y si los analistas cambian su objetivo: si cae fuerte y lo bajan, pregúntale a la IA si mantenerla. Si no, no hagas nada.`, `Before ${d}, set your exit price on its page (you don't have one). That day, when the market closes (${h}), check the price and whether analysts change their target: if it falls hard and they cut it, ask the AI whether to keep it. Otherwise, do nothing.`); })(), acc: `<button class="enlace" data-pos="${esc(f.pos.id)}">Abrir su ficha</button>` });
    }
    if (p.ex_dividendo && p.ex_dividendo >= hoy && p.dividendo_pct) {
      const pz = plazoDe(p.ex_dividendo);
      if (pz === 'mes' || pz === 'seis') add(pz, { id: `div:${f.inst.id}:${p.ex_dividendo}`, d: p.ex_dividendo, cuando: fechaCorta(p.ex_dividendo), t: `Dividendo de ${esc(f.inst.corto)}`, ...(() => { const bruto = (f.valor * p.dividendo_pct) / 100 / (f.inst.pais === 'GB' || f.inst.pais === 'US' ? 4 : 2), fis = fiscalidadSede(f.inst.pais, f.inst.tipo), neto = bruto * (1 - tramoAhorro() - (fis.pierde || 0) / 100); return { pq: `Unos ${eur(bruto, 0)} brutos, ${eur(neto, 0)} netos tras impuestos.`, como: L(`Nada. Si la tienes al cierre del ${diaSemCorto(sumarDias(p.ex_dividendo, -1))}, cobras unos ${eur(neto, 0)} netos unos días después. No compres más solo por el dividendo: ese día el precio baja más o menos lo que paga.`, `Nothing. If you hold it at the close on ${diaSemCorto(sumarDias(p.ex_dividendo, -1))}, you get about ${eur(neto, 0)} net a few days later. Don't buy more just for the dividend: that day the price drops by roughly what it pays.`), imp: esc(fis.txt.replace(/^Dividendos: /, '')) }; })() });
    }
  }
  // 4. datos que le faltan a la web
  const fa = fiscalAnio(anio);
  if (fiscalSinApuntar(anio)) add('mes', { id: `fiscal:${anio}`, cuando: 'cuando puedas', t: `Apunta tus datos fiscales de ${anio}`, pq: 'Sin ellos, el impuesto de cada paso sale más alto o más bajo de lo que es.', como: 'En Análisis > Hacienda, botón «Datos fiscales»: las ventas que hiciste fuera de Toisón (ganancia o pérdida), los dividendos e intereses cobrados y lo que ya te retuvieron. Son dos minutos.', acc: `<button class="enlace" data-accion="fiscal">Apuntarlos</button>` });
  const est = M.filas.filter((f) => f.estimada);
  if (est.length) add('mes', { id: `exactas:${est.map((f) => f.pos.id).join(',')}`, cuando: 'cuando puedas', t: `Pon las participaciones exactas de ${est.length === 1 ? esc(est[0].inst.corto) : `${est.length} posiciones`}`, pq: L(`${esc(yLista(est.map((f) => f.inst.corto)))} están estimadas: con las exactas cuadran al céntimo el valor, la ganancia y los impuestos.`, `${esc(yLista(est.map((f) => f.inst.corto)))} are estimated: with the exact figures the value, the gain and the taxes match to the cent.`), como: 'Mira las participaciones en la app de tu bróker y ponlas en su ficha > Editar > Cantidad.', acc: `<a class="enlace" href="#plan">Ir a Plan y movimientos</a>` });
  // 5. aportaciones automáticas
  const act = aportacionesActivas();
  const total = sum(act, ({ a }) => +a.importe || 0);
  if (total > 0) {
    const prox = act.flatMap(({ a }) => fechasAportacion({ ...a, desde: a.desde > hoy ? a.desde : hoy }, iso(new Date(Date.now() - 86400000)), iso(new Date(Date.now() + 30 * 86400000))).slice(0, 1).map((d) => ({ d, a }))).sort((x, y) => (x.d < y.d ? -1 : 1));
    if (prox.length) add('mes', { id: `aport:${prox[0].d}`, d: prox[0].d, cuando: fechaCorta(prox[0].d), auto: true, t: `Entran ${eur(sum(prox, (x) => +x.a.importe || 0), 0)} de tus aportaciones`, det: `${esc([...new Set(prox.map((x) => IDIOMA === 'en' ? `${nombreInst(x.a.instrumento)} on ${trad(fechaCorta(x.d))}` : `${nombreInst(x.a.instrumento)} el ${fechaCorta(x.d)}`))].join(', '))}.`, como: 'Van solas: solo comprueba el día antes que tienes saldo en la cuenta.' });
    add('seis', { id: `aport6:${hoy.slice(0, 7)}`, cuando: 'cada mes', auto: true, t: `Sigue aportando: ${eur(total * 6, 0)} en 6 meses`, det: `Son ${eur(total, 0)} al mes. No las pares si la bolsa cae: comprar barato en las caídas es lo que más suma a largo plazo.` });
  }
  // 6. fin de año: compensar pérdidas
  // 0.3.9: cuentan todas las ventas que propone GrowFolio, también las que dan pérdida; y si ya propone vender una
  // parte de una posición en pérdidas, lo que se sugiere aquí es el resto (antes salía la pérdida entera dos veces)
  // 19 nov (mejorar-ia): lo que cuenta en la renta de este año (computa), con la regla de recompra
  const gComp = (pl) => (pl.computa != null ? pl.computa : pl.ganancia);
  const ganPrevista = sum(planes, gComp);
  // lo de los ETC es rendimiento del capital, no ganancia: se suma aparte
  const ganPrevR = sum(planes.filter((pl) => esRCMVenta(pl.f.inst)), gComp), ganPrevG = ganPrevista - ganPrevR;
  const perdidas = restoEnPerdidas(M, planes);
  if (perdidas.length && new Date().getMonth() >= 6) {
    for (const x of perdidas) { const o = pasoPerdida(x, { anio, hoy, fa, planes, ganPrevista, ganPrevG, ganPrevR }); if (o) add('seis', o); }
  }
  // 7. colchón que rinde poco
  for (const f of M.filas.filter((f) => f.inst.clase === 'Renta fija' && /^Fondo/.test(f.inst.tipo || ''))) {
    const r1 = f.p && f.p.rent && f.p.rent['1a'];
    if (r1 != null && r1 < 2) add('seis', { id: `colchon:${f.pos.id}:${anio}`, cuando: 'sin prisa', t: `Mira si te compensa cambiar ${esc(f.inst.corto)} por un monetario`, pq: `Ha dado un ${fmtNum(r1, 1)} % en un año, menos que un fondo monetario, que va pegado al tipo del BCE.`, como: `En ${esc(f.pos.plataforma || 'tu bróker')}: traspasa desde ${esc(f.inst.corto)} a un fondo monetario. Pregúntale a la IA cuál antes.`, imp: 'Entre fondos es un traspaso: no pagas nada.', acc: `<button class="enlace" data-accion="asesor" data-q="${esc(preguntasDelEstandar() ? `¿Cómo se comparan ${f.inst.nombre || f.inst.corto} y un fondo monetario${f.pos.plataforma ? ` de ${f.pos.plataforma}` : ''} en rentabilidad y gastos?` : `¿Qué fondo monetario${f.pos.plataforma ? ` de ${f.pos.plataforma}` : ''} me conviene para el colchón en vez de ${f.inst.nombre || f.inst.corto}? Compara rentabilidad y gastos.`)}">Pregúntale a la IA</button>`, ref: { f, r1 } });
  }
  // 8. renta y modelos informativos: de enero a junio, la renta que toca es la del año pasado
  const aR = new Date().getMonth() < 6 ? anio - 1 : anio;
  const informe = `${aR + 1}-02-15`, renta = `${aR + 1}-04-08`;
  add(plazoDe(informe) || 'seis', { id: `informe:${aR}`, d: informe, cuando: 'enero-febrero', t: `Descarga el informe fiscal de ${aR} de tus brókeres`, pq: 'Trae tus ventas, dividendos e intereses del año tal y como los ve Hacienda.', como: `Cada uno lo publica en su app o su web${M.filas.some((f) => f.pos.plataforma === 'Trade Republic') ? ' (en Trade Republic: Perfil, Impuestos)' : ''}. Compáralo con Análisis > Hacienda antes de hacer la renta.` });
  add(plazoDe(renta) || 'seis', { id: `renta:${aR}`, d: renta, cuando: 'abril-junio', t: `Haz la renta de ${aR}`, pq: `Con lo que llevas, unos ${eur(fiscalAnio(aR, aR === anio ? ganPrevG : 0, aR === anio ? ganPrevR : 0).cuota, 0)} a pagar por tus ganancias${ganPrevista && aR === anio ? ` contando ${planes.length > 1 ? 'las ventas que propone' : 'la venta que propone'} Toisón` : ''}${fa.retenido ? `, menos ${eur(fa.retenido, 0)} ya retenidos` : ''}.`, como: 'En Renta Web, revisa que el borrador tenga tus ventas, dividendos e intereses; si falta algo, añádelo con los informes de tus brókeres. Los dividendos extranjeros llevan la deducción por doble imposición.', acc: '<a class="enlace" href="#renta">Ver la guía de la renta</a>' });
  const b720 = bloques720(M), m720 = Math.max(b720.valores, b720.cuentas);
  if (m720 > 40000) add('seis', { id: `m720:${aR}`, d: `${aR + 1}-03-15`, cuando: 'antes del 31 mar', t: m720 > 50000 ? 'Presenta el modelo 720' : 'Vigila el modelo 720', det: `Tienes ${eur(b720.valores, 0)} en valores y ${eur(b720.cuentas, 0)} en efectivo en brókeres de fuera de España. Si a 31 de diciembre cualquiera de los dos pasa de 50.000 €, hay que declararlo entre enero y marzo (modelo 720); los años siguientes, solo si ese bloque sube más de 20.000 €.` });
  // 9. ideas si hay hueco y no hay ya una venta que lo use
  const sueltas = sum(M.filas.filter((f) => f.inst.tipo === 'Acción'), (f) => f.valor);
  const lim = (+(S.cartera.limite_acciones ?? 20) / 100) * M.total;
  const top = mejoresIdeas(M).find((x) => x.ctr.favor >= 4);
  if (!planes.length && top && lim - sueltas >= 500) add('mes', { id: `idea:${top.s}:${hoy.slice(0, 7)}`, cuando: 'sin prisa', t: `Si quieres comprar una acción nueva: ${esc(nombreRadar(top))}`, pq: `Es la mejor contrastada del radar (${top.ctr.favor} de ${top.ctr.total} señales a favor)${(() => { const e = rentaEsperada(top, top.pot, 12); return e ? `: si llega al objetivo en 12 meses, te quedarías un ${pctS(e.netoP, 0)} después de impuestos` : ''; })()}. Te caben ${eur(lim - sueltas, 0)} en acciones sueltas.`, como: 'Antes de comprar, que la IA la contraste con las noticias de la semana y te diga cuánto meter.', acc: `<button class="enlace" data-accion="asesor" data-q="${esc(preguntasDelEstandar() ? `¿Qué hace ${top.n} (${top.s}) y qué dicen los analistas? Contrástalo con las noticias y dime qué pagaría de tasa y comisión si la comprara.` : `¿Compro ${top.n} (${top.s})? Contrástalo con las noticias y dime cuánto meter, desde dónde y con qué impuesto.`)}">Pídele a la IA que la contraste</button>`, ref: { top } });
  // 10. a un año y más: proyección, hueco que se abre y revisión
  let pr = null; try { pr = proyeccion(M); } catch (e) {}
  if (pr) {
    add('anio', { id: `proy1:${hoy.slice(0, 7)}`, cuando: 'en un año', auto: true, t: `Si sigues así, lo probable es tener ${euCorto(pr.p50[12])}`, det: `Entre ${euCorto(pr.p10[12])} si va mal y ${euCorto(pr.p90[12])} si va bien, ${pr.aportado[12] - pr.aportado[0] > 1 ? `partiendo de lo que tienes y aportando ${euCorto(pr.aportado[12] - pr.aportado[0])} más` : 'partiendo de lo que tienes, sin aportar más'}.`, acc: '<a class="enlace" href="#proyeccion">Ver la proyección</a>' });
    const metas = META_HITOS.map((m) => ({ m, i: pr.p50.findIndex((x) => x >= m) })).filter((x) => x.i > 0 && x.i <= 60);
    for (const x of metas) add('largo', { id: `hito:${x.m}`, d: pr.fechas[x.i], cuando: `${MESES[deIso(pr.fechas[x.i]).getMonth()]} ${pr.fechas[x.i].slice(0, 4)}`, auto: true, t: `Llegas a ${euCorto(x.m)}`, det: `Es lo probable con tus aportaciones de hoy. Si va mal, en ${pr.p10.findIndex((v) => v >= x.m) > 0 ? pr.fechas[pr.p10.findIndex((v) => v >= x.m)].slice(0, 4) : 'más tiempo'}.` });
  }
  if (total > 0 && M.total) {
    const aAcc = sum(act.filter(({ a }) => (S.inst[a.instrumento] || {}).tipo === 'Acción'), ({ a }) => +a.importe || 0);
    const s12 = sueltas + aAcc * 12, pct12 = (s12 / (M.total + total * 12)) * 100, pct0 = M.total ? (sueltas / M.total) * 100 : 0, limP = +(S.cartera.limite_acciones ?? 20);
    if (sueltas && pct12 < pct0 - 0.3) add('anio', { id: `hueco:${hoy.slice(0, 7)}`, cuando: 'en un año', auto: true, t: `Tus acciones sueltas bajarán al ${fmtNum(pct12, 1)} % de la cartera`, det: `Porque casi todo lo que aportas va a fondos${aAcc ? ` (a acciones sueltas solo van ${eur(aAcc, 0)} al mes)` : ''}. Con tu límite del ${fmtNum(limP, 0)} %, tendrás unos ${eur(Math.max(0, (limP / 100) * (M.total + total * 12) - s12), 0)} de hueco para acciones sueltas, sin vender nada.` });
  }
  if (M.filas.some((f) => f.inst.tipo === 'Acción')) add('anio', { id: `revision:${anio}`, cuando: 'una vez al año', t: 'Revisa cada acción frente al S&P 500', det: 'Compara lo que ha hecho cada acción con lo que habría hecho el mismo dinero en tu fondo del S&P 500. Quédate solo con las que ganen o tengan aún su motivo para subir.', acc: '<a class="enlace" href="#analisis" data-calif="apuestas">Ver tus acciones frente al índice</a>' });
  add('largo', { id: 'nucleo', cuando: 'siempre', auto: true, t: 'Deja trabajar a tus fondos indexados', det: `Tus fondos son el ${fmtNum(M.total ? (sum(M.filas.filter((f) => /^Fondo/.test(f.inst.tipo || '') && f.inst.clase === 'Renta variable'), (f) => f.valor) / M.total) * 100 : 0, 0)} % de la cartera. No los vendas en las caídas: si hay que sacar dinero, que salga del colchón o de las acciones sueltas.` });
  if (total > 0) add('largo', { id: 'subir', cuando: 'con cada subida de sueldo', t: 'Sube la aportación cuando suba tu sueldo', det: `Es lo que más mueve el resultado a 10 y 20 años. Pruébalo en Análisis > Tus objetivos > Proyección, con «Subes la aportación cada año».`, acc: '<a class="enlace" href="#proyeccion">Probarlo</a>' });
  // 11. lo que sale de tu perfil y tus metas
  try { pasosPerfil(M, add); } catch (e) { console.warn(e); }
  // 12. (0.9) lo que sale de las opciones nuevas de «Qué mira cada mes»
  // (están en el trozo «paso», que se baja solo en fundador; hasta que llega, no salen)
  if (typeof window.PASO_OPC === 'function') try { window.PASO_OPC(M, add, { hoy, act, total, anio }); } catch (e) { console.warn(e); }
  // los de la IA, de su última revisión
  const ia = iaActual(), hr = ia && ia.hoja_de_ruta;
  if (hr) {
    const v = valoresIA(M), mapa = { mes: 'mes', seis_meses: 'seis', anio: 'anio', largo: 'largo' };
    for (const [k, pz] of Object.entries(mapa)) for (const x of (Array.isArray(hr[k]) ? hr[k] : []).slice(0, 5)) {
      if (!x || !x.t) continue;
      const d = /^\d{4}-\d{2}-\d{2}$/.test(x.d || '') ? x.d : null;
      if (d && d < hoy) continue;
      // «Este mes, nada»: no es una tarea que marcar, es su consejo de esperar (va arriba del plazo, sin botones)
      if (x.esperar === true || ESPERA_IA.test(String(x.t))) { P[pz].push({ fuente: 'ia', id: 'ia:' + normTxt(x.t).slice(0, 60), espera: true, auto: true, t: rellenarIA(x.t, v), pq: x.por_que ? rellenarIA(x.por_que, v) : rellenarIA(x.detalle || x.como || '', v) }); continue; }
      // si GrowFolio ya tiene ese mismo paso (los resultados de IAG, revisar las acciones…), no se repite: se marca
      // que GrowIA coincide en el de la web
      const gemelo = P[pz].concat(...Object.values(P)).find((y) => y.fuente === 'web' && pasosParecidos(y.t, x.t));
      if (gemelo) { gemelo.coincideIA = true; continue; }
      P[pz].push({ fuente: 'ia', id: 'ia:' + normTxt(x.t).slice(0, 60), d, cuando: d ? fechaCorta(d) : '', t: rellenarIA(x.t, v), pq: x.por_que ? rellenarIA(x.por_que, v) : '', como: x.como ? rellenarIA(x.como, v) : '', imp: x.impuestos ? rellenarIA(x.impuestos, v) : '', det: x.por_que || x.como ? '' : rellenarIA(x.detalle || '', v), autor: ia.autor });
    }
  }
  const hechos = (S.cartera.ruta && S.cartera.ruta.hechos) || {};
  for (const k of Object.keys(P)) {
    for (const x of P[k]) { x.hechoK = x.fuente === 'ia' ? hechoIA(x) : hechos[x.id] ? x.id : null; x.hecho = !!x.hechoK; }
    P[k].sort((a, b) => (a.hecho - b.hecho) || ((b.urgente ? 1 : 0) - (a.urgente ? 1 : 0)) || ((a.auto ? 1 : 0) - (b.auto ? 1 : 0)) || String(a.d || '9').localeCompare(String(b.d || '9')));
  }
  return P;
}
/* 16 nov · vender con pérdidas para pagar menos (solo fundador, como todo el Paso a paso): la cantidad exacta, cómo en pasos
   numerados (bróker, orden, día límite, qué hacer con el dinero), desde qué día se puede volver a comprar y lo que cambia en
   la renta. Cada cosa con lo suyo: un fondo se reembolsa (un traspaso no deja la pérdida), la cripto no cierra y en un ETC
   la recompra es de dos meses */
const diaSemCorto = (s) => { const d = deIso(s); return L(`${DIAS_SEM[d.getDay()]} ${d.getDate()} ${MESES[d.getMonth()]}`, `${DIAS_EN[d.getDay()].slice(0, 3)}, ${MESES_EN[d.getMonth()].slice(0, 3)} ${d.getDate()}`); };
// 16 nov: cuántas acciones del radar salen por un importe (enteras; si no llega a una, con decimales): «unas 9 acciones»
function accionesRadar(t, importe) {
  const pe = t && (t.pe > 0 ? t.pe : aEuros(t.p, t.m));
  if (!(pe > 0) || !(importe > 0)) return '';
  const n = importe / pe, k = n >= 1 ? Math.floor(n) : +n.toFixed(2);
  const q = k >= 1 ? fmtNum(k, 0) : fmtNum(k, 2).replace(/0+$/, '');
  return k >= 1 && k < 2 ? L('1 acción', '1 share') : L(`unas ${q} acciones`, `about ${q} shares`);
}
const laborableAntes = (s) => { let d = s; while (deIso(d).getDay() % 6 === 0) d = sumarDias(d, -1); return d; };
// el horario de su bolsa, en hora de España: sin sufijo en Yahoo es EEUU
const cierreBolsa = (inst) => (String((inst && inst.yahoo) || '.').includes('.') ? '17:30' : L('22:00, hora de España', '22:00 Spanish time'));
const horarioBolsa = (inst) => (String((inst && inst.yahoo) || '.').includes('.') ? L('de 9:00 a 17:30', 'from 9:00 to 17:30, Spanish time') : L('de 15:30 a 22:00, hora de España', 'from 15:30 to 22:00, Spanish time'));
// hasta qué día: un fondo tarda uno o dos días en hacer el reembolso (el 18 dic), una acción o un ETC antes de las sesiones
// cortas de Nochebuena y Nochevieja (el 23) y la cripto no cierra (el 30). Si ya ha pasado, lo último que queda del año
function diaLimitePerdida(inst, anio, hoy) {
  const cripto = inst.clase === 'Cripto' && !esRCMVenta(inst), fondo = /^Fondo/.test(inst.tipo || '');
  const pref = cripto ? `${anio}-12-30` : laborableAntes(`${anio}-12-${fondo ? 18 : 23}`);
  if (pref >= hoy) return pref;
  const ult = cripto ? `${anio}-12-31` : laborableAntes(`${anio}-12-30`);
  return ult >= hoy ? ult : hoy;
}
function pasoPerdida(x, c) {
  const { anio, hoy, fa, planes, ganPrevista, ganPrevG, ganPrevR } = c;
  const f = x.f, inst = f.inst, esR = esRCMVenta(inst), base = esR ? fa.rcmT + ganPrevR : fa.gp + ganPrevG;
  const gc = x.cuenta != null ? x.cuenta : x.g; // con la regla de recompra (conRecompra, 22-impuestos.js)
  const cuota = fiscalAnio(anio, ganPrevG, ganPrevR).cuota, ahorro = cuota - fiscalAnio(anio, ganPrevG + (esR ? 0 : gc), ganPrevR + (esR ? gc : 0)).cuota;
  if (ahorro < 15) return null;
  const cripto = inst.clase === 'Cripto' && !esR, fondo = /^Fondo/.test(inst.tipo || ''), accion = inst.tipo === 'Acción';
  const uds = x.uds != null ? x.uds : f.uds, valor = uds * (f.precio || 0), n = oc(fmtNum(uds, esEntero(uds) ? 0 : cripto ? 4 : 2));
  const ud = accion ? L('acciones', 'shares') : fondo ? L('participaciones', 'units') : L('unidades', 'units');
  const nom = esc(inst.corto), bro = esc(f.pos.plataforma || L('tu bróker', 'your broker')), cobras = eur(valor, 0);
  const lim = diaLimitePerdida(inst, anio, hoy), libre = libreRecompra(inst, hoy), queda = Math.max(0, cuota - ahorro), rr = reglaRecompra(inst) || {};
  const libreL = libre ? L(fechaLarga(libre), `${fechaCortaL(libre)} ${libre.slice(0, 4)}`) : '';
  const busca = inst.isin ? L(`busca ${nom} (ISIN ${esc(inst.isin)})`, `search for ${nom} (ISIN ${esc(inst.isin)})`) : L(`busca ${nom}`, `search for ${nom}`);
  const pasos = fondo ? [
    L(`En ${bro}, abre ${nom} y pide un <b>reembolso</b>, no un traspaso: con un traspaso la pérdida no cuenta.`, `In ${bro}, open ${nom} and ask for a <b>redemption</b>, not a transfer: with a transfer the loss doesn't count.`),
    L(`Reembolso ${x.resto ? 'parcial' : 'total'}: <b>${n} ${ud}</b>, unos ${cobras}. Sale al valor liquidativo de uno o dos días después: la cifra final puede moverse un poco.`, `${x.resto ? 'Partial' : 'Full'} redemption: <b>${n} ${ud}</b>, about ${cobras}. It goes out at the net asset value of one or two days later, so the final figure may move a little.`),
    L(`Pídelo como tarde el <b>${diaSemCorto(lim)}</b>, para que se haga antes del 31 de diciembre.`, `Request it by <b>${diaSemCorto(lim)}</b> at the latest, so it's done before 31 December.`),
    L('Con el dinero: otro fondo parecido de otra gestora, o déjalo en efectivo.', 'With the money: a similar fund from another manager, or leave it in cash.'),
    L(`No vuelvas a comprar este fondo hasta el <b>${libreL}</b> si lo vendes hoy (un año y un día después del día en que vendas).`, `Don't buy this fund again until <b>${libreL}</b> if you sell today (one year and one day after the day you sell).`),
  ] : cripto ? [
    L(`Abre ${bro}, entra en ${nom} y pulsa Vender.`, `Open ${bro}, go to ${nom} and tap Sell.`),
    L(`<b>${n} ${ud}</b> con orden limitada a <b>${precioFmt(f.precio)}</b>, el precio de ahora. Cobras unos ${cobras}.`, `<b>${n} ${ud}</b> with a limit order at <b>${precioFmt(f.precio)}</b>, today's price. You get about ${cobras}.`),
    L(`Cualquier día y a cualquier hora (la cripto no cierra), como tarde el <b>${diaSemCorto(lim)}</b>.`, `Any day, any time (crypto never closes), by <b>${diaSemCorto(lim)}</b> at the latest.`),
    L('Con el dinero: otra cripto distinta, o déjalo en efectivo.', 'With the money: a different crypto, or leave it in cash.'),
    L(`Puedes volver a comprar ${nom} cuando quieras: en cripto no se aplica la regla de los dos meses. Si quieres ir a lo seguro, espera hasta el <b>${fechaLarga(sumarDias(sumarMeses(hoy, 12), 1))}</b> (hay quien defiende un año).`, `You can buy ${nom} back whenever you like: the two-month rule doesn't apply to crypto. To be safe, wait until <b>${fechaCortaL(sumarDias(sumarMeses(hoy, 12), 1))} ${+anio + 1}</b> (some argue a one-year rule applies).`),
  ] : [
    L(`Abre ${bro}, ${busca} y pulsa Vender.`, `Open ${bro}, ${busca} and tap Sell.`),
    L(`<b>${n} ${ud}</b> con orden limitada a <b>${precioFmt(f.precio)}</b>, el precio de ahora: unos ${cobras}. Si al cerrar la bolsa no se ha vendido, ponla un poco más baja al día siguiente.`, `<b>${n} ${ud}</b> with a limit order at <b>${precioFmt(f.precio)}</b>, today's price: about ${cobras}. If it hasn't sold by the close, set it a little lower the next day.`),
    L(`Con la bolsa abierta (${horarioBolsa(inst)}), como tarde el <b>${diaSemCorto(lim)}</b>.`, `While the market is open (${horarioBolsa(inst)}), by <b>${diaSemCorto(lim)}</b> at the latest.`),
    esR ? L('Con el dinero: otro ETC parecido de otro emisor, no el mismo; o déjalo en efectivo.', 'With the money: a similar ETC from another issuer, not the same one; or leave it in cash.') : L('Con el dinero: otra empresa o un ETF parecido, no la misma; o déjalo en efectivo.', 'With the money: another company or a similar ETF, not the same one; or leave it in cash.'),
    L(`No vuelvas a comprar ${nom} hasta el <b>${libreL}</b> si vendes hoy (${rr.plazo || 'dos meses'} y un día después del día en que vendas).`, `Don't buy ${nom} again until <b>${libreL}</b> if you sell today (${rr.plazo === 'un año' ? 'one year' : 'two months'} and one day after the day you sell).`),
  ];
  const renta = L(`Lo que pagas por tus ganancias en la renta de ${anio} baja de ${eur(cuota, 0)} a ${eur(queda, 0)}: ${eur(ahorro, 0)} menos.`, `What you pay on your gains in your ${anio} tax return drops from ${eur(cuota, 0)} to ${eur(queda, 0)}: ${eur(ahorro, 0)} less.`);
  const recompra = cripto ? L(' En cripto Hacienda no fija un plazo para volver a comprar.', ' For crypto the tax office sets no waiting period to buy back.') : L(` Si vuelves a comprar ${nom} antes del ${libreL}, esa rebaja no cuenta este año.`, ` If you buy ${nom} back before ${libreL}, that saving doesn't count this year.`);
  return { id: `perdida:${f.pos.id}:${anio}`, d: lim, cuando: L(`hasta el ${diaSemCorto(lim)}`, `by ${diaSemCorto(lim)}`), opcion: true,
    t: x.resto ? L(`Vender las ${n} ${ud} que te quedan de ${nom} (unos ${cobras})`, `Sell the remaining ${n} ${ud} of ${nom} (about ${cobras})`) : L(`Vender tus ${n} ${ud} de ${nom} (unos ${cobras})`, `Sell your ${n} ${ud} of ${nom} (about ${cobras})`),
    pq: `Pierde ${eur(-x.g, 0)}.${x.noResta > 0.5 ? ` De eso, unos ${eur(x.noResta, 0)} no restan este año por la regla de recompra: tienes ${nom} en otra cuenta comprado ${rr.plazo === 'un año' ? 'en el último año' : 'en los dos últimos meses'}, y eso sigue en tu cartera (cuentan ${eur(-gc, 0)}).${x.tambien && x.tambien.length ? ` Si vendes también lo de ${esc(yLista(x.tambien))} (es otro paso de esta lista), esa parte vuelve a restar.` : ''}` : ''}${x.deVenta > 0.5 ? ` Además, al venderlo vuelven a restar unos ${eur(x.deVenta, 0)} de una venta tuya de este año que la regla de recompra tenía aplazada.` : ''}${x.depende > 0.5 ? ` De eso, unos ${eur(x.depende, 0)} solo restan este año si vendes también lo de ${esc(yLista(x.dependeDe) || 'tu otra cuenta')} (es otro paso de esta lista): lo que compraste allí ${rr.plazo === 'un año' ? 'en el último año' : 'en los dos últimos meses'} los aplazaría mientras siga en tu cartera.` : ''}${x.libera > 0.5 ? (x.liberaDe ? ` Si vendes también lo de ${esc(yLista(x.liberaDe) || 'tu otra cuenta')} (es otro paso de esta lista), este hace contar además unos ${eur(x.libera, 0)} de aquella pérdida, que la regla de recompra aplazaba mientras quedaran estas (aquí cuentan ${eur(-gc, 0)}).` : ` Y al venderlo hace contar unos ${eur(x.libera, 0)} de la venta que ya te propone Toisón, que la regla de recompra aplazaba mientras quedaran estas.`) : ''} Venderlo este año ${base > 0 ? `resta de ${esR ? 'tus rendimientos del capital (dividendos, intereses y otros ETC)' : 'tus ganancias'}${ganPrevista && !esR ? ` (contando ${planes.length > 1 ? 'las ventas que propone' : 'la venta que propone'} Toisón)` : ''}` : (comunidadUsuario() === 'paisvasco' ? `quedaría para compensar ${esR ? 'rendimientos del capital' : 'ganancias'} de los 4 años siguientes` : esR ? 'compensa hasta un 25 % de tus ganancias' : 'compensa hasta un 25 % de tus dividendos')}.`,
    pasos, como: `<ol class="t-pasos">${pasos.map((p) => `<li>${p} </li>`).join('')}</ol>`, imp: renta + recompra,
    donde: fondo ? L(`${bro}: reembolso, no traspaso`, `${bro}: redemption, not transfer`) : bro, uds, valor, cuota, queda, lim, recompra: libre,
    acc: `<button class="enlace" data-accion="asesor" data-q="${esc(preguntasDelEstandar() ? `¿Qué supondría en mi renta vender ${inst.corto} con pérdidas antes de fin de año? Calcúlalo con mis ventas de este año.` : `¿Me compensa vender ${inst.corto} con pérdidas antes de fin de año? Calcúlalo con mis ventas de este año.`)}">Pregúntale a la IA</button>`, ref: { f, x, ahorro, ganPrevG, ganPrevR } };
}
const ESPERA_IA = /^\s*(?:(?:este|el) mes|esta semana|este trimestre|de momento|por ahora|ahora mismo|hoy)[,:]?\s+nada\b|^\s*nada que (?:hacer|tocar|mover)\b|^\s*no (?:hagas|toques|muevas) nada\b|^\s*(?:esperar?|aguanta)\b/i;
/* norma antiaplicación (art. 33.5 de la ley del IRPF; para los ETC, art. 25.2.b): si vendes con pérdidas y recompras lo mismo dentro del
   plazo (antes o después de la venta), esa pérdida no resta ese año; se aplaza hasta que vendas lo recomprado */
function reglaRecompra(inst) {
  if (!inst) return null;
  // los ETC (y los ETN) dan rendimiento del capital mobiliario (DGT V0267-25): su regla es la del último párrafo del
  // art. 25.2.b LIRPF, dos meses antes o después coticen donde coticen. Va antes que la cripto: un ETN de bitcoin es un título
  if (esRCMVenta(inst)) return { meses: 2, dias: 61, plazo: 'dos meses', rcm: true, corto: 'Es por Hacienda: si vendes con pérdidas y recompras el mismo ETC en dos meses (antes o después de vender), esa pérdida no resta este año y se aplaza hasta que vendas lo recomprado. En los ETC el plazo es de dos meses coticen donde coticen.' };
  if (inst.clase === 'Cripto') return { dias: 0, corto: 'En cripto no se aplica la regla de los dos meses (no son valores cotizados, según las consultas de Hacienda), pero hay quien defiende que rige la de un año del resto de bienes: si recompras antes, la pérdida podría quedar aplazada hasta que vendas lo recomprado.' };
  // 0.3.9: los dos meses son para lo que cotiza en un mercado regulado de la UE o del EEE (art. 33.5.f LIRPF); lo de
  // fuera (EEUU, Reino Unido desde el Brexit, Suiza…) y los fondos van por la letra g): un año
  const fondo = /^Fondo/.test(inst.tipo || ''), fuera = !fondo && !cotizaEnUE(inst);
  const anual = fondo || fuera, meses = anual ? 12 : 2, dias = anual ? 365 : 61, plazo = anual ? 'un año' : 'dos meses';
  return { meses, dias, plazo, corto: `Es por Hacienda: si vendes con pérdidas y recompras ${fondo ? 'el mismo fondo' : 'la misma acción o ETF'} en ${plazo} (antes o después de vender)${fuera ? ', que es el plazo para lo que cotiza fuera de la UE' : ''}, esa pérdida no resta este año y se aplaza hasta que vendas lo recomprado.` };
}
const libreRecompra = (inst, fecha = hoyIso()) => { const r = reglaRecompra(inst); return r && r.meses ? sumarDias(sumarMeses(fecha, r.meses), 1) : null; };
// ¿cotiza en un mercado regulado de la UE o del EEE? Por el sufijo de Yahoo; sin sufijo es EEUU
const BOLSAS_UE = new Set(['MC', 'PA', 'DE', 'F', 'AS', 'MI', 'BR', 'LS', 'IR', 'HE', 'CO', 'ST', 'VI', 'WA', 'OL', 'AT', 'PR', 'BD', 'IC', 'TL', 'RG', 'VS']);
const PAISES_UE = new Set(['ES', 'FR', 'DE', 'IT', 'NL', 'BE', 'LU', 'PT', 'IE', 'AT', 'FI', 'SE', 'DK', 'PL', 'CZ', 'HU', 'GR', 'SK', 'SI', 'EE', 'LV', 'LT', 'RO', 'BG', 'HR', 'CY', 'MT', 'NO', 'IS', 'LI']);
function cotizaEnUE(inst) {
  const y = String((inst && inst.yahoo) || '');
  if (y.includes('.')) return BOLSAS_UE.has(y.split('.').pop().toUpperCase());
  if (y) return false;
  return PAISES_UE.has(inst && inst.pais);
}

/* el tipo de cada paso, por cómo empieza su id: decide el icono y el color */
const TIPO_PASO = [
  // 0.9: los de las opciones nuevas («aportd» va antes que «aport», que es una fecha)
  [/^aportd:|^reinv:|^costes:/, 'info', 'fondo'], [/^caida:|^oport:|^cripto:|^libres:/, 'compra', 'compra'], [/^tesis:/, 'aviso', 'alerta'], [/^efectivo:/, 'info', 'futuro'],
  [/^venta:|^perdida:/, 'venta', 'venta'], [/^compra:|^idea:/, 'compra', 'compra'], [/^nucleo|^subir/, 'info', 'fondo'],
  [/^limcripto:/, 'venta', 'venta'], [/^perfil:|^deuda:/, 'dato', 'lapiz'], [/^colchonf:|^metaseg:|^metafalta:|^perfilbolsa:/, 'info', 'futuro'],
  [/^stop:/, 'aviso', 'alerta'], [/^res:|^div:|^aport/, 'fecha', 'calendario'], [/^fiscal:|^informe:|^renta:|^m720:|^colchon:/, 'fiscal', 'fiscal'],
  [/^exactas:/, 'dato', 'lapiz'], [/^ia:/, 'ia', 'growia'],
];
function tipoPaso(x) { for (const [re, c, i] of TIPO_PASO) if (re.test(x.id)) return { c, i }; return { c: 'info', i: 'futuro' }; }
// 0.8 (paso 4): los de plumilla de su pareja
const PAREJA_PASO = { venta: 'bajar', compra: 'subir', fondo: 'futuro', alerta: 'aviso', calendario: 'calendario', fiscal: 'fiscalidad', lapiz: 'lapiz', growia: 'asistente', chispa: 'asistente', futuro: 'objetivos' };
const ICONO_PASO = Object.fromEntries(Object.entries(PAREJA_PASO).map(([k, p]) => [k, ICONOS_PL[p]]));
/* cada paso, según lo que pide: algo que hacer tú (numerado y con su casilla), una fecha que vigilar o algo que va solo */
const TIPO_ETQ = { venta: 'Vender', compra: 'Comprar', aviso: 'Vigilar', fiscal: 'Hacienda', dato: 'Completa tus datos', ia: 'Lo hablaste con la IA', info: 'Plan', fecha: 'Fecha' };
const claseRuta = (x) => (x.auto ? 'solo' : tipoPaso(x).c === 'fecha' ? 'fecha' : 'tarea');
function checkRuta(x, n) {
  return `<button class="t-check" data-ruta="${esc(x.id)}" aria-pressed="${x.hecho}" aria-label="${n ? n + '. ' : ''}${x.hecho ? 'Hecho. Marcar como pendiente' : 'Marcar como hecho'}" title="${x.hecho ? 'Hecho. Pulsa para desmarcar' : 'Marcar como hecho'}"><span>${n || ''}</span></button>`;
}
/* Cómo vas (en Análisis, encima de tus objetivos): lo urgente que queda del Paso a paso, lo del mes y tus objetivos.
   Si no hay nada que hacer, se dice: esperar también vale */
function htmlComoVas(M) {
  if (esPublico()) return '';
  let P; try { P = pasosRuta(M); } catch (e) { return ''; }
  const C = comparaObjetivos(M), tareasMes = P.mes.filter((x) => claseRuta(x) === 'tarea' && !x.auto);
  const urg = tareasMes.filter((x) => x.urgente && !x.hecho).length, pend = tareasMes.filter((x) => !x.hecho).length;
  const est = urg ? 'ojo' : C.fuera ? 'ojo' : 'bien';
  const frase = urg ? L(`Te ${urg === 1 ? 'queda una cosa' : `quedan ${urg} cosas`} del Paso a paso que no deberían esperar.`, `${urg} step${urg === 1 ? '' : 's'} shouldn't wait.`)
    : C.fuera ? L(`Vas bien con lo del mes, pero ${C.fuera === 1 ? 'uno de tus objetivos se sale' : `${C.fuera} de tus objetivos se salen`} de lo que querías: lo tienes justo debajo.`, `On track this month, but ${C.fuera} of your goals ${C.fuera === 1 ? 'is' : 'are'} off: see below.`)
    : pend ? L(`Vas bien: este mes te ${pend === 1 ? 'queda un paso' : `quedan ${pend} pasos`}, ninguno urgente.`, `On track: ${pend} step${pend === 1 ? '' : 's'} left this month, none urgent.`)
    : L('Vas bien. Este mes no hace falta tocar nada: tus aportaciones siguen trabajando. Esperar también es una decisión, y a menudo la mejor.', 'On track. Nothing to touch this month: your contributions keep working. Waiting is a decision too, and often the best one.');
  return `<div class="ruta-estado ${est}"><span class="re-ic">${est === 'bien' ? ICONOS.ok : ICONOS.alerta}</span><div><b>${est === 'bien' ? L('Vas bien', 'On track') : L('Ojo', 'Heads up')}</b><p>${esc(frase)}</p>${urg || pend ? `<a class="re-obj ${urg ? 'fuera' : ''}" href="#ruta">${L('Ir al Paso a paso', 'Go to Steps')}</a>` : ''}</div></div>`;
}
/* 0.5, modo público: en el sitio del Paso a paso, «Tu plan». Completo llegará más adelante (iba en la 0.9, que al final fue el rediseño) (tus reglas escritas por ti y lo
   que suponen este mes); mientras, lo que ya sirve: tus aportaciones y tus límites, sin decirte qué comprar o vender */
function vistaTuPlan(M) {
  const ap = aportacionesActivas(), total = sum(ap, ({ a }) => +a.importe || 0);
  const nombreI = (id) => esc((S.inst[id] && (S.inst[id].corto || S.inst[id].nombre)) || id);
  return `<div class="vista-cab"><h1>${L('Tu plan', 'Your plan')}</h1><p>${L('Tus reglas para invertir y lo que suponen cada mes.', 'Your investing rules and what they mean each month.')}</p></div>
    <section class="tp-llega" aria-labelledby="hTpLlega"><span class="re-ico" aria-hidden="true">${ICONOS.ruta}</span><div>
      <h2 id="hTpLlega">${L('Llegará más adelante', 'Coming later')}</h2>
      <p>${L('Escribes tus reglas (cuánto aportar cada mes, cada cuánto repartir, cuánto como máximo en cada cosa) y Toisón te dice lo que suponen este mes y lo que pagarías a Hacienda. Las reglas las pones tú: Toisón no te dice qué comprar ni qué vender.', 'You write your rules (how much to put in each month, how often to rebalance, the most you want in each thing) and Toisón tells you what they mean this month and what you would pay in tax. You set the rules: Toisón does not tell you what to buy or sell.')}</p>
      <p class="k">${L('Mientras tanto, aquí tienes lo que ya funciona: tus aportaciones y tus límites.', 'Meanwhile, here is what already works: your contributions and your limits.')}</p></div></section>
    <div class="dos tp-dos"><section aria-labelledby="hTpAp">
      <div class="sec-cab"><h2 id="hTpAp">${L('Tus aportaciones', 'Your contributions')}</h2><div class="der"><a class="btn peq" href="#plan">${L('Ver y cambiar', 'See and change')}</a></div></div>
      ${ap.length ? `<p class="plan-sub">${L(`${eur(total, 0)} al mes, ${eur(total * 12, 0)} al año`, `${eur(total, 0)} a month, ${eur(total * 12, 0)} a year`)}</p>
      <ul class="plan-l">${ap.map(({ a }) => { const i = S.inst[a.instrumento] || { corto: a.instrumento }; return `<li>${logo(i.dominio, i.corto || i.nombre || '?')}<div class="pl-t"><b>${nombreI(a.instrumento)}</b><small>${[esc(a.plataforma || ''), L(`el día ${esc(a.dia)}`, `on day ${esc(a.dia)}`)].filter(Boolean).join(' · ')}</small></div><div class="pl-n"><b>${eur(+a.importe, 0)}</b><small>${L('al mes', 'a month')}</small></div></li>`; }).join('')}</ul>`
        : `<div class="vacio">${L('No tienes aportaciones periódicas. Si tienes alguna programada en tu bróker, añádela en Inicio, Plan y movimientos, y Toisón la irá sumando sola.', 'You have no regular contributions. If you have one scheduled at your broker, add it in Home, Plan and activity, and Toisón will add it up by itself.')}</div>`}
    </section>
    <div>${htmlObjetivosVs(M)}<p class="nota">${L('Tus límites, tu perfil y tus metas se cambian en', 'Your limits, profile and goals are changed in')} <a href="#objetivos">${L('Análisis, Tus objetivos', 'Analysis, Your goals')}</a>.</p></div></div>`;
}
function vistaRuta(M) {
  if (!pasoVisible()) return vistaTuPlan(M);
  // 0.9: la página la pinta el trozo «paso» (pintarPaso); mientras llega, la cabecera
  return `<div id="panelPaso" class="pp"><div class="vista-cab"><h1>Paso a paso</h1><p>Qué hacer este mes, en orden.</p></div><p class="k pp-cargando">Preparando tu mes…</p></div>`;
}
/* Los pasos de la IA cambian de texto cada vez que revisa la cartera («Pon un stop en Repsol» un día, «Protege
   lo ganado en Repsol con una orden stop» al siguiente), así que lo hecho no se busca solo por el texto exacto:
   un paso de la IA cuenta como hecho si se parece mucho a uno que ya marcaste (las mismas palabras clave) y lo
   marcaste hace poco, o si es casi igual aunque fuera hace meses. La IA, además, recibe lo que ya has hecho para
   no volver a proponerlo. */
const VACIAS_RUTA = new Set(['para', 'con', 'que', 'los', 'las', 'del', 'una', 'unos', 'unas', 'por', 'tus', 'sus', 'este', 'esta', 'cada', 'como', 'mas', 'antes', 'despues', 'desde', 'hasta', 'sobre', 'entre', 'tienes', 'tiene', 'ahora', 'cuando', 'hazlo', 'haz', 'tu', 'su', 'en', 'el', 'la', 'de', 'y', 'a']);
const clavesRuta = (t) => new Set(normTxt(String(t || '').replace(/<[^>]+>/g, ' ')).split(' ').filter((w) => w.length >= 4 && !VACIAS_RUTA.has(w)));
function parecidoRuta(a, b) { if (!a.size || !b.size) return 0; let c = 0; for (const w of a) if (b.has(w)) c++; return c / (a.size + b.size - c); }
function hechoIA(x) {
  const r = (S.cartera && S.cartera.ruta) || {}, hechos = r.hechos || {}, info = r.hechosIA || {};
  if (hechos[x.id]) return x.id;
  const mias = clavesRuta(x.t), hace45 = iso(new Date(Date.now() - 45 * 86400000));
  let mejor = null, nota = 0;
  for (const [k, d] of Object.entries(hechos)) {
    if (!k.startsWith('ia:')) continue;
    const p = parecidoRuta(mias, clavesRuta((info[k] && info[k].t) || k.slice(3)));
    if ((p >= 0.5 && d >= hace45) || p >= 0.75) if (p > nota) { nota = p; mejor = k; }
  }
  return mejor;
}
async function marcarRuta(id) {
  const r = S.cartera.ruta = S.cartera.ruta || {};
  r.hechos = r.hechos || {};
  const x = (() => { try { const P = pasosRuta(S.M || calcular()); for (const k of Object.keys(P)) { const y = P[k].find((z) => z.id === id); if (y) return y; } } catch (e) {} return null; })();
  if (x && x.hecho) {
    // deshacer: también la marca del paso parecido que lo daba por hecho
    for (const k of new Set([id, x.hechoK])) { delete r.hechos[k]; if (r.hechosIA) delete r.hechosIA[k]; }
  } else if (r.hechos[id]) delete r.hechos[id];
  else {
    r.hechos[id] = hoyIso();
    // de los de la IA se guarda el texto, para reconocerlo aunque mañana lo escriba de otra forma
    if (x && x.fuente === 'ia') { r.hechosIA = r.hechosIA || {}; r.hechosIA[id] = { t: String(x.t || '').replace(/<[^>]+>/g, '').slice(0, 200), d: hoyIso() }; }
  }
  // los hechos de hace más de un año ya no hacen falta
  const limite = iso(new Date(Date.now() - 400 * 86400000));
  for (const [k, d] of Object.entries(r.hechos)) if (d < limite) { delete r.hechos[k]; if (r.hechosIA) delete r.hechosIA[k]; }
  if (r.hechosIA) for (const k of Object.keys(r.hechosIA)) if (!r.hechos[k]) delete r.hechosIA[k];
  if (S.M) cacheDe(S.M, '__ruta').delete('r');
  pintar();
  await guardarCarteraCallada('Paso a paso');
}
function cuerpoNum(k, M) {
  const nombre = (f) => `<b style="font-weight:500">${esc(f.inst.corto || f.inst.nombre)}</b>`;
  let cuerpo = '';
  if (k === 'rent') {
    const anios = [...new Set(M.filas.flatMap((f) => Object.keys((f.p && f.p.anios) || {})))].sort().slice(-8);
    cuerpo = `<div class="tabla-w"><table><thead><tr><th>Posición</th><th class="r">1 mes</th><th class="r">3 meses</th><th class="r">En el año</th><th class="r">1 año</th><th class="r">3 años</th><th class="r">5 años</th><th class="r">10 años</th></tr></thead><tbody>
      ${M.filas.map((f) => { const r = (f.p && f.p.rent) || {}; return `<tr><td>${nombre(f)}</td>${['1m', '3m', 'ytd', '1a'].map((k) => `<td class="r ${cls(r[k])}">${pctS(r[k], 1)}</td>`).join('')}${['3a', '5a', '10a'].map((k) => `<td class="r ${cls(r[k + '_anual'])}">${r[k + '_anual'] == null ? '—' : pctS(r[k + '_anual'], 1)}<small>${r[k] == null ? '' : 'total ' + pctS(r[k], 0)}</small></td>`).join('')}</tr>`; }).join('')}
      </tbody></table></div><p class="nota">Rentabilidad del precio en euros. A 3, 5 y 10 años, arriba lo que da al año y abajo el total. Tu rentabilidad real depende de cuándo compraste y está en cada ficha.</p>
      <div class="sec-cab" style="margin-top:36px"><h2>Año a año</h2></div>
      <div class="tabla-w"><table><thead><tr><th>Posición</th>${anios.map((a) => `<th class="r">${a}</th>`).join('')}</tr></thead><tbody>
      ${M.filas.map((f) => { const a = (f.p && f.p.anios) || {}; return `<tr><td>${nombre(f)}</td>${anios.map((y) => `<td class="r ${a[y] == null ? '' : cls(Math.round(a[y]))}">${a[y] == null ? '—' : pctS(a[y], 0)}</td>`).join('')}</tr>`; }).join('')}
      </tbody></table></div><p class="nota">El año en curso va hasta hoy.</p>`;
  } else if (k === 'riesgo') {
    const serie = serieCartera(M, 366);
    const vol = volatilidadSerie(serie);
    const cr = claseRiesgo(vol);
    cuerpo = `${htmlCaida(M)}${cr ? `<div class="resumen-fila"><div><span class="k">Riesgo de tu cartera</span><span class="v">${cr} de 7</span><small class="k">7 es lo más arriesgado</small></div><div><span class="k">Cuánto se ha movido</span><span class="v">${pct(vol, 1)}</span><small class="k">volatilidad del último año</small></div><div><span class="k">Peor caída del último año</span><span class="v down">${pct(caidaMaxima(serie), 1)}</span></div></div>` : ''}
      <div class="tabla-w"><table class="resp"><thead><tr><th>Posición</th><th>Riesgo</th><th class="r">Volatilidad</th><th class="r">Peor caída 1 año</th><th class="r">Beta (frente a su bolsa)</th><th class="r">Peso</th></tr></thead><tbody>
      ${[...M.filas].sort((a, b) => ((b.p && b.p.riesgo) || 0) - ((a.p && a.p.riesgo) || 0)).map((f) => `<tr><td>${nombre(f)}</td><td>${f.p && f.p.riesgo ? `<div class="medidor" style="width:120px;margin-top:6px" role="img" aria-label="${f.p.riesgo} de 7">${[1, 2, 3, 4, 5, 6, 7].map((n) => `<i class="${n <= f.p.riesgo ? 'on' : ''}"></i>`).join('')}</div>` : '—'}</td><td class="r">${f.p ? pct(f.p.volatilidad, 1) : '—'}</td><td class="r down">${f.p && f.p.tecnico ? pct(f.p.tecnico.caida_max_1a, 1) : '—'}</td><td class="r">${f.p && f.p.fundamentales && f.p.fundamentales.beta != null ? fmtNum(f.p.fundamentales.beta, 2) : '—'}</td><td class="r">${pct(f.peso, 1)}</td></tr>`).join('')}
      </tbody></table></div><p class="nota">Riesgo: escala oficial de 1 a 7 según la volatilidad. La beta dice cuánto se mueve una acción cuando se mueve el índice de su bolsa (el Ibex 35 para las españolas, el S&P 500 para las de EEUU; 1 = igual); la calcula Toisón con el último año, semana a semana. El riesgo de tu cartera (arriba) se calcula con tus posiciones de hoy y los precios del último año.</p>`;
  } else if (k === 'costes') {
    const conTer = M.filas.filter((f) => f.inst.ter != null);
    const costeAnual = sum(conTer, (f) => (f.valor * f.inst.ter) / 100);
    const baseTer = sum(conTer, (f) => f.valor);
    cuerpo = `<div class="resumen-fila"><div><span class="k">Gastos de fondos al año</span><span class="v">${eur(costeAnual, 0)}</span></div><div><span class="k">Comisión media de los fondos</span><span class="v">${pct(baseTer ? (costeAnual / baseTer) * 100 : 0, 2)}</span></div><div><span class="k">Dividendos al año</span><span class="v">${eur(M.dividendos, 0)}</span></div><div><span class="k">Tras impuestos (${pctTramo(tramoAhorro())} %)</span><span class="v">${eur(M.dividendos * (1 - tramoAhorro()), 0)}</span></div></div>
      <div class="tabla-w"><table class="resp"><thead><tr><th>Posición</th><th class="r" title="Lo que cobra el fondo cada año (TER), ya descontado de su precio">Comisión</th><th class="r">Gasto al año</th><th class="r">Dividendo</th><th class="r">Cobro al año</th><th class="r">Próximo</th></tr></thead><tbody>
      ${M.filas.map((f) => `<tr><td>${nombre(f)}</td><td class="r">${f.inst.ter != null ? pct(f.inst.ter, 2) : '—'}</td><td class="r">${f.inst.ter != null ? eur((f.valor * f.inst.ter) / 100, 0) : '—'}</td><td class="r">${f.p && f.p.dividendo_pct ? pct(f.p.dividendo_pct, 1) : '—'}</td><td class="r">${f.p && f.p.dividendo_pct ? eur((f.valor * f.p.dividendo_pct) / 100, 0) : '—'}</td><td class="r">${f.p && f.p.ex_dividendo ? fechaCorta(f.p.ex_dividendo) : '—'}</td></tr>`).join('')}
      </tbody></table></div><p class="nota">Dividendos brutos de los últimos 12 meses sobre el precio de hoy. Los de empresas españolas llegan con el 19 % ya retenido; los de fuera pueden traer además la retención de su país; en Hacienda ves cuánto recuperas.</p>`;
  } else if (k === 'dentro') {
    const d = empresasPorDentro(M);
    const top = d.filas.slice(0, 20);
    const max = top.length ? top[0].v : 1;
    cuerpo = `${htmlSolapes(M)}<p class="nota" style="margin:0 0 18px">Las empresas en las que tienes más dinero, sumando las que compras directamente y las que hay dentro de tus fondos indexados (las 10 mayores de cada uno).</p>
      <ul class="barras">${top.map((x) => `<li><span class="n"><span class="n-t" title="${esc(x.n)}">${esc(x.n)}</span>${x.directa ? '<span class="chip info">directa</span>' : ''}</span><span class="b"><i class="${x.directa ? 'dir' : ''}" style="width:${((x.v / max) * 100).toFixed(1)}%"></i></span><span class="r">${eur(x.v, 0)}<small class="k" style="display:block;font-size:12px">${pct(M.total ? (x.v / M.total) * 100 : 0, 1)}</small></span></li>`).join('')}</ul>
      <p class="nota">Pesos de los ETF de referencia (IVV, IEUR, EEM, VB y SCZ). Estas 20 suman ${eur(sum(top, (x) => x.v), 0)}, un ${pct(M.total ? (sum(top, (x) => x.v) / M.total) * 100 : 0, 1)} de tu patrimonio.</p>`;
  } else if (k === 'apuestas') {
    const ref = S.inst[S.ref];
    const pRef = S.precios && S.precios.instrumentos && S.precios.instrumentos[S.ref];
    const precioRef = (S.live[S.ref] && S.live[S.ref].precio) || (pRef && pRef.precio);
    const apu = M.filas.filter((f) => f.pos.entrada && f.pos.entrada.fecha && f.pos.entrada.precio);
    cuerpo = apu.length ? `<div class="tabla-w"><table class="resp"><thead><tr><th>Acción</th><th class="r">Tuya</th><th class="r">${esc(ref ? ref.corto : 'Índice')}</th><th class="r">Diferencia</th><th class="r">En euros</th></tr></thead><tbody>
      ${apu.map((f) => {
        const e = f.pos.entrada;
        const mia = f.precio ? (f.precio / e.precio - 1) * 100 : null;
        const b0 = precioEn(histDe(S.ref), e.fecha, 'antes');
        const ind = b0 && precioRef ? (precioRef / b0 - 1) * 100 : null;
        const dif = mia != null && ind != null ? mia - ind : null;
        return `<tr><td>${nombre(f)}<small>desde el ${fechaCorta(e.fecha)} a ${precioFmt(+e.precio)}</small></td><td class="r ${cls(mia)}">${pctS(mia, 1)}</td><td class="r ${cls(ind)}">${pctS(ind, 1)}</td><td class="r ${cls(dif)}">${dif == null ? '—' : (dif > 0 ? '+' : '') + fmtNum(dif, 1) + ' puntos'}</td><td class="r ${cls(dif)}">${dif == null ? '—' : eurS((f.coste * dif) / 100, 0)}</td></tr>`;
      }).join('')}</tbody></table></div><p class="nota">Solo el precio, sin dividendos ni comisiones. Para que una acción salga aquí, ponle fecha y precio de entrada en su ficha (Editar).</p>`
      : '<div class="vacio">Ninguna posición tiene fecha y precio de entrada. Añádelos en la ficha de la posición (Editar).</div>';
  }
  return cuerpo;
}
/* ---------- 0.3.11: lo que cobrarás de dividendos cada mes de los próximos 12 ----------
   Cada acción repite lo que pagó en los últimos 12 meses, un año después, con tus acciones de hoy. Va en el mes en
   que se fija el dividendo (la fecha ex-dividendo: hay que tenerla el día antes); el dinero llega unas semanas
   después. Si ya se sabe su próximo ex-dividendo, el que toca va en esa fecha. Neto: menos lo que retiene su país y
   no recuperas y menos tu tramo del ahorro, que es lo que acabas pagando en la renta. */
function dividendosMeses(M) {
  const hoy = hoyIso(), mes0 = hoy.slice(0, 8) + '01', fin = sumarMeses(mes0, 12), hace1a = sumarDias(hoy, -365);
  const meses = Array.from({ length: 12 }, (_, i) => ({ k: sumarMeses(mes0, i).slice(0, 7), bruto: 0, neto: 0, de: [] }));
  const t = tramoAhorro(), sinCal = [];
  for (const f of M.filas) {
    const p = f.p || {};
    if (!(f.uds > 0)) continue;
    const todos = Array.isArray(p.dividendos_pagos) ? p.dividendos_pagos.filter(([, v]) => v > 0) : null;
    const pagos = todos ? todos.filter(([d]) => d > hace1a) : null;
    /* 30 nov (0.9j): el pago del año pasado que corresponde al ex-dividendo ya anunciado puede tener algo más de un año
       (IAG: 27 nov 2025, y el de este año, el 3 dic): fuera de los últimos 365 días, el corte anunciado desaparecía de la
       lista unos días cada año, y el día del corte no salía «Hoy corta dividendo». Si ningún pago del último año cae
       cerca del anunciado, vale el último de antes que caiga cerca (a 75 días o menos, como abajo) */
    if (pagos && p.ex_dividendo && p.ex_dividendo >= hoy && !pagos.some(([d]) => Math.abs(diasEntre(sumarMeses(d, 12), p.ex_dividendo)) <= 75)) {
      const viejo = todos.filter(([d]) => d <= hace1a && Math.abs(diasEntre(sumarMeses(d, 12), p.ex_dividendo)) <= 75).sort((a, b) => (a[0] < b[0] ? -1 : 1)).pop();
      if (viejo) pagos.push(viejo);
    }
    if (!pagos || !pagos.length) { if (p.dividendo_pct > 0) sinCal.push({ n: f.inst.corto || f.inst.nombre, anual: (f.valor * p.dividendo_pct) / 100 }); continue; }
    const aEur = p.precio > 0 && p.precio_local > 0 ? p.precio / p.precio_local : 1;
    const fis = fiscalidadSede(f.inst.pais, f.inst.tipo);
    const prox = pagos.map(([d, v]) => [sumarMeses(d, 12), v]).sort((a, b) => (a[0] < b[0] ? -1 : 1));
    if (p.ex_dividendo && p.ex_dividendo >= hoy) {
      const k = prox.reduce((m, x, i) => (Math.abs(diasEntre(x[0], p.ex_dividendo)) < Math.abs(diasEntre(prox[m][0], p.ex_dividendo)) ? i : m), 0);
      if (Math.abs(diasEntre(prox[k][0], p.ex_dividendo)) <= 75) prox[k][0] = p.ex_dividendo;
    }
    for (const [d, v] of prox) {
      if (d < hoy || d >= fin) continue;
      const m = meses.find((x) => x.k === d.slice(0, 7)); if (!m) continue;
      const bruto = f.uds * v * aEur, neto = bruto * (1 - t - (fis.pierde || 0) / 100);
      m.bruto += bruto; m.neto += neto; m.de.push({ n: f.inst.corto || f.inst.nombre, d, bruto, neto });
    }
  }
  return { meses, sinCal, bruto: sum(meses, (m) => m.bruto), neto: sum(meses, (m) => m.neto), t };
}
/* lo que habrás cobrado de dividendos en el año (aprox.): lo que pagó cada acción con fecha ex-dividendo entre el
   1 de enero y hoy, por las acciones que tenías ese día (lo comprado después no cuenta; lo que ya tenías al
   apuntarlo, sí, salvo que dijeras que lo tienes desde más tarde). Para recordarlo en Hacienda: es una pista, el dato
   bueno es el informe del bróker */
function dividendosAnio(M, anio = new Date().getFullYear()) {
  const ini = `${anio}-01-01`, hoy = hoyIso(), de = [];
  for (const f of M.filas) {
    const p = f.p || {};
    if (!Array.isArray(p.dividendos_pagos)) continue;
    let lotes; try { lotes = lotesDe(f.pos); } catch (e) { continue; }
    const aEur = p.precio > 0 && p.precio_local > 0 ? p.precio / p.precio_local : 1;
    for (const [d, v] of p.dividendos_pagos) {
      if (d < ini || d > hoy || !(v > 0)) continue;
      const uds = sum(lotes.filter((l) => (l.mezcla ? !f.pos.desde || f.pos.desde < d : l.f < d)), (l) => l.u);
      if (uds > 0) de.push({ n: f.inst.corto || f.inst.nombre, d, bruto: uds * v * aEur });
    }
  }
  return { bruto: sum(de, (x) => x.bruto), de };
}
function htmlDividendos12(M) {
  const D = dividendosMeses(M);
  if (!D.bruto && !D.sinCal.length) return '';
  const max = Math.max(...D.meses.map((m) => m.bruto), 1);
  const nombreMes = (k) => { const d = deIso(k + '-01'); return IDIOMA === 'en' ? MESES_EN[d.getMonth()].slice(0, 3) : MESES[d.getMonth()]; };
  const barras = D.meses.map((m) => {
    const tip = m.bruto ? `${m.de.map((x) => `${x.n}: ${eur(x.neto, 0)} (${eur(x.bruto, 0)} ${L('brutos', 'gross')})`).join('; ')}` : L('nada', 'nothing');
    const alto = (m.bruto / max) * 100, altoN = (m.neto / max) * 100;
    return `<div class="d12-m" tabindex="0" aria-label="${esc(`${nombreMes(m.k)}: ${m.bruto ? L(`${eur(m.neto, 0)} netos. ${tip}`, `${eur(m.neto, 0)} net. ${tip}`) : L('nada', 'nothing')}`)}"><span class="d12-tip" role="tooltip">${esc(tip)}</span>
      <div class="d12-col">${m.bruto ? `<i class="d12-imp" style="height:${alto.toFixed(1)}%"></i><i class="d12-neto" style="height:${Math.max(0, altoN).toFixed(1)}%"></i>` : ''}</div>
      <span class="d12-v">${m.neto >= 1 ? eur(m.neto, 0) : ''}</span><span class="d12-l">${nombreMes(m.k)}</span></div>`;
  }).join('');
  // la tabla, como tabla también en el móvil (Carlos, 4 nov: con table.resp cada mes salía como una ficha suelta y «quedaba raro»)
  const lista = D.meses.filter((m) => m.bruto).map((m) => `<tr><th scope="row">${nombreMes(m.k).slice(0, 3)}<small>${m.k.slice(0, 4)}</small></th><td class="d12-de">${esc(m.de.map((x) => x.n).join(', '))}</td><td>${eur(m.bruto, 0)}</td><td><b>${eur(m.neto, 0)}</b></td></tr>`).join('');
  return `<section class="div12" aria-labelledby="hDiv12">
    <div class="sec-cab"><h3 id="hDiv12">${L('Tus dividendos, mes a mes', 'Your dividends, month by month')}</h3><span class="k">${D.bruto ? L(`próximos 12 meses: ${eur(D.neto, 0)} netos de ${eur(D.bruto, 0)}`, `next 12 months: ${eur(D.neto, 0)} net of ${eur(D.bruto, 0)}`) : L('aún sin las fechas de los pagos', 'payment dates not in yet')}</span></div>
    ${!D.bruto ? `<p>${L(`Toisón está bajando cuándo paga cada una y cuánto; en unas horas sale aquí el calendario de los próximos 12 meses. Mientras, lo que reparten al año: ${yLista(D.sinCal.map((x) => `${esc(x.n)} (unos ${eur(x.anual, 0)} brutos)`))}.`, `Toisón is fetching when and how much each one pays; within hours the next-12-months calendar shows here. Meanwhile, what they pay a year: ${yLista(D.sinCal.map((x) => `${esc(x.n)} (about ${eur(x.anual, 0)} gross)`))}.`)}</p>` : ''}
    ${D.bruto ? `<div class="d12-barras">${barras}</div>
    <div class="d12-ley"><span><i class="d12-neto"></i>${L('Para ti', 'Yours')}</span><span><i class="d12-imp"></i>${L('Hacienda y la retención de fuera', 'Tax and foreign withholding')}</span></div>
    <details class="d12-det"><summary><span>${L('Mes a mes, en una tabla', 'Month by month, as a table')}</span>${SVG('<path d="M6 9l6 6 6-6"/>', 2)}</summary><table class="d12-tabla"><thead><tr><th scope="col">${L('Mes', 'Month')}</th><th scope="col">${L('De', 'From')}</th><th scope="col">${L('Bruto', 'Gross')}</th><th scope="col">${L('Para ti', 'Yours')}</th></tr></thead><tbody>${lista}</tbody><tfoot><tr><th scope="row" colspan="2">${L('En 12 meses', 'Over 12 months')}</th><td>${eur(D.bruto, 0)}</td><td><b>${eur(D.neto, 0)}</b></td></tr></tfoot></table></details>` : ''}
    ${!D.bruto ? '' : `<p class="nota">${L(`Repite lo que pagó cada empresa en los últimos 12 meses, con tus acciones de hoy. Va en el mes en que se fija (ex-dividendo); el dinero llega unas semanas después. Neto: con tu tramo del ahorro (${pctTramo(D.t)} %) y lo que retiene su país y no recuperas.`, `It repeats what each company paid in the last 12 months, with your shares today. It goes in the month it's set (ex-dividend); the money arrives a few weeks later. Net: with your savings-tax rate (${pctTramo(D.t)} %) and what its country withholds that you don't get back.`)}${D.sinCal.length ? ' ' + L(`Aún sin las fechas de sus pagos (Toisón las va bajando; salen en unas horas): ${yLista(D.sinCal.map((x) => `${esc(x.n)}, unos ${eur(x.anual, 0)} al año`))}.`, `Payment dates not in yet (Toisón is fetching them; they show within hours): ${yLista(D.sinCal.map((x) => `${esc(x.n)}, about ${eur(x.anual, 0)} a year`))}.`) : ''}</p>`}
  </section>`;
}

/* ---------- 0.3.11: ¿se pisan tus fondos? ----------
   Dos fondos indexados de grandes empresas que invierten en la misma zona llevan casi las mismas empresas (las pesan
   por su tamaño): lo que se pisan es lo que comparten de cada zona. Un fondo de empresas pequeñas no se pisa con
   uno de grandes aunque sean de la misma zona. */
const esPeque = (i) => /small|peque|mid.?cap|russell 2000/i.test(`${i.nombre || ''} ${i.corto || ''}`);
function solapamientos(M) {
  const fondos = [];
  const vistos = new Set();
  for (const f of M.filas) {
    const i = f.inst;
    if (!(f.valor > 0) || i.clase !== 'Renta variable' || !(/^Fondo/.test(i.tipo || '') || i.tipo === 'ETF') || !i.region || vistos.has(i.id)) continue;
    vistos.add(i.id); fondos.push(f);
  }
  const pares = [];
  for (let a = 0; a < fondos.length; a++) for (let b = a + 1; b < fondos.length; b++) {
    const A = fondos[a].inst, B = fondos[b].inst;
    if (esPeque(A) !== esPeque(B)) continue;
    const zonas = Object.keys(A.region).filter((r) => r !== 'Otros' && B.region[r]).map((r) => [r, Math.min(A.region[r], B.region[r])]).filter(([, v]) => v > 0).sort((x, y) => y[1] - x[1]);
    const pct = sum(zonas, ([, v]) => v);
    if (pct >= 15) pares.push({ a: fondos[a], b: fondos[b], pct, zonas });
  }
  return { fondos, pares: pares.sort((x, y) => y.pct - x.pct) };
}
function htmlSolapes(M) {
  const S2 = solapamientos(M);
  if (S2.fondos.length < 2) return '';
  const n = (f) => `<b>${esc(f.inst.corto || f.inst.nombre)}</b>`;
  const cuerpo = S2.pares.length ? `<ul class="solapes">${S2.pares.map((p) => `<li>${L(`${n(p.a)} y ${n(p.b)} se pisan en un <b>${fmtNum(p.pct, 0)} %</b>: los dos llevan las grandes de ${yLista(p.zonas.slice(0, 3).map(([r]) => esc(r)))}.`, `${n(p.a)} and ${n(p.b)} overlap by <b>${fmtNum(p.pct, 0)} %</b>: both hold the large companies of ${yLista(p.zonas.slice(0, 3).map(([r]) => esc(r)))}.`)}</li>`).join('')}</ul>
    <p class="nota">${L('No es malo, pero esa parte la pagas con dos comisiones y pesa más de lo que parece. Si quieres simplificar, uno de los dos puede bastar: un traspaso entre fondos no paga impuestos.', 'It isn’t bad, but you pay two fees for that part and it weighs more than it seems. To simplify, one of them may be enough: switching between funds is tax-free.')}</p>`
    : `<p>${L('Tus fondos no se pisan: cada uno pone el dinero en una zona distinta o en empresas de otro tamaño.', 'Your funds don’t overlap: each one invests in a different region or in companies of a different size.')}</p>`;
  return `<section class="solape" aria-labelledby="hSolape"><h3 id="hSolape">${L('¿Se pisan tus fondos?', 'Do your funds overlap?')}</h3>${cuerpo}</section>`;
}

/* 0.3.10: lo que ha rendido tu dinero de verdad (con tus compras y ventas y sus fechas) y frente a qué índice */
function htmlRentReal(M) {
  const R = rentabilidadCartera(M);
  if (!R.flujos.length && !R.sinFecha.length) return '';
  const chips = `<div class="rr-chips" role="group" aria-label="${L('Comparar con', 'Compare with')}">${BENCH.map((b) => `<button type="button" data-bench="${b.id}" aria-pressed="${S.bench === b.id}">${esc(nombreBench(b))}</button>`).join('')}</div>`;
  const cab = (t, k) => `<div class="sec-cab"><h2 id="hRentReal">${t}</h2>${k ? `<span class="k">${k}</span>` : ''}</div>`;
  if (R.sinFecha.length) {
    return `<section class="rent-real" aria-labelledby="hRentReal">${cab(L('Lo que ha rendido tu dinero', 'What your money has earned'))}
      <p>${L(`Para calcularlo hace falta saber cuándo metiste el dinero. Falta en ${yLista(R.sinFecha.map(esc))}: lo tenías antes de apuntarlo en Toisón y no sabemos desde cuándo.`, `To work it out we need to know when you put the money in. It's missing for ${yLista(R.sinFecha.map(esc))}: you had it before logging it in Toisón and we don't know since when.`)}</p>
      <div class="fila-btns" style="justify-content:flex-start"><button type="button" class="btn peq pri" data-accion="inicio-inv">${L('Decir cuándo empecé a invertir', 'Say when I started investing')}</button></div>
      <p class="nota">${L('O pon en cada una, en Editar, desde cuándo la tienes: es más exacto.', 'Or set, in Edit, since when you have each one: it’s more accurate.')}</p></section>`;
  }
  const b = benchDe(S.bench), bm = benchMismoDinero(R, b.id);
  const desdeTxt = L(`desde el ${fechaLarga(R.desde)}`, `since ${fechaLarga(R.desde)}`);
  const ganTxt = L(`Metiste ${eur(R.metido, 0)}${R.sacado > 0 ? `, sacaste ${eur(R.sacado, 0)}` : ''} y hoy vale ${eur(R.valor, 0)}.`, `You put in ${eur(R.metido, 0)}${R.sacado > 0 ? `, took out ${eur(R.sacado, 0)}` : ''} and today it’s worth ${eur(R.valor, 0)}.`);
  let cifras;
  if (R.corto) {
    cifras = `<div class="rr-cifras">
      <div><span class="k">${L('Has ganado', 'You’ve made')}</span><b class="${cls(R.ganado)}">${eurS(R.ganado, 0)}</b><small>${ganTxt}</small></div>
      <div><span class="k">${L('Al año', 'Per year')}</span><b>—</b><small>${L(`Llevas ${R.dias} días: pasarlo a «al año» engañaría. Sale a partir de mes y medio.`, `It’s been ${R.dias} days: annualising would mislead. It shows after six weeks.`)}</small></div>
    </div>`;
  } else {
    cifras = `<div class="rr-cifras">
      <div><span class="k">${L('Tu dinero, al año', 'Your money, per year')}</span><b class="${cls(R.tir)}">${R.tir == null ? '—' : pctS(R.tir, 1)}</b><small>${L('La TIR: cuenta cuándo metiste y sacaste cada euro. Es la que se compara con un depósito.', 'The IRR: it counts when you put in and took out each euro. Compare it with a deposit.')}</small></div>
      <div><span class="k">${L('La cartera, sin tus aportaciones', 'The portfolio, net of your deposits')}</span><b class="${cls(R.twr && R.twr.total)}">${R.twr ? pctS(R.twr.total, 1) : '—'}</b><small>${R.twr ? (R.twr.anual != null ? L(`${pctS(R.twr.anual, 1)} al año. La TWR: la que se compara con un índice.`, `${pctS(R.twr.anual, 1)} a year. The TWR: compare it with an index.`) : L('La TWR: la que se compara con un índice.', 'The TWR: compare it with an index.')) : L('No hay precios de todo lo que has tenido.', 'There are no prices for everything you’ve held.')}</small></div>
      <div><span class="k">${L('Has ganado', 'You’ve made')}</span><b class="${cls(R.ganado)}">${eurS(R.ganado, 0)}</b><small>${ganTxt}</small></div>
    </div>`;
  }
  let comp;
  if (bm.sinDatos) comp = `<p class="rr-frase">${L(`No hay precios del ${esc(nombreBench(b))} desde el ${fechaLarga(R.desde)}${bm.desdeDatos ? ` (los hay desde el ${fechaLarga(bm.desdeDatos)})` : ''}: elige otro.`, `There are no ${esc(nombreBench(b))} prices since ${fechaLarga(R.desde)}${bm.desdeDatos ? ` (only since ${fechaLarga(bm.desdeDatos)})` : ''}: pick another.`)}</p>`;
  else {
    const dif = R.valor - bm.valor;
    comp = `<p class="rr-frase">${L(`Con el mismo dinero, los mismos días, en el <b>${esc(nombreBench(b))}</b> tendrías hoy <b>${eur(bm.valor, 0)}</b>: ${Math.abs(dif) < 0.5 ? 'lo mismo que tú' : `<b class="${cls(dif)}">${eur(Math.abs(dif), 0)} ${dif > 0 ? 'menos' : 'más'}</b> que tú`}.`, `With the same money, on the same days, in the <b>${esc(nombreBench(b))}</b> you’d have <b>${eur(bm.valor, 0)}</b> today: ${Math.abs(dif) < 0.5 ? 'the same as you' : `<b class="${cls(dif)}">${eur(Math.abs(dif), 0)} ${dif > 0 ? 'less' : 'more'}</b> than you`}.`)}${!R.corto && bm.tir != null && R.tir != null ? L(` Tu dinero, un ${pctS(R.tir, 1)} al año; ahí, un ${pctS(bm.tir, 1)}.`, ` Your money, ${pctS(R.tir, 1)} a year; there, ${pctS(bm.tir, 1)}.`) : ''}</p>
      <p class="nota">${L(`El ${esc(nombreBench(b))} (${esc(b.x)}) ha hecho un ${pctS(bm.total, 1)} ${desdeTxt}${bm.anual != null ? `, un ${pctS(bm.anual, 1)} al año` : ''}${R.twr && !R.corto ? `; tu cartera, un ${pctS(R.twr.total, 1)}` : ''}.`, `The ${esc(nombreBench(b))} (${esc(b.xe)}) did ${pctS(bm.total, 1)} ${desdeTxt}${bm.anual != null ? `, ${pctS(bm.anual, 1)} a year` : ''}${R.twr && !R.corto ? `; your portfolio, ${pctS(R.twr.total, 1)}` : ''}.`)}</p>`;
  }
  const notas = [L('Sin los dividendos que has cobrado (Toisón no los apunta uno a uno): si tienes acciones que reparten, lo tuyo es algo más.', 'Without the dividends you’ve received (Toisón doesn’t log them one by one): if you hold dividend stocks, yours is a bit higher.')];
  if (R.mezcla) {
    const poco = R.supuestas.filter((x) => x.como === 'poco').sort((a, b) => (a.d < b.d ? -1 : 1)), golpe = R.supuestas.filter((x) => x.como === 'golpe');
    const lista = (xs) => yLista(xs.map((x) => `${esc(x.n)} ${L('desde', 'since')} ${mesAnio(x.d)}`));
    const pocoTxt = !poco.length ? '' : poco.length <= 3 ? lista(poco) : L(`${poco.length} posiciones; la que antes empieza, ${esc(poco[0].n)}, desde ${mesAnio(poco[0].d)}`, `${poco.length} holdings; the earliest, ${esc(poco[0].n)}, since ${mesAnio(poco[0].d)}`);
    notas.push(L(`Lo que ya tenías al apuntarlo en Toisón no tiene fechas, así que cuenta como lo que mejor cuadra con tu precio medio${poco.length ? `: comprado poco a poco, lo mismo cada mes (${pocoTxt})` : ''}${golpe.length ? `${poco.length ? ', o' : ':'} de golpe el día que dijiste (${lista(golpe)})` : ''}. Si pones en Editar desde cuándo tienes cada cosa, sale más exacto.`, `What you had before logging it has no dates, so it counts as whatever best fits your average price${poco.length ? `: bought gradually, the same each month (${pocoTxt})` : ''}${golpe.length ? `${poco.length ? ', or' : ':'} all at once on the date you gave (${lista(golpe)})` : ''}. Setting since when you have each one (Edit) makes it more accurate.`));
  }
  notas.push(L('Sin el efectivo: se mide lo invertido.', 'Cash is left out: this measures what’s invested.'));
  return `<section class="rent-real" aria-labelledby="hRentReal">${cab(L('Lo que ha rendido tu dinero', 'What your money has earned'), desdeTxt)}
    ${cifras}
    <div class="rr-comp"><span class="k">${L('Frente a', 'Against')}</span>${chips}${comp}</div>
    <p class="nota">${notas.join(' ')}</p>
  </section>`;
}
