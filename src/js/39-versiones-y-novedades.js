/* =====================================================================
   Versiones. Mientras la web esté en alfa va por 0.1.x: el último número sube con cada actualización
   (0.1.9 → 0.1.10 → 0.1.11) y el del medio solo con un salto grande, como pasar a beta (0.2.0). La primera
   vez que abres la web después de una versión nueva sale "¿Qué se ha mejorado?", con un dibujo por cambio.
   ===================================================================== */
// VERSION está en src/js/version.js (0.6: un solo sitio para la versión)
/* 0.8.3a: Carlos la llamó con letra, pero trae novedades: con cosas, sale en la hoja corta como una intermedia
   (caminoNovedades, 46-lo-nuevo.js). Cerrada el 8 nov con la hora de verdad */
/* 0.9 (15 nov): el rediseño. El plan decía «Toisón, para cualquiera» (27 dic; claude/versiones/0.9.md): Carlos decidió el
   15 nov publicar como 0.9 lo que llevaba la rama v0.9-rediseno, tras la revisión aparte (claude/sesion-revision-09.md).
   El Paso a paso es del modo fundador: aquí lo ve solo el dueño */
const NOVEDADES = [
  { v: '0.9k', f: '2026-12-01', h: '02:00', t: 'La cifra de hoy de cada fondo, bien también el día de la aportación', arreglos: [
    'En «Tu cartera de un vistazo», el día de tu aportación automática lo de hoy de ese fondo salía algo más bajo (+4,87 % con el fondo a +5 %): contaba como si la aportación que aún no tiene precio también se hubiera movido.',
  ] },
  { v: '0.9j', f: '2026-11-30', h: '21:30', t: 'Dividendos y Día a día, sin cortes', arreglos: [
    'El próximo dividendo ya anunciado de una acción ya no desaparece de los cobros que vienen cuando el pago del año pasado tiene algo más de un año (le pasaba estos días a IAG con su corte de diciembre). El día del corte, la IA vuelve a saber que la bajada es el dividendo.',
    'En el Día a día del móvil, los días de más de mil euros se cortaban en su casilla: ahora van en miles, como «−2,2k».',
  ] },
  { v: '0.9i', f: '2026-11-23', h: '19:45', t: 'Tus fondos, al día', arreglos: [
    'Los fondos indexados ya no se quedan en el valor de hace dos días: hasta que llega su valor liquidativo (uno o dos días después), su valor y lo de hoy se estiman con lo que se mueve su índice. Van con «≈» delante.',
    'El fondo de Europa de Amundi salía cada mañana con el cambio del día anterior como si fuera de hoy (el lunes 23, −2,17 % con Europa subiendo un 2 %). Ya va en su día.',
    'En «Tu cartera de un vistazo», un fondo sin estimación dice de qué día es su valor en vez de «sin precio de hoy».',
  ] },
  { v: '0.9h', f: '2026-11-20', h: '00:25', t: 'La IA, más fina con Hacienda', arreglos: [
    'Si le escribes a la IA en inglés, te contesta en inglés.',
    'En el móvil, cuando una tabla de la IA no cabe en la pantalla, se difumina por el lado por el que sigue.',
    { t: 'En el Paso a paso, al vender con pérdidas ya cuenta lo que compraste antes: te dice cuánto de esa pérdida no resta este año y hasta qué día no comprar más.', solo: 'dueno' },
    { t: 'Si tienes el mismo valor en dos cuentas y las dos están en pérdidas, el Paso a paso las cuenta juntas.', solo: 'dueno' },
    { t: 'La IA calcula de una vez el impuesto de vender varias cosas, te dice cuánto cabe como mucho en tus límites y en qué orden se compensan las pérdidas.', solo: 'dueno' },
    { t: 'En «Quién contesta» viene ya elegido lo recomendado: Sonnet para vender, traspasar e impuestos y Haiku para lo demás.', solo: 'dueno' },
    { t: 'Cada dato que la IA saca de internet viene con su fuente y su enlace.', solo: 'dueno' },
    { t: 'La revisión diaria de la IA falla menos con Hacienda, las monedas y las fechas de dividendo.', solo: 'dueno' },
  ] },
  { v: '0.9g', f: '2026-11-19', h: '15:30', t: 'Varias capturas de una misma orden', arreglos: [
    'Al rellenar una compra o una venta con capturas, ahora puedes elegir hasta 10 de la misma orden: todas a la vez o de una en una, con «Añadir otra de esta orden». Si la IA ve que la orden sigue en otra captura, te lo dice.',
    'En la app de Android ya se pueden elegir varias capturas o archivos a la vez (antes solo dejaba uno). Llega con la actualización de la app.',
  ] },
  { v: '0.9f', f: '2026-11-19', h: '15:10', t: 'La IA del fundador, más fina', arreglos: [
    { t: 'Al plantearte vender con pérdidas, la IA ya no te promete un ahorro en la renta que no existe: cuenta lo que compras con la aportación automática y la regla de recompra.', solo: 'dueno' },
    { t: 'La IA te avisa cuando el precio de un fondo lleva días sin actualizarse.', solo: 'dueno' },
    { t: 'Si le preguntas en inglés, la IA contesta en inglés.', solo: 'dueno' },
    { t: 'Las preguntas a la IA cuestan menos: la foto de tu cartera ya no cambia cada minuto y se aprovecha la caché.', solo: 'dueno' },
  ] },
  { v: '0.9e', f: '2026-11-19', h: '14:30', t: 'Apunta con la captura de tu bróker', arreglos: [
    'En Compra y Venta, «Rellenar con una captura»: sube la del detalle de la orden de tu bróker y la IA te rellena qué, dónde, cuándo, cuántas, el precio y la comisión. Tú lo revisas antes de apuntar.',
    'En una venta, Toisón compara lo que gana o pierde con lo que dice tu bróker, y al efectivo va lo que te llega de verdad, ya sin la retención.',
    'Si escribes el total y cuadra con cuántas por el precio, se apunta ese total: ya no se pierden céntimos al redondear.',
  ] },
  { v: '0.9d', f: '2026-11-18', h: '07:15', t: 'La IA del fundador, sin freno', arreglos: [
    { t: 'La IA, en el modo fundador, ya no tiene freno: te dice qué comprar, vender, mantener o traspasar, cuánto, cuándo y dónde, con tus números y lo que pagas a Hacienda.', solo: 'dueno' },
    { t: 'Las preguntas que te propone la IA en el modo fundador van a lo que hay que hacer, como «¿Qué compro, vendo o mantengo este mes?».', solo: 'dueno' },
  ] },
  { v: '0.9c', f: '2026-11-16', h: '15:50', t: 'Paso a paso, más claro', arreglos: [
    { t: 'En el Paso a paso, vender con pérdidas dice cuántas acciones y cuántos euros, hasta qué día, desde cuándo puedes volver a comprar y lo que cambia en la renta.', solo: 'dueno' },
    { t: 'Cada paso dice cuánto vender o comprar (acciones o participaciones y euros), dónde, cuándo, con su día, y qué pasa después. El cómo, paso a paso, va plegado.', solo: 'dueno' },
    { t: 'Las opciones van aparte, con «¿Lo hago o no?». La confianza va en palabras («Muy fiable», «Fiable a medias», «Poco fiable») y las fechas dicen qué hacer ese día.', solo: 'dueno' },
  ] },
  { v: '0.9b', f: '2026-11-16', h: '10:00', t: 'Diseño y modo, a mano', arreglos: [
    'En Más, arriba del todo, «A tu gusto»: cambia entre Mármol y Marfil y entre Básico y Avanzado sin buscarlo. En Tú está justo debajo de tu cuenta.',
    'En Hoy, la ⓘ de la cifra del periodo ya no se queda sola en otra línea: va al lado.',
  ] },
  { v: '0.9a', f: '2026-11-16', h: '05:45', t: 'Más fluido al cambiar de pestaña', arreglos: [
    'Cambiar de pestaña en el móvil va más fluido: la barra de abajo ya no pierde el cristal, la página nueva sale antes y entra más rápido, y al volver a Hoy ya no se queda parada un momento.',
    'Las hojas y la ficha se cierran con una salida corta en vez de desaparecer de golpe, y con «reducir movimiento» la página ya no se anima al cambiar.',
  ] },
  { v: '0.9', f: '2026-11-15', h: '18:30', t: 'Toisón, rediseñado', cosas: [
    { d: 'hoy4', ir: { v: 'cartera', sel: '.hoy-pest' }, t: 'Hoy, con cuatro gráficas', x: 'Encima de la gráfica eliges qué ver: Valor, la de siempre; Rendimiento, tu porcentaje al lado del MSCI World; Caída, cuánto has estado por debajo de tu máximo; y Cobros, los dividendos de cada mes y los que vienen.', g: 'Valor, Rendimiento, Caída o Cobros: toca una.' },
    { d: 'hoydia', ir: { v: 'cartera', sel: '.hoy-dia' }, t: 'Lo de hoy, en una frase', x: 'Debajo de la gráfica: si hoy subes o bajas y qué es lo que más tira, cómo fue el último día de bolsa, lo que viene y lo que más mueve tu cartera.', g: 'Lo de hoy, resumido aquí.' },
    { d: 'estres', ir: { v: 'av-estres' }, t: 'Prueba de estrés', x: 'En Riesgo: cuánto habría caído lo que tienes hoy en la burbuja puntocom, la crisis financiera, el covid y 2022, o en una caída a tu medida. Es lo que pasó entonces, aproximado; no una previsión.' },
    { d: 'semana', ir: { v: 'av-semana' }, t: 'Tu semana y tus cobros', x: 'En Hoy: lo que pasa en siete días en lo tuyo y los dividendos previstos de los próximos 60, en bruto y en neto. Son estimaciones: cada empresa decide lo que paga.' },
    { d: 'divisa', ir: { v: 'av-divisa' }, t: 'Efecto divisa', x: 'En Rendimiento: cuánto de lo que tienes depende del dólar y de otras monedas, y lo que te han sumado o restado en un año. Aproximado.' },
    { d: 'anillo', ir: { v: 'av-reparto' }, t: 'El reparto, de un vistazo', x: 'En Reparto, arriba, un anillo con lo que tienes por clase, región, sector, tipo o bróker. Toca un trozo para verlo.' },
    { d: 'menu', t: 'En el ordenador, un menú nuevo', x: 'Una sola barra a la izquierda, con el nombre de cada sección y sus páginas debajo. Se pliega con el botón de abajo o con la tecla «[», y la IA se abre en una columna al lado.' },
    { d: 'acabados', ir: { v: 'tu', sel: '[data-acabado-b="auto"]' }, t: 'Tres acabados', x: 'En Tú eliges cómo se ve: Tarjetas (el de siempre, con las vetas), Híbrido (fondo liso y cada bloque en su tarjeta) o Liso (sin cajas). Sin elegir, tarjetas en el móvil e híbrido en el ordenador.', g: 'Tarjetas, Híbrido o Liso.' },
    { d: 'moneda', t: 'Con volumen y con movimiento', x: 'La moneda de Hoy y el anillo del reparto tienen volumen, la cifra del patrimonio rueda dígito a dígito, la gráfica se transforma al cambiar de periodo y las páginas entran con profundidad. Si en tu móvil va lento, en Tú, debajo de Acabado, elige «Plano».' },
    { d: 'pasos', solo: 'dueno', ir: { v: 'ruta' }, t: 'El Paso a paso, nuevo', x: 'Solo en modo fundador. Arriba, un botón con lo que queda este mes. En su página, el mes en un bloque y cada paso plegado, con su dibujo, lo que supone en la renta y su confianza (alta, media o baja, según de dónde salen los datos). Lo de confianza baja va aparte, en «Para decidir tú». En «Qué mira cada mes», doce opciones que se encienden y se apagan.' },
  ], arreglos: [
    'GTA VI se ha quitado: la pastilla de arriba y su hoja.',
    '«Tu plan» ya no dice que llega en la 0.9: llegará más adelante.',
    { t: 'El modo fundador ya no se enciende añadiendo ?dev a la dirección fuera de tu ordenador.', solo: 'dueno' },
  ] },
  { v: '0.8.6e', f: '2026-11-15', h: '03:15', t: 'La lista de espera, con correo', arreglos: [
    { t: 'En Ajustes, «Lista de espera»: quien ha pedido acceso en toison.es, con la fecha y si ya le diste acceso. «Dar acceso» le manda el correo «Ya tienes acceso», en su idioma, con un botón que abre Toisón en «Crear cuenta».', solo: 'dueno' },
    { t: 'Quien pide acceso en toison.es recibe ahora un correo de Toisón diciendo que está en la lista.', solo: 'dueno' },
  ] },
  { v: '0.8.6d', f: '2026-11-14', h: '19:45', t: 'La IA, también con fútbol', arreglos: [
    'Durante los partidos de LaLiga, algunos operadores bloquean parte de internet y la IA, la conexión con el banco, la búsqueda por ISIN y las gráficas de 1D a Máx se quedaban sin respuesta. Ahora, si no llegan al servidor de siempre, van por otro camino y siguen funcionando.',
    'Si aun así no llegan, Toisón te dice que puede ser ese bloqueo y qué hacer (probar al acabar el partido o con los datos de otro operador), en vez de un error sin explicar.',
  ] },
  { v: '0.8.6c', f: '2026-11-12', h: '08:30', t: 'Una sola cifra para hoy', arreglos: [
    'La cifra de hoy es la misma en todas partes: arriba en Hoy, en Buenos días, en la pastilla de 1D, en la casilla de hoy del calendario de Análisis y en el widget. Antes cada sitio la contaba a su manera y salían cifras distintas.',
    'Hoy es lo que ha cambiado desde el cierre de ayer. Antes de que abra la bolsa solo se mueve la cripto, y los fondos, que publican su valor uno o dos días después, cuentan en el día de ese valor. Buenos días enseña debajo cómo acabó el último día de bolsa, con la misma cifra que su casilla del calendario.',
    'La cripto cuenta desde el cierre de ayer, como lo demás, y no las últimas 24 horas.',
    'El widget ya no repite al día siguiente lo de la víspera ni cuenta como de hoy el último valor de un fondo (con la versión nueva de la app de Android).',
    'El aviso del móvil de que algo «sube un 8 % hoy» solo salta con lo de hoy. Antes, por la mañana, avisaba de lo que había pasado ayer en Wall Street y dentro de la app salía otra cifra (también con la versión nueva de la app de Android).',
  ] },
  { v: '0.8.6b', f: '2026-11-12', h: '00:15', t: 'Detalles que no cuadraban', arreglos: [
    'En Hoy, la subida del día que escribe la IA dice de qué hora es («hoy a las 20:05»). Antes parecía contradecir la cifra de arriba, que va al momento.',
    '«Tus límites, tu perfil y tus metas» ya no manda a «Más › Objetivos», que en el ordenador no existe: dice Objetivos, sin más.',
    'En la ficha de una posición, los botones dicen «Apuntar compra» y «Apuntar venta»: Toisón apunta lo que haces en tu bróker, no compra ni vende.',
    'La cuenta atrás de la cabecera y el Calendario cuentan los mismos días.',
    'En el menú Más del móvil, la estrella ya no pisa los nombres largos, como «Movimientos».',
    'En básico, el mapa de tu cartera explica el gris: es lo que apenas se ha movido.',
  ] },
  { v: '0.8.6a', f: '2026-11-11', h: '21:45', t: 'Hacienda, revisada', arreglos: [
    'Los ETC, como el oro cotizado, cuentan en la renta como rendimiento del capital mobiliario, junto a dividendos e intereses, y no como ganancia: así lo ve Hacienda en una consulta sobre un ETC de petróleo. Con un bróker español llevan retención del 19 % de la ganancia y la regla de recompra es de dos meses, cotice donde cotice.',
    'En la Guía de la renta, los ETF ya no van en la casilla 0328 con las acciones: van con los fondos, como «fondos cotizados». Los ETC tienen su propia fila.',
    'El 720 y el 721 se explican por bloques (cuentas, valores y fondos, inmuebles, cripto), cada uno con su límite de 50.000 € y su plazo, del 1 de enero al 31 de marzo.',
    'En Datos fiscales hay un campo para los rendimientos negativos de años anteriores, aparte de las pérdidas.',
    'Interactive Brokers, desde unos 1,25 € por operación en Europa con la tarifa escalonada, más las tasas de bolsa.',
    'El cierre del año y el aviso del Calendario cuentan lo que entra en la renta de este año, sin proponer qué vender.',
    { t: '«Para pagar menos» sin órdenes, y la IA con el 720 por bloques y el criterio del ETC.', solo: 'dueno' },
  ] },
  { v: '0.8.6', f: '2026-11-10', h: '23:40', t: 'Tres pestañas nuevas y Tu año', cosas: [
    { d: 'lista', ir: { v: 'expertos', antes: () => { S.expTab = 'siguiendo'; if (S.vista === 'expertos') pintar(); } }, t: 'Lista de seguimiento', x: 'En Ideas, lo que sigues sin tenerlo, en una tabla (en el ordenador, también en tarjetas): cómo va hoy y en el mes, lo que supondría en tu cartera meter 1.000 € y lo que ha leído la IA de cada empresa, con el tono de la noticia. Hasta 10 empresas.' },
    { d: 'frente', ir: { v: 'av-frente' }, t: 'Frente a un indexado', x: 'En Rentabilidad: lo que habría pasado si hubieras metido el mismo dinero, los mismos días, en un fondo indexado al MSCI World. La diferencia en euros, mes a mes y año a año. Es lo que habría pasado, no un indicador fiable de lo que pasará.' },
    { d: 'entiende', t: 'Entiende tu cartera', x: 'En el modo básico, junto a Posiciones: 20 lecciones cortas en cinco capítulos, con tus propios números de ejemplo, y arriba la que más te sirve ahora. Formación general, no consejos.' },
    { d: 'tuano', ir: { v: 'av-tuano' }, t: 'Tu año en Toisón', x: 'Siete tarjetas con lo que hiciste con tu plan este año: tu estilo de inversor, lo que aportaste, la edad de tu dinero, dónde está, lo que te costó, los dividendos y los meses sin sacar dinero. Se comparte como imagen, sin cantidades. En diciembre y enero sale en Hoy.' },
    { d: 'discreto', ir: { v: 'cartera', sel: '.hero-ojo' }, t: 'Modo discreto en toda la app', x: 'El ojo de Patrimonio, o Ajustes, General, Modo discreto, oculta las cantidades en toda la app y en el widget de Android, que pasa a enseñar solo porcentajes.' },
  ], arreglos: [
    'Lo que más se mueve, en Hoy, habla solo de lo tuyo y dice por qué se mueve.',
    'La pestaña elegida se ve plana, sin relieve, en Mármol y en Marfil.',
    'Los nombres de algunas empresas españolas salen bien escritos, como ACS o Corporación Acciona Energía.',
  ] },
  { v: '0.8.3d', f: '2026-11-09', h: '20:45', t: 'Noticias', cosas: [
    { d: 'mercados', ir: { v: 'noticias' }, t: 'Noticias, más completas', x: 'Una página nueva en Hoy, entre Hoy y Calendario: cómo van las bolsas, lo importante del día según la IA, los titulares por temas (España, EEUU, cripto, lo tuyo…) y por horas, con buscador, y lo que ha pasado en cada empresa con su tono. Toca un titular y la IA te lo resume dentro.' },
  ], arreglos: [
    'Buenos días dice de qué día es cada cifra: si la bolsa aún no ha abierto, lo de tu cartera es del último cierre, y lo de tus fondos, con el día de su último valor, va aparte.',
    'Fuera de los titulares las noticias viejas que Google vuelve a fechar hoy y las páginas de cotización que no son noticias.',
  ] },
  { v: '0.8.3c', f: '2026-11-08', h: '18:30', t: 'La IA, más firme', arreglos: [
    'Si se corta la conexión con la IA, lo vuelve a intentar sola, y al volver a preguntar lo intenta de verdad en vez de esperar unos minutos.',
    'En el ordenador, la barra de la izquierda se ensancha arrastrando su borde, y la IA con ella. Con doble clic en el borde vuelve a como estaba.',
    'La caja para preguntar a la IA ya no se sale por la derecha ni enseña una barra de desplazamiento, y debajo ya no va la línea de «Con Haiku».',
    'Las vetas del fondo se ven nítidas en las pantallas grandes y en el móvil.',
    { t: 'Cuando la IA no contesta, junto al mensaje sale el motivo técnico entre corchetes.', solo: 'dueno' },
  ] },
  { v: '0.8.3b', f: '2026-11-08', h: '15:50', t: 'Revisión del diseño', arreglos: [
    'La barra de abajo del móvil es más de cristal y la línea dorada ya no pasa por detrás del logo de Hoy.',
    'Nada se sale ni se corta en pantallas estrechas: Posiciones, Tú, Tu plan y las tablas anchas se ven enteras.',
    'El Calendario se lee mejor en Marfil, y los títulos de Próximos caben en dos líneas.',
    { t: 'En el ordenador, el sello de arriba va centrado en la barra de iconos y el buscador no saca un segundo recuadro al escribir.', solo: 'dueno' },
    { t: 'El Mármol dorado ya no enseña los cuadritos de la compresión junto a las tablas.', solo: 'dueno' },
  ] },
  { v: '0.8.3a', f: '2026-11-08', h: '12:51', t: 'Toisón, por dentro', cosas: [
    { d: 'movil', ir: [
      { v: 'cartera', sel: '.navbar [data-mas], .riel .k2-iconos', t: 'Más, y el menú del ordenador', x: 'En el móvil, Más está abajo a la derecha: tu cuenta, tus objetivos, tus fijados y todas las funciones, con un buscador. En el ordenador, cada sección es un icono a la izquierda y sus páginas salen al lado.' },
      { v: 'cartera', sel: '.navbar [data-ir="posiciones"], .k2-busca', t: 'Análisis y el buscador', x: 'Análisis reúne tu cartera por dentro, en pestañas. En el ordenador, cualquier página se busca arriba (Ctrl K).' },
    ], t: 'Más, y un menú nuevo en el ordenador', x: 'Abajo, Análisis, Mercados, Hoy, Ideas y Más. Más reúne tu cuenta, tus objetivos, tus fijados y todas las funciones, con un buscador. En el ordenador, un icono por sección a la izquierda, sus páginas al lado y la IA debajo; arriba, el buscador (Ctrl K).' },
    { d: 'perfil', ir: { v: 'objetivos' }, t: 'Tú, más claro', x: 'La pestaña Tú empieza por quién eres y un gráfico con tus límites: los que pasas, los que tienes cerca y los que van bien. Límites, colchón, metas, perfil y lo que sabe la IA, cada uno en su apartado.' },
    { d: 'rinde', t: 'Rentabilidad y Riesgo, en sencillo', x: 'En el modo básico, lo que has ganado y lo que se mueve tu cartera, en euros y en frases, sin siglas: lo que podrías perder en un mes malo, tu peor caída y qué pasaría si volviera una crisis. Lo que cobras y lo que te cuesta, dentro de Rentabilidad.' },
    { d: 'pulido', t: 'Un acabado de cristal', x: 'La barra de abajo y la cabecera flotan sobre la página, de cristal, y lo elegido se ilumina como una gota. En el ordenador, los menús van en cristal mate. En Marfil, el símbolo en vino y oro sobre crema.' },
    { d: 'oro', t: 'Toisón Dorado, cómo se verá', x: 'Con Toisón Dorado, el mármol con las vetas en oro, el borde de las tarjetas en oro suave y la marca entera arriba. En Marfil, la crema también lleva vetas de oro. Hasta que haya plan de pago lo ves tú: en Tú, Diseño, «Como los demás» lo quita.', solo: 'dueno' },
  ] },
  { v: '0.8.3', f: '2026-11-07', h: '20:30', t: 'Toisón, en su casa', cosas: [
    { d: 'pulido', t: 'Marfil, más cuidado', x: 'Marfil estrena crema en capas, con el menú lateral y la barra de abajo en vino, los detalles en el oro del logo y una raya de oro bajo la pestaña elegida. Borgoña se retira: quien la tenía pasa a Marfil.' },
    { d: 'app', t: 'Toisón se muda a toison.es/app', x: 'Cuando llegue el momento, la app te lo dice y te lleva tus datos a la dirección nueva con un toque. No pierdes nada.' },
    { d: 'logo', t: 'Los logos, desde Toisón', x: 'Los logos de las empresas y los fondos se guardan ahora en Toisón en vez de pedirse a Google. La mayoría ya sale así; el resto, como hasta ahora.' },
    { d: 'perfil', ir: { v: 'objetivos' }, t: 'Un aviso cuando pasas tus límites', x: 'Si tu cartera pasa uno de los límites que pusiste en Tú (acciones sueltas, cripto, oro, una sola empresa o la caída desde su máximo), te llega un aviso con el dato y nada más. La caída es un campo nuevo en Tú: vacío, sin límite. Se activa en Ajustes, Avisos; en Android también con la app cerrada, en cuanto instales la app nueva.' },
    { d: 'app', t: 'En Android, el widget y los avisos con Marfil', x: 'El widget, la etiqueta de Marfil y las barras del móvil llevan el vino y el oro nuevos, en cuanto instales la app de Android nueva.', solo: 'dueno' },
  ], arreglos: [
    'El icono de la app y la portada de la presentación estrenan el Mármol: negro con la piedra y el oro del logo. En Android, al instalar la app nueva.',
    'En el modo estándar, lo que dice cada límite de Tú se queda en cuánto te pasas, sin decirte qué hacer.',
    { t: 'Quien tenía guardado Borgoña abre en Marfil, también en la web y en Android.', solo: 'dueno' },
  ] },
  { v: '0.8.2e', f: '2026-11-06', h: '23:50', t: 'Las bajadas, en rojo', arreglos: [
    'Lo que baja sale en rojo de verdad y no en coral: la cifra de hoy, las losetas de «Lo que más ha movido hoy», el mapa de la cartera y los botones de vender. En Android, también en el widget y en los avisos.',
  ] },
  { v: '0.8.2d', f: '2026-11-06', h: '21:30', t: 'Todo con Claude', arreglos: [
    'La IA va entera con Claude y ya no hace falta poner ninguna clave de Google: basta con tu cuenta y el correo confirmado.',
    'Tus preguntas del día son para el chat: la revisión de tu cartera, el resumen de una noticia y leer capturas o PDF al importar van aparte y no las gastan.',
    'En la cartera de prueba la IA también contesta, con tus preguntas del día.',
    'Si la IA no puede contestar, te dice por qué y puedes volver a preguntar con un toque. Debajo de su nombre ves cuántas preguntas te quedan hoy.',
    { t: 'Dos niveles en el servidor: 20 preguntas al día para la lista de CLAUDE_EMAILS; el resto, 5 preguntas y 3 «A fondo», con 0,5 US$ por correo y un techo de 4 US$ al día entre todos. Si falla Sonnet, contesta Haiku.', solo: 'dueno' },
    { t: 'Las tareas (revisiones, noticias e importar) llevan su propio tope: 40 al día para la lista y 10 para el resto.', solo: 'dueno' },
    { t: 'La IA del servidor (prensa, informe, ideas y traducción) va solo con Claude, por lotes. La revisión de la cartera, 2 al día para todos: la automática, desde las 5:00 y desde las 16:30 (el fin de semana, solo la primera), y la que pides gasta una de las dos.', solo: 'dueno' },
    { t: 'Fuera lo que quedaba de Gemini: sus modelos, los cupos de Google y la clave que guardaba cada uno, que se borra del dispositivo al abrir la IA. «Cómo va la IA» cuenta lo que gasta la Action con Claude.', solo: 'dueno' },
  ] },
  { v: '0.8.2c', f: '2026-11-06', h: '19:30', t: 'El Mármol nuevo y el radar con filtros', arreglos: [
    'Mármol estrena negro puro, el oro del logo de Toisón y unas vetas grises muy suaves de fondo; las tablas van sobre fondo liso para que se lean igual.',
    'En Ideas, «Del radar» tiene filtros de país, sector y tamaño, y en el móvil cada empresa ocupa menos alto.',
    'Las fichas del radar se bajan en dos partes: abrir Ideas pesa la mitad que antes.',
    'La cifra de tu patrimonio va con la letra de cada estilo, y la línea de la gráfica, de un solo color.',
    'En el móvil ya no se sale nada por la derecha ni se cortan cifras en las tablas, en Mercados ni en las aportaciones; y «S&P 500» se ve entero en Hoy.',
    'En el móvil, las etiquetas de las empresas del radar ya no se pierden al filtrar ni al pulsar «Ver 50 más».',
    { t: 'Las filas de pestañas que se deslizan se difuminan por el lado que sigue, y Primeros pasos ya no se toca con el saludo.', solo: 'dueno' },
  ] },
  { v: '0.8.2a', f: '2026-11-06', h: '11:00', t: 'Menos avisos en la IA', arreglos: [
    'El panel de la IA ya no dice qué IA contesta, ni arriba ni debajo de cada respuesta.',
    'En «Del radar», los logos de las empresas se ven más grandes.',
  ] },
  { v: '0.8.2', f: '2026-11-06', h: '10:30', t: 'La IA explica', cosas: [
    { d: 'pregunta', ir: { v: 'cartera', sel: '#bAsesor, .riel-ia', dib: null }, t: 'La IA explica', x: 'La IA te explica tu cartera y hace las cuentas con tus cifras, pero no te dice qué comprar ni qué vender: la decisión es tuya.' },
    { d: 'pregunta', t: 'Normal o «A fondo»', x: 'Con Claude, la respuesta normal es la rápida. Si quieres que piense más, pulsa «A fondo» antes de preguntar. Arriba ves cuántas preguntas te quedan hoy.' },
    { d: 'calendario', t: 'Tus conversaciones, guardadas', x: 'Las 20 últimas conversaciones con la IA se guardan cifradas en tu móvil. Al empezar una nueva, las tienes arriba para volver a abrirlas o borrarlas.' },
    { d: 'pulido', ir: { v: 'posiciones', sel: '[data-accion="copiar-ia"]', dib: null }, t: 'Copiar para tu IA', x: 'En Posiciones y en Análisis puedes copiar tu cartera en texto para pegarla en ChatGPT, Gemini o Claude. Lo que te conteste es cosa de ese asistente.' },
    { d: 'pulido', t: 'Borrar tu cuenta', x: 'En Ajustes, Tu cuenta, puedes borrar la cuenta con todo lo que guarda. Te pide otra vez la contraseña o Google, para comprobar que eres tú.' },
    { d: 'cifras', t: 'Las fichas del radar dicen de dónde salen', x: 'Cada ficha de Expertos dice cuándo se hizo, que la hizo Toisón con IA y que es igual para todos, y qué es dato y qué es opinión.' },
    { d: 'cifras', t: 'El radar, entero y por tamaño', x: 'Expertos enseña ahora el radar entero, unas 2.800 empresas, ordenadas por tamaño y de 50 en 50, sin que la pantalla se quede pensando. Puedes ordenar por nombre, dividendo, PER futuro o rentabilidad a un año, y cambiar de zona al momento.' },
    { d: 'pregunta', t: 'El fundador, con Claude', x: 'Con Claude, el acceso de fundador va con las reglas del estándar: te explica tu Paso a paso y lo que calcula la app, sin recomendar. Con Gemini, la IA de siempre.', solo: 'dueno' },
  ], arreglos: [
    'Si Claude no puede resumir una noticia o leer una captura durante un rato, ahora lo dice, en vez de pedirte la clave de Google.',
    'Ordenar las posiciones por la opinión de los analistas dice ahora «más a favor» o «más en contra» primero.',
    { t: 'Las versiones intermedias (como esta) salen con una hoja corta y sin guía; las gordas, como siempre.', solo: 'dueno' },
    { t: 'El registro de la IA («Detalles técnicos», en sus ajustes) también sale si solo usas Claude.', solo: 'dueno' },
  ] },
  { v: '0.8.1d', f: '2026-11-05', h: '18:30', t: 'Unos 6.000 fondos y ETF', arreglos: [
    'Al buscar un fondo o un ETF salen unos 6.000 en vez de 360: todos los ETF y ETC que cotizan en la bolsa alemana (Xetra), que son casi todos los que venden los brókers en España, y los fondos españoles registrados en la CNMV, cada clase con su ISIN y su precio de cada día.',
    { t: 'Los nuevos van en un archivo aparte que se baja al buscar, no al abrir. Lo que añades de ahí pasa al día siguiente al catálogo de todos, con sus 10 años de histórico.', solo: 'dueno' },
  ] },
  { v: '0.8.1c', f: '2026-11-05', h: '15:30', t: 'El radar, con casi 3.000 empresas', arreglos: [
    'El radar pasa de unas 950 a unas 2.800 empresas de España, Europa y EE. UU. Ahora entran todas las medianas y grandes por su tamaño, digan lo que digan los analistas. Las nuevas van apareciendo a lo largo de la tarde.',
    { t: 'Al abrir se baja lo mismo que antes; el resto del radar llega unos segundos después y se renueva cada hora.', solo: 'dueno' },
  ] },
  { v: '0.8.1b', f: '2026-11-05', h: '07:30', t: 'Los colores y las pestañas, en su sitio', arreglos: [
    'Con el móvil en modo oscuro, algunos navegadores (el de WhatsApp, el de X y Samsung Internet) cambiaban los colores de Toisón. Ya no.',
    'En Ideas y en los plazos del Paso a paso, las pestañas de arriba ya no dejan ver el texto que pasa por debajo al bajar.',
  ] },
  { v: '0.8.1a', f: '2026-11-04', h: '09:45', t: 'La IA ya ve la cifra que le preguntas', arreglos: [
    'Al tocar una cifra y pedir «Explícamela» (o «Pregúntale» en una tarjeta), la IA decía a veces que no tenía el dato. Ahora le llega la tarjeta entera y cómo se calcula cada cifra con tus números; en Riesgo, también la misma medida del MSCI World en esas fechas, para comparar.',
    'Tu reparto objetivo, rehecho: cada tipo con − y +, una barra con lo que tienes y lo que quieres, cuánto te falta o te sobra en euros y cuánto habría que aportar para llegar sin vender. Entre todos ya no pueden pasar de 100 %.',
    'En Tus operaciones, al tocar «Resultado de lo vendido» sale lo que suma y lo que resta: cada venta con lo que te dieron y lo que te costó.',
    'El resumen de una noticia se ve según se escribe y tarda menos. Si la IA no puede abrir el artículo pero encuentra el mismo hecho en otros medios, lo resume con ellos y lo dice abajo.',
    'Los dividendos mes a mes, en una tabla de verdad también en el móvil, con el total de los 12 meses.',
    { t: 'Fuera las menciones a los proveedores de datos en los textos de la app (pie de Hoy, fichas, calendario).', solo: 'dueno' },
  ] },
  { v: '0.8.1', f: '2026-11-04', h: '07:00', t: 'Tu cartera por dentro, y la IA en toda la app', cosas: [
    { d: 'pestanas', ir: [{ v: 'cartera', sel: '.navbar [data-ir="posiciones"], .nav [data-ir="posiciones"], .riel [data-ir="posiciones"]', toca: 'posiciones', prueba: 'Toca Análisis', dib: null }, { v: 'posiciones', sel: '.pest-av', nav: true, dib: null, t: 'Todo, en pestañas', x: 'Desliza para verlas todas. En básico, solo las de siempre.' }], t: 'Análisis: tu cartera por dentro', x: 'Lo que antes era Cartera se llama Análisis y va por pestañas: tus posiciones, la rentabilidad contra el MSCI World, el riesgo, el reparto y lo que hay dentro de tus fondos, los dividendos, lo que pagas en comisiones, Hacienda, lo que opina la IA, tus movimientos, tu cartera día a día, el gráfico de cada posición, tu reparto objetivo y un laboratorio para el «¿y si…?».', g: 'Todo el detalle de tu cartera, en pestañas.' },
    { d: 'ajustes', ir: [{ v: 'cartera', sel: '.navbar [data-ir="tu"], .nav [data-ir="tu"], .riel [data-ir="tu"]', toca: 'tu', prueba: 'Toca Tú', dib: null, t: 'Cómo la ves, en Tú', x: 'Básico o avanzado.' }], t: 'Modo básico y modo avanzado', x: 'En básico, lo justo y con un «¿Qué es?» en cada bloque. En avanzado, todas las pestañas. Se cambia en Tú, en «Cómo la ves».', g: 'Básico o avanzado, como prefieras.' },
    { d: 'cifras', ir: { v: 'cartera', sel: '#heroNum', dib: null }, t: 'Toca una cifra y te la explica', x: 'Toca tu patrimonio o cualquier número de Hoy o de Análisis: sale qué es y un botón para que la IA te lo explique con tu cartera, sin decirte qué hacer.', g: 'Tócala y pulsa «Explícamela».' },
    { d: 'pregunta', ir: { v: 'cartera', sel: '#bAsesor, .riel-ia', dib: null }, t: 'La IA, en cada tarjeta', x: 'Cada tarjeta lleva su «Pregúntale», y la IA tiene seis funciones de un toque: revisar tu cartera, explicarte una cifra, el «¿y si…?», tu semana, las noticias de lo tuyo y tus números para la renta. Te pregunta más para afinar.', g: 'Pregúntale desde cualquier tarjeta.' },
    { d: 'calendario', ir: { v: 'cartera', sel: '.car-plan', dib: null }, t: 'Hoy, más limpio', x: 'Hoy es lo de cada día, sin pestañas, con un bloque nuevo: tu plan y tus movimientos (lo que aportas, lo que has comprado y vendido y lo que viene).' },
    { d: 'pulido', t: 'Más acabado', x: 'La línea de los últimos 30 días en cada posición, la cifra de tu patrimonio que cuenta al abrir, un aviso cuando está en máximos, un destello al llegar a una meta, las pantallas que entran desde el lado del botón y un espacio más fino delante del € y el %.' },
    { d: 'ajustes', ir: { v: 'cartera', sel: '#bAjustes, .riel-aj', dib: null }, t: 'Ajustes, a la vista', x: 'El botón de Ajustes vuelve arriba, al lado de la IA (en el ordenador, abajo en el menú de la izquierda).' },
    { d: 'app', t: 'En el ordenador, a lo ancho', x: 'En pantallas grandes, el menú va a la izquierda y la IA se abre al lado sin tapar lo que estás viendo.' },
  ], arreglos: [
    'El sí para usar Claude es ahora de cada cuenta y se borra al cerrar la sesión; el de leer archivos al importar es aparte y ya no vale para mandar tu cartera. Si abres una noticia y aún no has dicho que sí, te lo pregunta antes.',
    'Los botones pequeños son más fáciles de tocar, el texto sobre colores se lee mejor y con el teclado ya no se pierde el foco al cambiar de pestaña.',
    'Si no tienes efectivo, ya puedes añadirlo desde Posiciones.',
    { t: 'Auditoría con tres agentes (seguridad y privacidad, textos legales y accesibilidad, errores) y casi todo arreglado: el VaR y la peor caída ya no cuentan el efectivo, la rentabilidad de menos de un año se pasa a anual para Sharpe y Sortino, medias móviles ponderadas por días, RSI plano a 50, las pestañas ya no suben la página al repintar, fechas con año en Movimientos y más.', solo: 'dueno' },
    { t: 'Topes de gasto de Claude en el servidor: una pregunta por id (los reintentos ya no cuentan dos veces y no se puede preguntar gratis diciendo «ronda 2»), tope de adjuntos y de tokens de entrada contados antes de gastar, y las claves de Google se vuelven a bajar como mucho cada 30 s.', solo: 'dueno' },
    { t: 'El radar puede ir con Claude (Haiku) en cuanto pongas el secreto ANTHROPIC_RADAR_KEY; sin él sigue con Gemini.', solo: 'dueno' },
  ] },
  { v: '0.8a', f: '2026-11-03', h: '23:30', t: 'La IA, sin clave de Google', arreglos: [
    'Si tu cuenta tiene la IA con Claude, ya puedes preguntarle sin poner la clave de Google. La clave solo hace falta para el resumen de las noticias y para leer capturas al importar; si la pones, queda de reserva por si Claude no puede.',
    'Sin la clave de Google, si Claude no puede contestar la IA te dice por qué (el tope de preguntas de hoy, que tu cuenta todavía no lo tiene o que no está disponible) y, si se corta a mitad, lo deja marcado como incompleto.',
    { t: 'En los móviles estrechos, tu correo en Tú se partía en dos líneas («lucia@prueba» y «.com»). Ahora va en una sola y, si no cabe, termina en puntos suspensivos.', solo: 'dueno' },
  ] },
  { v: '0.8', f: '2026-11-03', h: '16:00', t: 'GrowFolio ahora es Toisón', cosas: [
    { d: 'toison', ir: { v: 'cartera', logo: true, dib: null }, t: 'GrowFolio ahora es Toisón', x: 'Nombre nuevo y cara nueva: el símbolo de la O áurea y la T, en la cabecera, el icono y la app de Android. Tu cartera, tu cuenta y todo lo que tenías siguen igual.', g: 'Tu cartera y tus datos siguen donde estaban. Cambian el nombre, el aspecto y dónde está cada cosa. Son seis pasos.' },
    { d: 'pestanas', ir: { v: 'cartera', sel: '.navbar, .nav, .riel-nav', dib: null }, t: 'Cinco botones, Hoy en el centro', x: 'Cartera, Mercados, Hoy en el centro, Ideas y Tú. Hoy es lo de cada día: tu patrimonio con la gráfica, lo que más se ha movido, tu mes y lo que viene. Cartera tiene tus posiciones, el análisis y Hacienda; Ideas es lo que antes era Expertos; y Tú, tus metas, tu perfil, el calendario y los ajustes.', g: 'Inicio ahora es Hoy. Análisis y Hacienda están dentro de Cartera; Expertos ahora es Ideas; Objetivos, el Paso a paso y los ajustes, en Tú.' },
    { d: 'pregunta', ir: { v: 'cartera', sel: '#bAsesor, .riel-ia', dib: null }, t: 'GrowIA ahora es «la IA»', x: 'Es la misma, con otro nombre: la IA de Toisón. Está en el botón redondo de arriba, desde cualquier pantalla.', g: 'La misma, arriba en todas las pantallas.' },
    { d: 'pulido', ir: [{ v: 'cartera', sel: '.navbar [data-ir="tu"], .nav [data-ir="tu"], .riel [data-ir="tu"]', toca: 'tu', prueba: 'Toca Tú', dib: null, t: 'Tu diseño, en Tú', x: 'Mármol, Marfil o Borgoña.' }, { v: 'tu', sel: '.temas', prueba: 'Toca un diseño', hecho: '[data-elige-tema]', nav: true, dib: null, t: 'Elige uno', x: 'Se cambia al momento y se recuerda. Pruébalos.' }], t: 'Tres diseños para elegir', x: 'Mármol, oscuro y con vetas; Marfil, claro, en crema; y Borgoña, rojo oscuro. Se abre en Mármol y lo cambias cuando quieras en Tú, en Diseño. Mismas letras y mismos acabados en los tres.' },
    { d: 'intro', ir: { v: 'cartera', dib: null, t: 'Listo', x: 'Lo demás está donde lo dejaste. Si algo se ve raro, avísame desde Tú, en «Avisar de un fallo».' }, t: 'Una presentación y un tutorial nuevos', x: 'La presentación se cuenta bajando, en ocho capítulos, y te lo explica a tu medida: para quien empieza o para quien lleva años invirtiendo. El tutorial va por capítulos y casi todo se toca. Los dos se repiten desde Ajustes.' },
    { d: 'app', t: 'El widget y los avisos, a juego', x: 'En la app de Android, el widget, los avisos y las barras del móvil llevan los colores del diseño que elijas, y el icono es el símbolo de Toisón.' },
  ] },
  { v: '0.7u', f: '2026-11-02', h: '16:30', t: 'La revisión de la cartera con Claude ya llega entera', arreglos: [
    'Cuando GrowIA revisaba tu cartera con Claude (Haiku) y buscaba en internet, se quedaba sin espacio para escribir y la revisión salía cortada («La respuesta no ha llegado completa»). Ahora piensa con menos esfuerzo, tiene más espacio y, si aun así se queda corto, lo repite una vez sin buscar en internet.',
  ] },
  { v: '0.7t', f: '2026-11-02', h: '16:00', t: 'GrowIA puede contestar con Claude', arreglos: [
    'En el modo estándar, GrowIA puede contestar con Claude, de Anthropic, además de con Gemini. De momento solo para quien Carlos ha dado acceso; el modo fundador sigue con Gemini. La primera vez te pregunta si estás de acuerdo, porque tus preguntas y lo que necesita de tu cartera pasarían por el servidor de GrowFolio (que no guarda nada) hasta Anthropic, que lo procesa fuera de la Unión Europea. Si no quieres, di que no y todo sigue yendo directo a Google, con tu clave.',
    'Si Claude no puede contestar (sin conexión con el servidor, sin saldo, saturado), contesta Gemini sin que tengas que hacer nada. En Ajustes de GrowIA, una vez que has aceptado, eliges quién contesta.',
    'El texto que escribe GrowIA con la búsqueda en internet ya no sale partido en trozos cuando Claude cita sus fuentes.',
  ] },
  { v: '0.7s', f: '2026-11-02', h: '14:15', t: 'El punto de «en directo», más ligero', arreglos: [
    'El puntito verde de la cabecera que avisa de que la bolsa está abierta latía moviendo una sombra, y eso obligaba al móvil a repintarlo sin parar mientras la bolsa estaba abierta. Ahora late creciendo y atenuándose, que el móvil mueve sin esfuerzo: se ve casi igual y gasta menos.',
  ] },
  { v: '0.7r', f: '2026-11-01', h: '15:40', t: 'GrowIA apunta lo que gasta', arreglos: [
    'El registro de GrowIA (Ajustes de GrowIA → Detalles técnicos) apunta ahora, en cada pregunta y en cada análisis, los tokens que ha gastado cada modelo (entrada, salida y razonamiento) y dice arriba la mediana por modelo. Sirve para calcular cuánto costaría con la API de Claude. Lo pidió Carlos.',
  ] },
  { v: '0.7q', f: '2026-11-01', h: '14:15', t: 'Un botón a la web de Toisón', arreglos: [
    'En la pantalla de Toisón (la de «GrowFolio tiene los días contados») hay un botón nuevo, «Ver la web de Toisón», que abre toison.es en el navegador. Lo pidió Carlos.',
  ] },
  { v: '0.7p', f: '2026-11-01', h: '14:00', t: 'GrowIA, más rápida', arreglos: [
    'GrowIA ya no se queda esperando minutos a Google. El 3.8 Flash gratis iba en cola y tardaba hasta minuto y medio en empezar cada paso, así que una pregunta llegó a tardar 7 minutos. Ahora, si no empieza en 40 segundos, contesta el 3.6 Flash, que sigue siendo la respuesta normal, y las preguntas de la media hora siguiente empiezan directamente con él. Lo vio Carlos.',
    'GrowIA pide de una vez todos los datos que necesita de tu cartera, en vez de uno detrás de otro: menos vueltas a Google y menos espera.',
    'La revisión automática de tu cartera que se corta porque sales de la app ya no cuenta como hecha: se vuelve a hacer cuando vuelves.',
    'El registro de GrowIA (Ajustes de GrowIA → Detalles técnicos) dice arriba cuánto tarda cada modelo en empezar a contestar, para ver cuál va mejor.',
  ] },
  { v: '0.7o', f: '2026-11-01', h: '02:00', t: 'Toisón, con su historia', arreglos: [
    'El estreno de Toisón cuenta de dónde viene el nombre, del mito del vellocino de oro a la orden de 1430, y qué tiene que ver con la O áurea. Ya no salen las medidas del logo. Lo pidió Carlos.',
    'En la app de Android, GrowIA sigue contestando aunque salgas. Hasta ahora Android congelaba la página de GrowFolio al minuto de irte, aunque la app siguiera en marcha, y la respuesta no avanzaba hasta que volvías (o se perdía si cambiabas de wifi a datos). Ahora la página sigue despierta mientras GrowIA contesta y, al acabar, se duerme como siempre para no gastar batería. Hace falta la app nueva.',
    'El registro de GrowIA (Ajustes de GrowIA → Detalles técnicos) apunta cuándo sales con la página despierta y cuándo se duerme al acabar.',
  ] },
  { v: '0.7n', f: '2026-11-01', h: '00:58', t: 'Toisón y GTA VI, para compartir', arreglos: [
    'El estreno de Toisón empieza dibujando la marca: la O y la T que baja hasta atravesarla. Luego sale en relieve, ya sin el recuadro de alrededor. Lo pidió Carlos.',
    'Al bajar, las partes del estreno van más seguidas y cada dibujo se acaba cuando lo tienes entero delante. Hay una parte nueva: el icono de Toisón en la pantalla de inicio de un móvil y lo que falta para el cambio, que será en noviembre.',
    'Al final del estreno, «Mandarlo por WhatsApp». El enlace abre el estreno a quien lo reciba, aunque no use GrowFolio.',
    'En GTA VI, «Mi cartera en GTA VI» como imagen para compartir. Las copias del juego solo salen si lo eliges, porque con ellas se adivina cuánto tienes; con los importes ocultos, nunca. Con la app de Android nueva, se comparte desde el menú de compartir del móvil.',
    'Arriba de GTA VI, palmeras y una ciudad al atardecer. Y en «mientras esperabas», lo que habrían sido los 79,99 € del juego si el día del primer tráiler hubieran ido a lo que tienes hoy.',
  ] },
  { v: '0.7m', f: '2026-10-31', h: '23:50', t: 'GrowFolio, más ligero', arreglos: [
    'La app gasta mucha menos batería estando quieta. La pastilla de GTA VI de arriba se repintaba entera en cada fotograma, en todas las pantallas; ahora brilla igual sin trabajo de más para el móvil y se para cuando tienes algo encima.',
    'La hoja de GTA VI va más suelta al bajar: el suelo, el título y las barras se mueven sin volver a pintarse, y el reloj solo cambia las cifras. En el camino hasta GTA VI está también el día en que abrieron las reservas.',
    'Si quitas de Inicio la tarjeta de Toisón, la tienes en Ajustes, arriba, para volver a ver el estreno o devolverla a Inicio. Lo pidió Carlos.',
    'El estreno de Toisón se maneja también con el teclado, y «Desliza hacia abajo» te lleva a lo siguiente. Al final pone «Lo que ya está hecho»: la marca está solicitada, aún no concedida.',
  ] },
  { v: '0.7l', f: '2026-10-31', h: '21:30', t: 'GrowIA, más firme en el móvil', arreglos: [
    'GrowIA ya no se queda pensando para siempre: si la respuesta se para a mitad (pasa con mala cobertura), la corta y la repite sola. Mientras piensa, ves los segundos que lleva. Lo vio Carlos.',
    'Si se corta la conexión, lo sigue intentando más rato y con el mismo modelo, y te dice si es que no tienes red, que Google tarda o que has pasado de wifi a datos. Solo cambia de modelo cuando Google no contesta.',
    'Con la app de Android nueva, GrowIA sigue contestando con la app fuera aunque tarde más de 3 minutos (Android la paraba a los 3) y se entera al momento de que cambias de wifi a datos.',
    '«Parar» corta la respuesta al instante, también cuando ya está escribiendo. Y la revisión de tu cartera espera a que GrowIA acabe de contestarte.',
    'En Ajustes de GrowIA, Detalles técnicos: lo último que ha hecho, sin tus preguntas ni tus cifras, para copiarlo si algo falla.',
  ] },
  { v: '0.7k', f: '2026-10-30', h: '16:40', t: 'Los avisos de fallos caducan', arreglos: [
    'Los avisos de fallos de GrowIA se borran a los 30 días, como decía la 0.7. Ahora lo hace la propia app, sin depender de un ajuste de Google.',
  ] },
  { v: '0.7j', f: '2026-10-30', h: '15:53', t: 'La prensa, sin consejos', arreglos: [
    'Lo que lee GrowIA en la prensa ya no dice «bueno para la acción» ni «malo para la acción», que sonaba a consejo: dice si es positivo o negativo para la empresa, como el resto de la app.',
  ] },
  { v: '0.7i', f: '2026-10-30', h: '14:35', t: 'Expertos, a la medida del ordenador', arreglos: [
    'Expertos, mejor en el ordenador: las ideas van de tres en tres y la que abres se lee en dos columnas (las cifras y la tesis a un lado; qué la mueve, las pegas y las señales al otro). En Tus posiciones, lo último de GrowIA y los analistas en prensa van al lado. Lo pidió Carlos.',
    'Las que GrowIA evitaría y las empresas del radar se abren al tocarlas: su precio, su gráfica y, si es una de las que evitaría, por qué. Lo pidió Carlos.',
    'En el ordenador, cada título de las tablas (el radar, Hacienda, el Paso a paso) va encima de su columna: estaban descuadrados.',
  ] },
  { v: '0.7h', f: '2026-10-30', h: '13:35', t: 'Tu patrimonio, el mismo en todas partes', arreglos: [
    'El patrimonio que nombra GrowIA es siempre el de ahora, el mismo que sale al lado, y no el que tenías cuando revisó tu cartera. Lo vio Carlos en el resumen del día: arriba 81.215 € y, en lo que dice GrowIA, 80.853,80 €.',
  ] },
  { v: '0.7g', f: '2026-10-30', h: '04:40', t: 'Hacienda y GrowIA, más claras', arreglos: [
    'En el modo estándar, Hacienda ya no enseña «Lo que cuesta lo que te recomienda GrowFolio» ni propone qué vender: en ese modo GrowFolio no recomienda nada. Y los nombres con «&» ya salen bien en «Para pagar menos».',
    'GrowIA, sin la letra pequeña de Google debajo de la caja de escribir. Adónde van tus datos está en la pantalla de poner la clave y en Ajustes de GrowIA. Lo pidió Carlos.',
  ] },
  { v: '0.7f', f: '2026-10-30', h: '02:30', t: 'GrowIA sigue aunque salgas', arreglos: [
    'Si sales de GrowFolio mientras GrowIA contesta, ya no acaba en «Se ha cortado la conexión con Google tres veces seguidas»: espera a que vuelvas y sigue sola, con el mismo modelo. Lo vio Carlos.',
    'Con la app de Android nueva, GrowIA sigue contestando aunque cambies de app o apagues la pantalla (mientras tanto sale una notificación) y, si no la estás mirando, te avisa cuando acaba.',
  ] },
  { v: '0.7e', f: '2026-10-30', h: '02:05', t: 'Tu aportación no es una subida', arreglos: [
    'Tu aportación automática del día ya no sale en la gráfica como una subida de la semana (ni de hoy ni del mes): mientras su fondo no publica el valor de ese día, cuenta igual al principio que al final. Lo vio Carlos: en «1S» salían +1.926 € con los 1.250 € de su aportación dentro.',
  ] },
  { v: '0.7d', f: '2026-10-30', h: '00:05', t: 'Tu contraseña, más segura; GrowIA, más rápida', arreglos: [
    'Para cambiar la contraseña de tu cartera hay que escribir la de ahora (o tu código de recuperación), y para ver el código o generar otro, la contraseña: con la app abierta ya no basta. Y cada «He olvidado la contraseña» dice de cuál es, la de la cuenta o la de tu cartera. Lo vio Carlos.',
    'GrowIA contesta antes: en las preguntas razona algo menos a fondo y, si Google está saturado, pasa al otro modelo de la respuesta normal sin esperar.',
    'Si tienes el banco conectado, el efectivo se mira al abrir GrowFolio o al volver a ella (si hace más de 10 minutos), no cada 4 horas, y ya no sale «Guardado en tu cuenta» cada vez que lo mira. Lo vio Carlos.',
    'Las ideas del día ya no salen con el modelo rápido cuando Google se satura: se quedan las de antes hasta que contesta el bueno.',
  ] },
  { v: '0.7c', f: '2026-10-25', h: '12:10', t: 'Las noticias, con el logo de su medio', arreglos: [
    'Cada noticia lleva el logo de su medio (Expansión, Cinco Días…) y, en las de tu cartera, el de la empresa; también arriba en la hoja de la noticia. Fotos de la prensa, no: no son nuestras (más adelante, con permiso). Lo pidió Carlos.',
  ] },
  { v: '0.7b', f: '2026-10-25', h: '11:50', t: 'Resúmenes sin «Según el titular»', arreglos: [
    'El resumen de una noticia ya no empieza por «Según el titular»: abajo ya pone que sale del titular. Lo pidió Carlos.',
  ] },
  { v: '0.7a', f: '2026-10-25', h: '11:00', t: 'El resumen de las noticias, otra vez', arreglos: [
    'Al tocar una noticia, GrowIA ya no dice «has llegado al límite»: el plan gratis de Google no deja buscar en internet y el resumen la buscaba. Ahora lee la noticia si su web lo deja y, si no, te la explica con el titular y la entradilla (y lo pone abajo). En las preguntas, GrowIA deja de intentar buscar en internet al primer fallo y tira de las fichas y los titulares, sin gastar peticiones. Lo vio Carlos.',
  ] },
  { v: '0.7', f: '2026-10-24', h: '16:35', t: 'GrowIA lee todo lo que pesa en cada empresa', cosas: [
    { d: 'fichas', ir: { v: 'mercados', sel: '#hNotM' }, t: 'Lo que pesa en cada acción', x: 'GrowIA lee la prensa de cada empresa y la ordena en seis factores: su negocio, su sector, la economía, la política y las leyes, la sociedad y el mercado. De cada uno, si la prensa lo lee como bueno o malo para la empresa, cuánto importa y a qué plazo, y además los temas de la semana que le tocan (aranceles, impuestos, huelgas…). Lo tienes en la ficha de cada acción, en Noticias.', g: 'Cada titular lleva su marca: de qué va, si la prensa lo lee como bueno o malo para la empresa y cuánto importa. Y en la ficha de cada acción, en Noticias, «Lo que pesa ahora», factor por factor.' },
    { d: 'marcas', t: 'Las noticias, con lo importante arriba', x: 'Cada titular dice de qué va y si la noticia es buena o mala para la empresa. Lo importante sale arriba, el relleno abajo y apagado, y la misma noticia contada por cinco periódicos sale una vez, con cuántos más la cuentan. Sin fotos: no dicen nada para invertir, pesan y le dirían a cada periódico que entras.' },
    { d: 'growiafiable', ir: { v: 'cartera', sel: '#bAsesor' }, t: 'GrowIA, más fiable y con más cupo', x: 'GrowIA lee esas fichas antes de buscar en internet: contesta con más contexto, busca como mucho una vez por pregunta y la revisión de cada día gasta una petición en vez de hasta tres. Si te quedan pocas respuestas normales hoy, o si contesta la rápida porque la normal ha gastado su cupo gratis, te lo dice arriba.', g: 'Pregúntale lo que quieras: si te quedan pocas respuestas hoy, te lo dice arriba.' },
    { d: 'inicio07', ir: { v: 'cartera', sel: '.hoy-dia' }, t: 'Inicio, más claro en el ordenador', x: 'Lo que más ha movido hoy tu cartera lleva el logo de cada cosa. En el ordenador, el mapa de tu cartera es más bajo y a su lado tienes «Lo último, según GrowIA», con lo que más se ha movido hoy de lo tuyo y por qué. Y debajo de GrowIA ya no queda un hueco negro.', g: 'Cada una, con su logo: tócala para ver su ficha.' },
    { d: 'banco', t: 'Probada cada noche', x: 'Cada noche, 42 preguntas como las vuestras («¿Compro NatWest?», «¿Qué pasa si vendo la mitad de Repsol?», «¿Me paso del 5 % en cripto?») pasan por GrowIA con Gemini de verdad y se comprueba lo que contesta. Y si a alguien le falla, el aviso llega solo, sin su pregunta ni su cartera, para arreglarlo.' },
  ], arreglos: [
    'El informe del día y las ideas del radar se hacen con el mejor modelo todo el día: antes, a media mañana pasaban a uno más flojo porque la lectura de la prensa se gastaba su cupo.',
  ] },
  { v: '0.6d', f: '2026-10-24', h: '15:00', t: 'Una cartera de prueba para enseñar la app', arreglos: [
    'En Ajustes, «Enseñar la app con una cartera de prueba»: GrowFolio se vuelve a abrir con una cartera inventada (fondos, acciones y cripto a precios de hoy) para enseñársela a alguien sin que vea lo tuyo. Tu cartera ni se abre, nada de lo que se haga se guarda y GrowIA contesta con tu clave. Al salir te pide tu PIN o tu contraseña (sin PIN, antes de entrar se comprueba que la sabes), y las demás pestañas con tu cartera abierta se cierran. Lo pidió Carlos.',
  ] },
  { v: '0.6c', f: '2026-10-23', h: '16:30', t: 'GrowIA aguanta los cortes de conexión', arreglos: [
    'Si la conexión con Google se corta a mitad de una pregunta, o Google tarda más de 90 segundos en empezar a contestar, GrowIA lo intenta otra vez (hasta dos veces) y después con otro modelo, en vez de quedarse en «No hay conexión con Google».',
  ] },
  { v: '0.6b', f: '2026-10-23', h: '16:00', t: 'El modo de cada cuenta, a la vista', arreglos: [
    'En Ajustes, «Modo de cada cuenta», el modo que tiene cada una sale en dorado: antes los dos botones se veían iguales.',
    'En el ordenador, el índice de «Comparado con» ya no sale más arriba que su recuadro.',
  ] },
  { v: '0.6a', f: '2026-10-23', h: '15:45', t: 'Oriente Medio, de vuelta en el mapa', arreglos: [
    'En el mapa vuelven Arabia Saudí y Egipto, y llegan Emiratos, Catar y Kuwait. Yahoo ha dejado de dar el histórico de sus bolsas: «hoy» sale de su último cierre, y el mes y el año, del ETF de cada país (en dólares). Egipto, de momento, solo con «hoy».',
  ] },
  { v: '0.6', f: '2026-10-23', h: '15:00', t: 'Abre antes', cosas: [
    { d: 'partes', t: 'Rehecha por dentro', x: 'Toda la app se ha reorganizado por dentro: lo que era un único archivo enorme son ahora casi 90 partes, una por sección, que se juntan solas al publicar. Por fuera no cambia nada, pero cada arreglo y cada novedad llegan antes y con menos riesgo de romper otra cosa.' },
    { d: 'trozos', t: 'Abre antes', x: 'GrowFolio baja un 20 % menos al abrir y está lista antes. El mapa del mundo, GrowIA, GTA VI y las novedades se cargan la primera vez que los abres, y el inglés solo si lo usas.' },
    { d: 'entrada', t: 'La entrada, más corta', x: 'La animación del logo sale entera la primera vez de cada día. Las demás veces, GrowFolio aparece ya montado y entras en cuanto ha cargado, sin esperar a la animación.' },
    { d: 'pruebas', t: 'Más probada antes de llegarte', x: 'Cada cambio pasa por pruebas automáticas en un móvil grande, uno pequeño y un ordenador, en español y en inglés, antes de publicarse. Si algo se rompe, no sale.' },
  ], arreglos: [
    'En inglés, el recuento de señales de Expertos, los nombres de algunas bolsas y una frase del plan de venta salían en español.',
    'La guía de lo nuevo ya no se descoloca si aparece un aviso a mitad de un paso.',
  ] },
  { v: '0.5d', f: '2026-10-23', h: '13:30', t: 'Banderas en el mapa del ordenador', arreglos: [
    'En el ordenador, el mapa del mundo lleva la bandera de cada país al lado de su nombre, como en el móvil.',
    'Los desplegables del ordenador, como «Ir a un país», salen con los colores y la letra de GrowFolio, y la lista de países con sus banderas. En Windows la lista salía en blanco, con la letra casi invisible.',
    'El aviso de que hay una versión nueva dice «Actualizar» en vez de «Ponerla».',
  ] },
  { v: '0.5c', f: '2026-10-23', h: '12:40', t: 'GrowIA no vuelve a preguntarte lo que ya contestaste', arreglos: [
    'GrowIA ya no te vuelve a preguntar lo que contestaste otro día, aunque te lo pregunte con otras palabras (por ejemplo, si quieres ajustar la cripto a tu límite).',
    'Si dejas una pregunta de GrowIA para luego, no te vuelve a salir sola al entrar aunque la revisión siguiente la escriba de otra forma: la tienes en Tus objetivos para contestarla cuando quieras.',
  ] },
  { v: '0.5b', f: '2026-10-23', h: '12:10', t: 'GrowIA gasta menos de tu cupo al buscar noticias', arreglos: [
    'Cuando GrowIA busca en internet, lo hace con Gemini Flash-Lite, el modelo con más cupo gratis de tu clave de Google. El de la conversación ya no se gasta en cada búsqueda, así que tarda mucho más en agotarse.',
    'Antes de buscar, GrowIA mira las noticias que GrowFolio ya tiene de cada empresa y lo que ya ha leído de su prensa: solo busca en internet lo que no está ahí o es de hoy.',
    'En inglés, lo que escribe GrowIA cada día (el informe, las ideas y lo que lee de cada empresa) vuelve a salir traducido: la traducción automática se paraba.',
  ] },
  { v: '0.5a', f: '2026-10-23', h: '04:33', t: 'Asia, del este, e Israel en el mapa', arreglos: [
    'En el mapa, Asia se centra en el este: de la India a Japón y de Corea a Indonesia. Ya no salen Turquía ni Arabia Saudí, que están en Oriente Medio.',
    'En Oriente Medio sale Israel (y cualquier país de la zona con bolsa), aunque sea pequeño.',
  ] },
  { v: '0.5', f: '2026-10-23', h: '04:05', t: 'Si olvidas la contraseña, no pierdes tu cartera', cosas: [
    { d: 'codigo', ir: { v: 'cartera', sel: '#bAjustes' }, t: 'Tu código de recuperación', x: 'Si olvidas la contraseña de tu cartera, con este código (24 letras y números) pones una nueva y no pierdes nada. Créalo en Ajustes, Seguridad, o desde el aviso que te saldrá en Inicio, y guárdalo fuera del móvil: en tu gestor de contraseñas o en un papel.', g: 'Toca la rueda: en Ajustes, Seguridad, está tu código de recuperación. Créalo y guárdalo fuera del móvil.' },
    { d: 'dosequipos', t: 'Cambiar la contraseña ya no molesta', x: 'Si cambias la contraseña de tu cartera en el móvil, el ordenador sigue entrando sin pedirte la nueva. Y para volver a ver tu código, una vez guardado, te pide la contraseña.' },
    { d: 'copia', ir: { v: 'cartera', sel: '#bAjustes' }, t: 'Tu cartera en un archivo', x: 'En Ajustes, Seguridad, «Copia de seguridad»: un archivo con toda tu cartera, cifrado igual que en tu cuenta. Guárdalo donde quieras y, si algún día hace falta, cárgalo con tu contraseña o con tu código.', g: 'También en Ajustes, Seguridad: descarga una copia cifrada de tu cartera y cárgala cuando haga falta.' },
    { d: 'fundador', t: 'Modo fundador y modo estándar', x: 'GrowFolio tiene ya dos modos. Quienes ya la usabais sois fundadores: todo como hasta ahora, con el Paso a paso y GrowIA cuando dice qué comprar o vender. Quien llegue nuevo empieza en el estándar, sin recomendaciones personalizadas sobre valores concretos: es lo que permitirá abrir GrowFolio a cualquiera. Tu modo lo ves en Ajustes.' },
  ], arreglos: [
    'Fuera del repositorio la copia cifrada de la cartera de antes y «Recuperar tu cartera de antes»: ya no hacían falta.',
    'Si cambian la contraseña de tu cartera en otro dispositivo, la clave de GrowIA y tu conversación con ella se conservan en este.',
  ] },
  { v: '0.4f', f: '2026-10-23', h: '03:20', t: 'El resumen del día, desde las 6, y el aviso de arreglos que se lee', arreglos: [
    'El resumen del día ya no sale de madrugada: desde las 6 de la mañana, la primera vez que abres GrowFolio.',
    'Las versiones de arreglos, como esta, se avisan en esta tarjeta en vez de en un mensaje pequeño que se iba solo.',
  ] },
  { v: '0.4e', f: '2026-10-23', h: '01:23', t: 'América y Oriente Medio en el mapa, y la presentación de Ajustes', cosas: [
    { d: 'zonas', t: 'América y Oriente Medio, de un toque', x: 'Debajo del mapa, junto a Mundo, Europa y Asia, dos botones más: América (de Canadá a Brasil) y Oriente Medio (de Turquía y Egipto a Irán). En cada una salen solo los nombres de sus países.' },
  ], arreglos: [
    'Ajustes > Ver la presentación no se abría desde la 0.4a, y tampoco la presentación de bienvenida de quien entra por primera vez.',
    'En la guía de la 0.4, el mapa de tu cartera y tu peor caída se ven enteros: la tarjeta lleva un texto más corto y las pestañas de Análisis dejan de estar pegadas arriba mientras dura.',
  ] },
  { v: '0.4d', f: '2026-10-23', h: '01:04', t: 'La presentación de la 0.4, otra vez, y las respuestas al momento', arreglos: [
    'Quien ya tenía la 0.4 ve otra vez su presentación, una sola vez, con la guía de cinco pasos al día y sin repetir lo que ya cuenta.',
    'Si GrowFolio se abría directamente en Mercados, el mapa contaba como visto y la guía de lo nuevo ya no salía.',
    'Las respuestas a lo que mandas con el bichito o con las estrellas salen al momento, aunque tengas GrowFolio abierto. Antes solo se miraban al abrirla y, al volver a ella, como mucho cada diez minutos.',
  ] },
  { v: '0.4c', f: '2026-10-23', h: '00:21', t: 'La guía de la 0.4, al día', arreglos: [
    'La guía de lo nuevo y la presentación salen solo con las versiones que traen novedades; las de arreglos se avisan con un mensaje corto. Quien venga de antes ve la presentación de la versión con novedades, no la de su último arreglo.',
    'En la guía, si el mapa aún no había cargado, la tarjeta salía en medio de la pantalla y lo tapaba.',
  ] },
  { v: '0.4b', f: '2026-10-22', h: '23:56', t: 'Lo tuyo, lo primero en el mapa', cosas: [
    { junta: true, d: 'tuyo', t: 'Lo que tienes en cada país, a la vista', x: 'Al tocar un país del mapa, justo debajo dice cuánto tienes allí y qué parte de tu cartera es. En su ficha eso va ahora arriba del todo, con una barra que lo compara con lo que pesa ese país en un fondo de todo el mundo, y después sus bolsas.' },
  ], arreglos: [
    'En los rectángulos de tu cartera, algunos números salían cortados: ahora la letra se ajusta a cada rectángulo y lo que no cabe se quita en vez de salir a medias.',
    'En el tutorial y en la guía de lo nuevo, la tarjeta tapaba a veces justo lo que señalaba (el mapa, los rectángulos o la gráfica de tu peor caída). Ahora va siempre al lado y, si no cabe todo, se ve la parte de arriba.',
  ] },
  { v: '0.4a', f: '2026-10-22', h: '23:19', t: 'El mapa con dos dedos y una guía por lo nuevo', cosas: [
    { junta: true, d: 'mapa', t: 'El mapa, con dos dedos', x: 'En el móvil, pellizca para acercarte, toca dos veces o usa + y −, y de cerca arrastra para moverte. De lejos, Europa va en una pastilla con su media que te lleva a verla de cerca, y cada país lleva su bandera: caben el doble y no se tapan. El país que eliges sale justo debajo del mapa, sin que se mueva la página.' },
    { d: 'tour', t: 'Una guía por lo nuevo', x: 'Cada versión con novedades trae su guía: te lleva, paso a paso, a cada sitio donde ha cambiado algo. Está arriba en las novedades, en el aviso de Inicio y en un globo que sale junto a la sección que estrena algo, que lleva «Nuevo» hasta que la ves.' },
    { junta: true, d: 'rectangulos', t: 'Tu cartera de un vistazo, con logos', x: 'Cada rectángulo lleva el logo de lo que es y la letra crece con su tamaño. Los más pequeños van juntos en uno, «y 3 más», y al tocarlo salen uno a uno.' },
    { d: 'app', t: 'Actualizar la app, de un toque', x: 'El aviso del móvil trae un botón Actualizar que empieza a bajar la app nueva al momento, sin pasar por la pantalla de carga ni buscar nada. Y si la versión nueva de la web ya está abierta, tocar el aviso no la vuelve a cargar.' },
  ], arreglos: [
    'En el móvil, acercar y alejar el mapa iba a trompicones: había que esperar a que acabara cada viaje y para volver solo valía el botón Mundo.',
    'En el mapa del mundo del móvil solo salían EEUU, China y Brasil, y nada de Europa.',
    'El botón de Mercados no llegaba a avisar de lo nuevo (en cuanto entrabas por cualquier camino se apagaba) y su punto se confundía con el de Análisis.',
    'El punto verde de «En directo» latía en dorado desde la 0.4.',
    'Los dibujos de las novedades se repetían y a veces no tenían que ver (el mapa salía con unas barras): ahora cada cosa tiene el suyo.',
  ] },
  { v: '0.4', f: '2026-10-22', h: '22:15', t: 'El mundo en un mapa, tu cartera de un vistazo y tu peor caída', cosas: [
    { d: 'mapa', ir: { v: 'mercados', sel: '.mapa-caja', antes: () => { S.mapaModo = 'hoy'; S.mapaSel = null; S.mapaVB = null; if (S.vista === 'mercados') repintarMapa(); } }, t: 'El mundo en un mapa', g: 'Cada país, del color de cómo va su bolsa. Pellizca o toca dos veces para acercarte, arrastra para moverte y toca un país para ver sus bolsas.', x: 'En Mercados, arriba del todo: cada país del color de cómo va su bolsa hoy, en el último mes o en lo que va de año. En el móvil, pellizca o toca dos veces para acercarte (en el ordenador, + y −) y arrastra para moverte; de lejos, Europa va en una pastilla que te lleva a verla de cerca. Toca un país para ver sus bolsas.' },
    { d: 'tudinero', ir: { v: 'mercados', sel: '.mapa-caja', con: '#mapaElegido:not([hidden]), .mi-tuyo', antes: () => { S.mapaModo = 'tuyo'; S.mapaVB = null; S.mapaPos = null; let c = 'US', m = 0; try { for (const [k, x] of exposicionPaises(S.M)) if (x && x.pct > m) { m = x.pct; c = k; } } catch (e) {} S.mapaSel = c; if (S.vista === 'mercados') repintarMapa(); } }, t: 'Dónde está tu dinero, país a país', g: 'En «Tu dinero», dónde está invertido cada euro tuyo. Debajo del mapa, cuánto tienes en el país que toques y qué parte de tu cartera es.', x: 'En el mapa, «Tu dinero»: cada fondo repartido por países como su índice y cada acción en el de su sede, todo junto o una sola posición. Al tocar un país, justo debajo, cuánto tienes allí y qué parte de tu cartera es; en su ficha, frente a lo que pesaría en un fondo de todo el mundo (ahí EEUU es casi dos tercios).' },
    { d: 'rectangulos', ir: { v: 'analisis', sel: '.mc-caja', antes: () => { if (S.califTab !== 'numeros') { S.califTab = 'numeros'; if (S.vista === 'analisis') pintar(); } } }, t: 'Tu cartera de un vistazo', g: 'Cada posición es un rectángulo del tamaño de lo que vale y del color de cómo va, con su logo. Toca uno para ver sus cifras.', x: 'En Análisis, Tus números: cada posición es un rectángulo del tamaño de lo que vale, con su logo, y del color de cómo va, hoy o desde que la compraste. Los más pequeños van juntos en uno. Toca uno para ver sus cifras y abrir su ficha; si lo quieres en Inicio, añádelo desde Personalizar.' },
    { d: 'caida', ir: { v: 'analisis', sel: '.caida-w', antes: () => { S.numAbierto = 'riesgo'; if (S.califTab !== 'numeros') S.califTab = 'numeros'; if (S.vista === 'analisis') pintar(); } }, t: 'Tu peor caída y cuánto tardó en recuperarse', g: 'La mayor caída que habría tenido tu cartera de hoy, cuánto tardó en recuperarse y a cuánto estás ahora de tu máximo.', x: 'En Tus números, Riesgo: con lo que tienes hoy, la mayor caída de los últimos años (la de 2020, por ejemplo), cuánto duró, cuánto tardó en volver a donde estaba y a cuánto estás ahora de tu máximo, con una gráfica de cada día.' },
    { d: 'respuesta', ir: { v: 'cartera', sel: '#bFallo' }, t: 'Te contestamos aquí mismo', g: 'Lo que mandas con este botón tiene respuesta: te sale en pantalla en cuanto te contestan. Aquí está también todo lo que has mandado.', x: 'Lo que mandas con el botón del bichito o con las estrellas tiene ahora respuesta: cuando te contesten, te sale en pantalla al abrir GrowFolio, junto a lo que escribiste. En ese mismo botón tienes todo lo que has mandado, con sus respuestas.' },
    { d: 'ingles', t: 'GrowFolio, entero en inglés', x: 'Con la bandera de arriba, todo en inglés: cada pantalla, los avisos del móvil y el widget. Lo que escribe GrowIA para todos (la prensa de cada empresa, las ideas, el informe de los mercados) y los titulares en español llegan también traducidos.' },
  ], arreglos: [
    'El número junto al botón del calendario, en Inicio, no se entendía (eran las cosas tuyas de los próximos 7 días): ya no sale. Lo que viene sigue en el propio Inicio y dentro del Calendario.',
    'El aviso del móvil de cada versión nueva decía «Trae app nueva de Android: ábrela y se instala encima». Ahora: «GrowFolio 0.4 ya está aquí» y lo que trae. Si la app se está actualizando sola, no dice nada más; si hace falta que la abras, te lo dice.',
  ] },
  { v: '0.3.11e', f: '2026-10-22', h: '20:00', t: 'La app de Android se actualiza sola', arreglos: [
    'La app de Android se actualiza sola, sin que tengas que tocar nada: cuando hay una nueva y no la estás usando, se baja y se instala encima (Android 12 o más; en móviles más antiguos, el aviso de siempre). Esta vez hay que actualizarla a mano una última vez.',
  ] },
  { v: '0.3.11d', f: '2026-10-22', h: '19:40', t: 'Actualiza la app de Android: GrowFolio cambia de dirección', arreglos: [
    'El proyecto aún se llamaba «Inversiones» por dentro y en la dirección (charly10sf.github.io/Inversiones). Pasa a ser GrowFolio en todo: la web estará en charly10sf.github.io/GrowFolio y la app de Android se descarga como growfolio.apk.',
    'Actualiza la app de Android cuando te avise: la nueva sabe cambiar sola a la dirección nueva; la de antes dejará de abrir GrowFolio cuando se haga el cambio. En el navegador no tienes que hacer nada: te lleva solo, con tus datos.',
  ] },
  { v: '0.3.11c', f: '2026-10-22', h: '19:45', t: 'Importar varias capturas, mejor', arreglos: [
    'Al importar varias capturas a la vez (por ejemplo, la lista de fondos en dos o tres pantallazos), GrowIA se saltaba posiciones o las repetía. Ahora lee cada captura por separado y las junta: lo que sale en dos capturas cuenta una vez, y si una no se puede leer, te dice cuál y guarda el resto.',
    'Si Google pide esperar un momento (su límite por minuto), la importación espera en vez de pasar a un modelo peor.',
    'Cuando se acaba el cupo diario de GrowIA, ahora dice claro que es el de tu propia clave de Google, que se renueva hacia las 9:00.',
  ] },
  { v: '0.3.11b', f: '2026-10-22', h: '01:50', t: 'La pantalla ya no se queda corrida', arreglos: [
    'En la app de Android, al volver de segundo plano la pantalla podía quedarse desplazada hacia un lado y se podía mover de lado a lado. Ahora la página no se mueve de lado nunca.',
  ] },
  { v: '0.3.11a', f: '2026-10-22', h: '00:45', t: 'Hacienda siempre a mano y los dividendos a la vista', cosas: [
    { d: 'renta', ir: { v: 'fiscal' }, t: 'Hacienda te recuerda tus dividendos', x: 'Si no has apuntado dividendos, Hacienda ya no se queda en «0 €»: te dice cuánto habrás cobrado este año según lo que han pagado tus acciones, para que lo compruebes en el informe de tu bróker y lo apuntes.' },
  ], arreglos: [
    'Hacienda sale siempre en Análisis, junto a Tu cartera y Tus objetivos. Antes solo salía de marzo a junio y el resto del año aparecía y desaparecía según por dónde entraras.',
    'Los dividendos mes a mes están a la vista en Tus números, debajo de lo que ha rendido tu dinero; la cifra de Dividendos de arriba te lleva hasta ellos. Mientras GrowFolio baja las fechas de los pagos, lo dice en vez de enseñar un gráfico vacío.',
  ] },
  { v: '0.3.11', f: '2026-10-21', h: '23:50', t: 'Empresas que sigues, dividendos mes a mes y fondos que se pisan', cosas: [
    { d: 'seguir', ir: { v: 'expertos', antes: () => { S.expTab = 'siguiendo'; if (S.vista === 'expertos') pintar(); } }, t: 'Sigue empresas sin tenerlas', x: 'En cualquier idea de compra o empresa del radar, «Seguir». En Expertos, Siguiendo, ves cuánto se han movido desde que las sigues y lo que esperan de ellas, y les pones un aviso: te llega al móvil cuando bajan del precio al que las comprarías o suben del que digas.' },
    { d: 'dividendos', ir: { v: 'analisis', sel: '.rf-btn', antes: () => { if (S.califTab !== 'numeros') { S.califTab = 'numeros'; if (S.vista === 'analisis') pintar(); } } }, t: 'Tus dividendos, mes a mes', x: 'En Análisis, Tus números, Costes y dividendos: lo que cobrarás cada mes de los próximos 12, en bruto y lo que te queda después de Hacienda y de la retención de fuera. Sale de lo que pagó cada empresa el último año, con tus acciones de hoy.' },
    { d: 'solape', ir: { v: 'analisis', antes: () => { S.numAbierto = 'dentro'; if (S.califTab !== 'numeros') S.califTab = 'numeros'; if (S.vista === 'analisis') pintar(); } }, t: '¿Se pisan tus fondos?', x: 'En Por dentro: si dos fondos tuyos llevan las mismas empresas (un S&P 500 y un MSCI World comparten casi tres cuartos), cuánto se pisan. GrowIA también lo sabe, igual que lo que sigues y tus dividendos.' },
  ], arreglos: [] },
  { v: '0.3.10', f: '2026-10-21', h: '23:40', t: 'Lo que ha rendido tu dinero, de verdad', cosas: [
    { d: 'rinde', ir: { v: 'analisis', sel: '.rent-real', antes: () => { if (S.califTab !== 'numeros') { S.califTab = 'numeros'; if (S.vista === 'analisis') pintar(); } } }, t: 'Lo que ha rendido tu dinero', x: 'En Análisis, Tus números: la TIR, lo que te ha dado tu dinero al año contando cuándo metiste y sacaste cada euro, y la TWR, lo que ha hecho la cartera sin contar tus aportaciones, que es la que se compara con un índice. Lo que ya tenías al apuntarlo no tiene fechas: cuenta con las que mejor cuadran con tu precio medio, y si pones desde cuándo tienes cada cosa, afina.' },
    { d: 'comparar', ir: { v: 'analisis', sel: '.rr-comp', antes: () => { if (S.califTab !== 'numeros') { S.califTab = 'numeros'; if (S.vista === 'analisis') pintar(); } } }, t: 'Frente al índice que quieras', x: 'Cuánto tendrías con el mismo dinero, los mismos días, en el MSCI World, el S&P 500, el MSCI Europe, los emergentes, un 60/40 o el Ibex. En la gráfica de Inicio, «Comparar con» también deja elegir el índice. Y GrowIA ya sabe cuánto ha rendido tu dinero.' },
  ], arreglos: [] },
  { v: '0.3.9a', f: '2026-10-21', h: '23:15', t: 'Lo que esperan de cada acción y GrowIA más fina', cosas: [
    { d: 'objetivo', ir: { v: 'expertos' }, t: 'Lo que esperan de cada acción tuya', x: 'En Expertos, debajo del nombre de cada acción, lo que te quedarías si se cumple lo que esperan, por ejemplo «+18 % en 12 meses», como en las ideas de compra. En su ficha, en Resumen y en Expertos, el precio objetivo, cuánto puede subir o bajar, en cuánto tiempo y lo que te quedas en euros, ya restados los impuestos y con su dividendo.' },
    { d: 'pregunta', t: 'GrowIA sigue el hilo y gasta menos', x: 'Si preguntas «¿y si compro más?» justo después de hablar de una empresa, entiende que es de esa. Cada pregunta le llega con un tercio menos de texto: del radar, las 20 mejor contrastadas y la prensa más relevante; lo demás lo busca cuando le hace falta, con una herramienta nueva que filtra el radar por sector, zona, dividendo o noticias.' },
  ], arreglos: [
    'El informe de prensa que lee GrowIA traía posiciones que no tienes: ahora solo las tuyas.',
    'En la app de Android, el aviso de versión nueva no contaba las versiones con letra, como esta. Con la APK nueva, sí.',
  ] },
  { v: '0.3.9', f: '2026-10-21', h: '22:15', t: 'Un repaso a fondo: cuentas, Hacienda y cada pantalla', cosas: [
    { d: 'calendario', ir: { v: 'cartera', sel: '.car-agenda-mini' }, t: 'El calendario sale de Mercados', x: 'Ahora tiene su icono arriba en Inicio, junto a Personalizar. El número de al lado dice cuántas cosas tuyas hay esta semana: resultados y dividendos de lo que tienes y tus aportaciones. Dentro, «Inicio» arriba te devuelve.' },
    { d: 'growia', ir: { v: 'analisis', sel: '.ia-firma' }, t: 'Análisis: primero lo que opina GrowIA', x: 'Lo de GrowIA va arriba del todo y tus objetivos frente a tu cartera, debajo. Las notas ocupan todo el ancho y salen igual de altas, «Qué mejoraría» va de lado a lado y debajo, en dos columnas, los riesgos y lo que mantendría. En el móvil, las cinco notas van juntas en una caja.' },
    { d: 'meta', ir: { v: 'ruta' }, t: 'Si te falta colchón, lo de las ventas va primero ahí', x: 'Antes el Paso a paso decía «completa tu colchón antes de meter más en bolsa» y, en el mismo mes, metía todo lo de una venta en bolsa. Ahora lo que saques va primero al colchón, y solo el resto a tus fondos o a una idea (y una acción nueva, solo si son 300 € o más).' },
    { d: 'perfil', ir: { v: 'objetivos' }, t: 'Tus límites, sumando de verdad', x: 'Toda la cripto junta, el oro con las materias primas y la misma empresa aunque la tengas en dos brókers. Y con medio punto de margen: por encima del límite pero dentro de ese margen, te dice que no añadas; más allá, cuánto vender. Un límite de 0 % ya vale como tal.' },
    { d: 'renta', ir: { v: 'impuestos' }, t: 'Hacienda, revisada con la norma', x: 'La regla de recompra aplaza solo la parte de la pérdida que vuelves a comprar, y es de un año para lo que cotiza fuera de la UE (EEUU, Reino Unido, Suiza…). El 25 % de compensación con dividendos es un tope conjunto con las pérdidas de años anteriores, y en el País Vasco no hay cruce. Irlanda y Japón, con su convenio. El 720, por bloques.' },
    { d: 'mercados', ir: { v: 'mercados' }, t: 'Mercados dice qué parte tuya lo nota', x: 'Cada bolsa dice cuánto de tu cartera la nota y en qué («23 % de tu cartera (MSCI Europe)»). Los tipos y el VIX, que suban es malo: van en rojo cuando suben, y los tipos cambian en puntos (pp).' },
    { d: 'efectivo', ir: { v: 'cartera' }, t: 'Efectivo de cualquier plataforma', x: 'En Efectivo salen las plataformas que usas y puedes añadir otra (Revolut, Interactive Brokers…). Al comprar, la plataforma que se propone es donde ya tienes cosas parecidas.' },
  ], arreglos: [
    'Mercados ya no tiene las pestañas «Cómo van» y «Calendario»: entras y ves directamente las bolsas.',
    'En Análisis, «Actualizar ahora» quedaba suelto a media pantalla; las notas de GrowIA dejaban un hueco y cada tarjeta tenía una altura; «Qué mantendría» decía «1 cosas».',
    'Inicio decía «Ver los 17» y el Paso a paso contaba 14: ahora cuentan lo mismo.',
    'El resumen del calendario no hacía caso a «Solo lo mío»; la Fed y el BCE ya salen también ahí, como en Inicio.',
    'Una venta con pérdidas salía dos veces (una parte este mes y toda en seis) y la renta prevista no restaba esa pérdida.',
    'Hacienda decía «no pagas nada» aunque tus acciones reparten dividendos.',
    'Para que una pérdida de un fondo cuente, el consejo decía traspasar: con un traspaso no cuenta, hay que reembolsar.',
    'Ya no propone vender con pérdidas algo a lo que sigues aportando cada mes: cada aportación bloquearía parte de esa pérdida.',
    'La meta a más largo plazo restaba lo del piso sin lo que ese dinero habría crecido; ahora lo cuenta y lo dice.',
    'La proyección no cambiaba al vender a efectivo hasta recargar la app.',
    'Un fondo con el valor liquidativo atrasado contaba en «Hoy» todos los días.',
    '«En lo que va de año» de algunas acciones se medía desde el primer día del año y no desde el cierre del anterior (podía cambiar el signo).',
    'La peor caída del año salía en positivo y la volatilidad de la cripto se quedaba corta.',
    'Dividendos: la misma empresa en dos brókers contaba una vez. El precio medio contaba la aportación que aún no tenía precio.',
    'Precios de menos de un céntimo salían «0,0000 €»; cantidades pequeñas de la proyección, «0 €»; «Vende 3 acciones» cuando tenías 2,5.',
    'Iniciales de empresas con «S.p.A.» o «plc» (UniCredit salía «US») y nombres cortados a media palabra. «Industria» ya sale en español.',
    'En compra y venta: el buscador tapaba la cabecera en el móvil, el botón principal quedaba fuera de la vista y la lista de venta tenía su propio scroll. Ya no abre el teclado nada más entrar.',
    '«Llévala en el móvil» prometía un QR que a veces no cargaba y daba por hecho que tenías cuenta.',
    'El «%» y el «€» ya no se quedan solos al empezar una línea.',
    'Fuera el análisis de partida público: cada uno ve solo el suyo, el que le escribe GrowIA con su clave y se guarda cifrado.',
  ] },
  { v: '0.3.8', f: '2026-10-21', h: '19:45', t: 'Te guía desde el primer minuto', cosas: [
    { d: 'tareas', t: 'Primeros pasos, en orden', x: 'Quien llega nuevo ve arriba en Inicio lo que tiene que hacer: meter lo que tiene, contarle quién es, activar GrowIA, llevarla en el móvil y, si aporta cada mes, apuntarlo. Con lo que tarda cada paso y el que toca abierto, con su botón. Cuando acabas, te lo dice y se va.' },
    { d: 'intro', t: 'Una bienvenida que dice por dónde empezar', x: 'Al crear la cartera sale una hoja con esos pasos y dos caminos: empezar ya a meter lo que tienes o ver antes el tutorial. Y al entrar por primera vez, la pantalla dice «Crea tu cuenta» (paso 1 de 2) y luego la contraseña de tu cartera (paso 2 de 2), con lo de apuntarla bien a la vista.' },
    { d: 'movil', t: 'Llévala en el móvil', x: 'Un paso con lo que toca según dónde estés: en Android, el botón para descargar la app y cómo instalarla; en el iPhone, cómo ponerla en la pantalla de inicio; y en el ordenador, la dirección para copiarla y su código QR.' },
  ], arreglos: [
    'Al invitar a alguien, el mensaje llevaba un tutorial de cinco pasos: ahora va solo el enlace, porque la app ya guía.',
    'En el nombre GrowFolio, la o de «Folio» quedaba demasiado lejos de la F: ahora se mete bajo su brazo.',
  ] },
  { v: '0.3.7', f: '2026-10-21', h: '19:15', t: 'Lo que no encuentres, con su ISIN', cosas: [
    { d: 'buscar', t: '¿No lo encuentras? Añádelo con su ISIN', x: 'Si al buscar un fondo, un ETF o una acción no sale, abajo tienes «Añádelo con su ISIN». Lo pegas, GrowFolio lo busca en ese momento y, si es el que quieres, lo añade con su nombre, su precio en euros y la gráfica de su último año. Poco después lo tiene también el catálogo de todos y desde ahí se actualiza solo.' },
    { d: 'catalogo', t: 'Y si no aparece, queda pedido', x: 'Si tampoco así sale, puedes añadirlo igualmente con su nombre: queda pedido y GrowFolio lo vuelve a buscar en cada actualización del catálogo. Escribir el ISIN directamente en el buscador hace lo mismo.' },
  ], arreglos: [
    'Escribir un ISIN que no estaba abría un formulario largo (nombre, tipo, clase, región…) y se quedaba sin precio hasta el día siguiente.',
  ] },
  { v: '0.3.6', f: '2026-10-21', h: '18:30', t: 'Plata, platino y paladio, cada uno en su sitio', cosas: [
    { d: 'catalogo', t: 'Más oro y metales en el catálogo', x: 'Ya salen al buscarlos por su nombre, su ticker o su ISIN el Xtrackers IE Physical Gold (XGDU), el WisdomTree Core Physical Silver (WSLV) y el WisdomTree Palladium 2x (2PAL), con su precio en euros.' },
    { d: 'oro', t: 'Materias primas, aparte', x: 'La plata, el platino, el paladio y las cestas de materias primas cuentan ahora como «Materias primas», no como bolsa: en el reparto, en la proyección (más bruscas que el oro) y en tu límite de oro y materias primas.' },
    { d: 'aviso', t: 'Aviso en los apalancados', x: 'Lo que lleva 2x o 3x sale con la señal «Vigilar» y una explicación: multiplica lo que se mueve cada día y, con el tiempo, puede perder aunque el precio vuelva a donde estaba.' },
  ], arreglos: [
    'Las ETF de mineras de oro (VanEck Gold Miners) contaban como oro en vez de como acciones.',
    'El precio del WisdomTree Physical Platinum salía de su versión de la bolsa de Tokio, en yenes.',
    'Al empezar las novedades, al bajar el título se pisaba con las versiones, y «Ver las notas en detalle» salía dos veces y descentrado.',
  ] },
  { v: '0.3.5', f: '2026-10-21', h: '18:00', t: 'Cuentas que cuadran y apuntes sin sustos', cosas: [
    { d: 'tengo', t: 'Apuntar sin meter la pata', x: 'GrowFolio ya no deja guardar cantidades, efectivo ni fechas imposibles: nada en negativo ni en el futuro, y si vendes con una fecha en la que aún no la tenías, te lo dice. Si pagas una compra con el efectivo y no llega, te avisa antes de dejarlo en 0. Y en las participaciones el punto es decimal: «40.048» son algo más de 40, no cuarenta mil.' },
    { d: 'pasos', t: 'Paso a paso sin repeticiones', x: 'Si GrowIA propone lo mismo que GrowFolio, sale un solo paso con «GrowIA coincide». Cada aportación del mes tiene su paso, y en «Plan y movimientos», «Próximas aportaciones» enseña los tres meses que vienen con cada fondo.' },
    { d: 'buscar', t: 'Las empresas, por su nombre de siempre', x: 'Inditex, Zara, Google, Facebook o Iberia salen aunque su nombre oficial sea otro. Y buscar «oro» ya no saca Motorola.' },
    { d: 'ficha', t: 'Más datos en las fichas', x: 'Los fondos y ETF del catálogo traen en Datos lo que han hecho en el último año, cuánto se mueven, su peor caída, su moneda y dónde invierten. En las acciones, «Qué significa cada dato» explica el PER, el PEG, el ROE o la beta en una línea.' },
    { d: 'mercados', t: 'Mercados, más claro', x: 'Lo que cotiza en dólares sale también en euros al consultarlo, la letra del Tesoro de EEUU lleva su %, el euro/libra su £, y cada mercado dice qué parte de tu cartera mueve.' },
    { d: 'movil', t: 'El botón Atrás, como esperas', x: 'En el móvil, Atrás cierra Personalizar Inicio, el tutorial y las novedades en vez de salir de la app, y con dos hojas abiertas Escape cierra solo la de arriba. Personalizar Inicio tiene «Cancelar» para dejarlo como estaba.' },
    { d: 'jerga', t: 'Textos para cualquier bróker', x: 'El modelo 720, las comisiones, las órdenes y el informe fiscal hablan de tus plataformas, no de Trade Republic o MyInvestor por defecto. Y todo usa los nombres de las pestañas: Inicio, Hacienda, Tus objetivos y GrowIA.' },
  ], arreglos: [
    'La gráfica grande y «ganado desde que compraste» no contaban el efectivo y no cuadraban con el patrimonio.',
    'Escribir «1.000» en un importe se leía como 1 € (en compras, metas, gastos y Hacienda).',
    'Hacienda no aplicaba la regla de recompra: una pérdida con recompra en plazo restaba igualmente.',
    'Lo que no tenía precio salía como si hubieras perdido el 100 %.',
    'Una compra hecha hoy contaba en «Hoy» como si hubiera subido o bajado todo el día.',
    'De enero a junio, el Paso a paso hablaba de la renta del año en curso en vez de la que toca presentar.',
    'La proyección sumaba lo aportado sin descontar la inflación, y lo que probabas en «¿Y si…?» se quedaba puesto en el resto de la app.',
    'Tus límites de acciones sueltas, cripto y oro no se usaban en las señales ni en los planes de venta.',
    'Mercados decía «hoy» o «mañana» con la hora de tu dispositivo, no la de España, y no conocía los festivos de Tokio y Hong Kong.',
    'Con la cartera vacía, Inicio y la proyección enseñaban gráficas rotas.',
    'Un fondo con el valor liquidativo atascado de hace días salía en Inicio con «hoy 0,00 €» y el % de aquel día.',
    'Escape cerraba todas las hojas abiertas a la vez y se perdía lo que estabas escribiendo.',
    'Al vender eligiendo la posición de la lista, la comisión de Trade Republic se quedaba vacía.',
    'Los dividendos del calendario salían en bruto, sin restar impuestos.',
    'En las novedades del móvil, las ilustraciones se pisaban con el logo de arriba.',
  ] },
  { v: '0.3.4', f: '2026-10-21', h: '16:00', t: 'Ideas más estables, más fondos y fichas completas', cosas: [
    { d: 'opinion', ir: { v: 'expertos', sel: '.evitar' }, t: 'GrowIA no cambia de opinión sin motivo', x: 'Las ideas de compra se deciden una vez al día y siguen salvo que llegue una noticia que cambie la tesis o se rompan sus números (los analistas dejan de decir comprar o ya ha llegado a su objetivo). Entran como mucho dos nuevas al día, nada sale a la vez como idea y como «evitar», y lo recomendado estas semanas no pasa a «evitar» sin una noticia así. Si algo cambia, en Expertos lo explica en «Qué ha cambiado y por qué». El Paso a paso da prioridad a las que también elige GrowIA.' },
    { d: 'ficha', t: 'Las acciones que añades tú, con su ficha entera', x: 'Si tienes una acción que GrowFolio no seguía (por ejemplo, AstraZeneca), su ficha ya trae la gráfica del último año, los analistas y su precio objetivo, la valoración, el negocio, lo que dice su prensa y sus datos, sacados del radar de unas 850 empresas.' },
    { d: 'catalogo', t: 'Unos 350 fondos, ETF y cripto', x: 'El catálogo pasa de unos 115 a unos 350: fondos indexados de Vanguard, iShares, Fidelity y Amundi; fondos de Pictet, Carmignac o Seilern; MyInvestor Nasdaq 100 y Cartera Permanente; ETF de iShares, Vanguard, Xtrackers, Amundi, SPDR, Invesco, VanEck, UBS, BNP Paribas, Sprott o HANetf; oro, plata y 45 criptos. Cada nombre se comprueba con su ISIN antes de publicarlo, para que no salga un fondo con el precio de otro.' },
    { d: 'intro', t: 'Las notas de cada versión, más a mano', x: 'Al abrir una versión nueva, «En detalle» está arriba desde el principio, y durante unos días te sale en Inicio una tarjeta con su título y «Ver en detalle».' },
    { d: 'growia', t: 'GrowIA, más prudente', x: 'No llama bueno o malo a un movimiento pequeño sin noticia, no se inventa soportes ni resistencias y habla de lo que tienes de verdad (tus fondos del S&P 500, no «tus tecnológicas»). Y escribe las cifras como en España (1.234,5 €; 5,1 %).' },
  ], arreglos: [
    'Las acciones que añadía cada uno salían con la ficha vacía: sin gráfica, analistas, noticias ni datos.',
    'En Mercados, el título de «Qué mueve hoy los mercados» se partía en una palabra por línea en el móvil, los titulares no quedaban alineados y las cifras de abajo (bono, petróleo, euro/dólar, VIX) se cortaban por la derecha.',
    'Cuando Yahoo daba los votos de los analistas pero no su consenso (BAT), salía «consenso —».',
    'Algunos porcentajes e importes se partían en dos líneas (el número arriba y el % abajo).',
    'Al apuntar una compra, debajo del fondo salía un código interno de Yahoo en vez de su ISIN.',
  ] },
  { v: '0.3.3', f: '2026-10-21', h: '14:30', t: 'Más sobria, con los colores del logo', cosas: [
    { d: 'pulido', t: 'Más sobria, con los colores del logo', x: 'Toda la app usa ya solo el oro, el negro cálido y el blanco del logo. Las tarjetas son como el icono: negro cálido con un filo dorado fino y algo de luz arriba. Lo que eliges (pestañas, plazos, apartados) se marca en oro y los botones principales llevan el degradado del logo. El verde y el rojo quedan para lo que sube y baja, el calendario deja el azul y el rosa, y el botón de GrowIA ya no se confunde con el de avisar de un fallo.' },
    { d: 'avisover', ir: { v: 'cartera', sel: '#bAjustes' }, t: 'Un aviso con cada versión nueva', x: 'En la app de Android, cuando salga una versión de GrowFolio te llega un aviso al móvil con lo que trae, aunque no tengas la app abierta. Si además hay app nueva, te lo dice. Viene encendido y se quita en Ajustes > Avisos y resumen.' },
    { d: 'growia', t: 'GrowIA firma con su logo', x: 'Donde habla GrowIA, su nombre sale con la letra del logo: en las ideas de compra y en cada posición de Expertos, en «Lo último», en «GrowIA opina» de Análisis, en el Paso a paso y en Ajustes.' },
    { d: 'tengo', t: 'El precio sale solo al apuntar una compra', x: 'Si pones cuánto pagaste y cuántas participaciones te dieron, el precio de cada una sale solo, el mismo que te cobró el bróker. Con el total y el precio, como antes, salen las participaciones.' },
    { d: 'efectivo', ir: { v: 'cartera', sel: '.fila.efectivo' }, t: 'El efectivo, a un toque', x: 'En Tus posiciones, toca el efectivo de una plataforma y se abre para cambiarlo, con ese importe listo para escribir.' },
    { d: 'ficha', t: 'Avisar de un fallo, también en la ficha', x: 'El bichito sale ahora en la ficha de cada posición y en GrowIA (Pregúntale), que tapan la barra de arriba.' },
    { d: 'calendario', t: 'El calendario, a todo el ancho', x: 'En el ordenador, «Próximos» va en tres columnas y, debajo, la semana y lo que viene más adelante a la izquierda y las noticias a la derecha.' },
  ], arreglos: [
    'En el widget, la rueda de refrescar salía cortada por abajo en algunos móviles.',
    'En las ideas de compra del móvil, la idea abierta se quedaba pegada arriba tapando la barra al bajar.',
    'En la entrada, la F tenía un pequeño corte en el blanco al juntarse.',
    'En el resumen del día, los apartados («Noticias de lo tuyo», «De la bolsa») se confundían con las noticias.',
    'Al empezar la presentación, el centro de la pantalla salía vacío y parecía que se había quedado colgada: ahora te saluda y te dice que bajes.',
  ] },
  { v: '0.3.2', f: '2026-10-21', h: '13:30', t: 'Logo y letra nuevos', cosas: [
    { d: 'logo', t: 'GrowFolio estrena logo', x: 'La w de Grow sube y se convierte en la F de Folio, de oro a blanco. Lo ves en el icono de la app y en el de la pestaña, arriba en la web, al abrirla, en la presentación y en Ajustes.' },
    { d: 'intro', t: 'Una entrada nueva', x: 'Al abrir la app, la wF se dibuja de un trazo, como una gráfica que baja y sube hasta la punta; llegan las barras de la F, sale el nombre y, por un momento, GrowFolio se convierte en GrowIA antes de volver. Si tienes prisa, la tocas y te la saltas.' },
    { d: 'growia', ir: { v: 'cartera', sel: '#bAsesor' }, t: 'GrowIA, con su propio logo', x: 'La misma w con la IA al lado, de oro a blanco. Va en el botón de Pregúntale, en cada sitio donde habla y, con su letra, en sus títulos: la cabecera del asesor, su tarjeta en Inicio o «GrowIA quiere saber».' },
    { d: 'letra', t: 'Una letra nueva', x: 'Toda la app pasa a Plus Jakarta Sans, la letra con la que está hecho el logo. El widget también, en cuanto instales la app nueva de Android.' },
  ], arreglos: [
    'En Análisis, la firma de GrowIA dejaba su icono solo en una línea y el texto debajo.',
  ] },
  { v: '0.3.1', f: '2026-10-21', h: '03:05', t: 'El widget con 24 horas, «Inicio» de verdad y arreglos', cosas: [
    { d: 'app', t: 'El widget, como la app', x: 'La cifra más gruesa y la curva con el mismo grano dorado, el trazo que se enciende hacia hoy y el halo en el punto de ahora. Llega con la app nueva de Android.' },
    { d: 'grafica', t: 'El widget: 24 horas y escala', x: 'Los plazos de la curva, a la vista arriba a la derecha, junto a refrescar: 24 h, 1 semana, 1 mes, 3 meses y 1 año. Tocas el que quieras y la curva cambia con un fundido. Abajo salen las horas o las fechas, a la izquierda los valores, y al lado de lo de hoy cuánto ha cambiado en ese plazo.' },
    { d: 'intro', t: 'Lo que te perdiste, de una vez', x: 'Si llevas tiempo sin entrar, al volver te salen juntas todas las versiones que te has perdido, cada una con su capítulo: lo más importante en grande y el resto en una lista corta que se abre al tocarla. Los bugs corregidos, todos al final.' },
    { d: 'ficha', t: 'La ficha, con más sitio', x: 'Arriba solo queda fija una barra fina con el nombre y, al bajar, el precio. El precio grande, lo que tienes y los botones se van con el scroll, y las pestañas se quedan justo debajo de la barra.' },
    { d: 'aviso', ir: { v: 'expertos', sel: '.evitar' }, t: 'Las que GrowIA evitaría, en tarjetas', x: 'Como las ideas de compra pero al revés, en rojo: cada empresa con su bandera, su sector, cómo va hoy y por qué no la compraría, con sus fuentes.' },
    { d: 'tengo', ir: { v: 'cartera', sel: '#hPos ~ .der', pos: true }, t: 'Tus posiciones, todas iguales', x: 'En el móvil, cada posición con el mismo orden: el nombre, debajo la bandera, el país y la plataforma en una línea y, si hay, sus etiquetas en otra. El nombre largo queda en su ficha. Encima, todo en una línea: el orden, las flechas verde y roja para apuntar una compra o una venta y el «+» para lo que ya tenías.' },
    { d: 'calendario', ir: { v: 'cartera', sel: '#hAp', plan: true }, t: 'Plan y movimientos, al grano', x: 'Cada aportación, compra o posición en una fila de dos líneas: qué es y dónde a la izquierda, el importe a la derecha y un lápiz pequeño para cambiarla. Los botones van al lado de cada título, sin huecos.' },
    { d: 'hecho', ir: { v: 'analisis', sel: '.ruta-estado' }, t: '«Cómo vas», en Análisis', x: 'La tarjeta que te dice si vas bien sale ahora arriba de Análisis, justo encima de tus objetivos, y ya no en el Paso a paso.' },
    { d: 'cifras', ir: { v: 'cartera', sel: '.hero-num' }, t: 'El patrimonio se enciende', x: 'Cuando cambia con los precios en directo, la cifra se pone un momento en verde si sube y en rojo si baja.' },
    { d: 'grafica', ir: { v: 'cartera', sel: '.hero-rangos' }, t: '«Inicio», desde que empezaste a invertir', x: 'La primera vez que lo tocas te pregunta en qué mes y año empezaste a invertir, no cuándo empezaste a usar GrowFolio, y la pastilla dice lo ganado de verdad desde entonces. Lo cambias en tu perfil.' },
    { d: 'intro', t: 'La presentación, al día', x: 'La que sale la primera vez va en el orden de la barra y cada idea dice en qué sitio la tienes: Inicio, Pasos, Análisis, Expertos o Mercados.' },
    { d: 'mundo', ir: { v: 'expertos', sel: '.fx3-lista' }, t: 'Expertos, más directo', x: 'La cabecera ocupa la mitad, sin el hueco del botón suelto, y tus posiciones van primero; lo último de la prensa, después.' },
    { d: 'mercados', ir: { v: 'cartera', sel: '#estadoB' }, t: 'La luz de las bolsas, más clara', x: 'Ya no es solo un punto: en el móvil dice «Bolsa abierta» o «cerrada», en verde cuando hay bolsa. Tócala para ver cada bolsa del mundo y su horario.' },
    { d: 'ajustes', ir: { v: 'cartera', sel: '#bAjustes' }, t: 'Ajustes, sin lo de la 0.2', x: 'Fuera «Ver lo nuevo de la 0.2», que ya no tocaba.' },
  ], arreglos: [
    'Al cambiar el patrimonio con los precios en directo desaparecían los euros de la cifra grande.',
    'En las novedades, las últimas cifras del número de versión salían borrosas y movidas hasta que bajabas.',
    'Una meta guardada varias veces (al repetir el perfil guiado) salía repetida en Análisis.',
    'En Expertos, al abrir una de tus posiciones, el botón «Abrir su ficha» salía como una columna que aplastaba el texto: ahora va debajo, en su sitio.',
    'GrowIA podía hablar de una meta lejana como si estuviera cerca («rumbo a los 500.000 €»): ahora dice a qué distancia está.',
    'Al tocar los botones de abajo, en Android salía un recuadro azul.',
    'En el tutorial, el resaltado y la tarjeta pasaban por el centro de la pantalla entre un paso y otro: ahora se deslizan de un sitio al siguiente.',
    'En las ideas de compra de Expertos, las pestañas medían distinto según el nombre de la bolsa y al bajar se apilaban a saltos.',
    'La pastilla de la bolsa de arriba se salía de su recuadro cuando decía «sin datos».',
    'En el widget, si lo de hoy no llegaba a un euro salía «0 €» y parecía roto: ahora lleva sus céntimos.',
    'En el widget, al tocar la rueda de refrescar no se veía que hiciera nada: ahora gira en dorado mientras baja los precios.',
    'En la app de Android, «atrás» en el GTA (y en las hojas, la ficha o el asesor) te sacaba de la app: ahora cierra lo que esté abierto.',
    'En «Compra o venta», al elegir un fondo y luego otro, la hoja se iba hacia abajo y perdías lo elegido.',
    'El consejo de GrowIA de no hacer nada salía como una tarea con «Marcar como hecho»: ahora es un aviso arriba del mes.',
    'Al volver atrás, la pestaña empezaba otra vez desde arriba: ahora vuelve justo al punto donde la dejaste.',
  ] },
  { v: '0.3.0', f: '2026-10-21', h: '00:50', t: 'Más sencilla y con más criterio', cosas: [
    { d: 'pestanas', ir: { v: 'cartera', sel: '.navbar, .nav, .riel-nav' }, t: 'Cinco sitios', x: 'Inicio va en el centro de la barra, más grande. A la izquierda, lo que haces tú: Pasos y Análisis, que ahora lleva tus objetivos. A la derecha, lo de fuera: Expertos y Mercados, que ahora lleva el calendario. Hacienda sale en Análisis cuando toca la renta; el resto del año, con un enlace al final.' },
    { d: 'tengo', ir: { v: 'cartera', sel: '#hPos', pos: true }, t: 'Tus posiciones, arriba', x: 'En Inicio, justo debajo del patrimonio. GrowIA va después y, en el móvil, más corta: su diagnóstico en tres líneas y las dos cosas que más urgen.' },
    { d: 'cifras', ir: { v: 'cartera', sel: '.hero-panel' }, t: 'Inicio más limpio', x: 'Fuera la cinta de cotizaciones de arriba: los mercados están en Mercados y en la luz de En directo. El ojo para ocultar las cifras va junto a Patrimonio, lo que más ha movido hoy tu cartera sale como en el widget y la comparación con el S&P 500 está junto a los periodos de la gráfica. La bandera del idioma pasa a Ajustes.' },
    { d: 'grafica', ir: { v: 'cartera', sel: '.hero-rangos' }, t: 'La gráfica, desde el principio', x: '«Inicio» la enseña desde tu primera compra: sale en cuanto pones en alguna ficha desde cuándo la tienes. 3A, 5A y Máx llegan de verdad hasta atrás y, en los periodos largos, el eje dice el mes y el año.' },
    { d: 'hecho', ir: { v: 'analisis', sel: '.ruta-estado' }, t: 'Si vas bien, te lo dice', x: 'Arriba de Análisis, cómo vas con el Paso a paso y frente a tus objetivos. Y no hacer nada también es un consejo: si tu cartera va bien, GrowIA te dice que esperes.' },
    { d: 'pregunta', ir: { v: 'expertos', sel: '.fx3, .ideas-top3' }, t: 'Consejos que no cambian cada día', x: 'La señal de cada posición ya no salta de un día para otro: una nueva tiene que repetirse dos días y la anterior llevar al menos una semana, salvo que sea urgente, como tu precio de salida. GrowIA sabe lo que te dijo antes y, si cambia de opinión, te explica por qué.' },
    { d: 'meta', ir: { v: 'analisis', sel: 'section.ov, .ov-vacio' }, t: 'Tus objetivos frente a tu cartera', x: 'En Análisis, punto por punto: lo que tienes en bolsa frente a lo que te toca por tu perfil, tus límites de acciones sueltas, cripto y empresa, tu colchón y si llegas a cada meta. Con su barra, en verde lo que va bien y en rojo lo que se sale.' },
    { d: 'mundo', ir: { v: 'expertos', sel: '.fx3, .ideas-top3' }, t: 'Expertos más claro', x: 'Cada posición tuya en una fila, con su señal y si GrowIA está de acuerdo. Las ideas de compra empiezan compactas y numeradas, con las tres que mejor te encajan en verde; tócalas para ver el porqué.' },
    { d: 'pestanas', ir: { v: 'cartera', sel: '.car-ordenar-mini' }, t: 'Personaliza arrastrando', x: 'En Inicio, «Personalizar» pone cada bloque con una barra encima: arrástralo por ella adonde quieras, quítalo con la × o añade otros desde abajo. Ves tal cual va a quedar.' },
    { d: 'hecho', t: 'Compras y ventas, confirmadas', x: 'Al apuntar una compra o una venta, una animación corta te enseña el importe y la fila de esa posición se ilumina.' },
    { d: 'mercados', ir: { v: 'mercados', sel: '.mg-tabs' }, t: 'Mercados, al grano', x: 'Las gráficas, arriba. En el móvil, un grupo cada vez con sus pestañas (Europa, EEUU, Asia, tipos, divisas…) y, plegado con un adelanto, lo que dice GrowIA y lo que más se ha movido.' },
    { d: 'calendario', ir: { v: 'agenda', sel: '.agc-fila' }, t: 'Calendario más compacto', x: 'Dos filtros, «Solo lo mío» y «En general», y lo próximo en entradas cortas: caben seis de un vistazo y, en el ordenador, van en dos columnas.' },
    { d: 'macro', t: 'Las noticias, sin salir', x: 'Toca una noticia y GrowIA te la resume entera ahí mismo y, si te afecta, te dice qué supone para tu cartera. La original sigue debajo.' },
    { d: 'app', t: 'El widget, más fácil de leer', x: 'Solo lo de hoy, en euros y en %. Toca el periodo de arriba para elegir cuánto enseña la curva: 1 semana, 1 mes, 3 meses o 1 año. Llega con la app nueva de Android.' },
    { d: 'tour', ir: { tour: true }, t: 'Un tutorial nuevo', x: 'Nueve pasos en vez de quince: empieza por la barra y acaba en lo que hay que hacer para empezar. Está en Ajustes. A quien empieza, esa lista se le queda en Inicio hasta que la completa.' },
  ], arreglos: [
    '«En directo» se cortaba en la cabecera de algunos móviles.',
    'En 1D, la pastilla de la gráfica no seguía a los precios en directo y «Hoy» salía dos veces.',
    '3A, 5A y Máx enseñaban casi lo mismo que 1A.',
    'Un valor que aún no cotizaba cuando lo compraste (como HBX, que salió a bolsa en 2025) cortaba la gráfica en su primer día.',
    'Debajo de Cartera quedaba un hueco en blanco.',
  ] },
  { v: '0.2.3b', f: '2026-10-20', h: '20:58', t: 'Precios al día y avisos que se van', cosas: [
    { d: 'cifras', t: 'Los precios, al día de verdad', x: 'Entre semana, los precios se actualizan cada 20 minutos de la mañana a la noche, y el fin de semana cada 4 horas. Lo que acabas de añadir tiene precio en un rato.' },
  ], arreglos: [
    'El aviso «sin precio» se quedaba aunque el valor ya tuviera precio del catálogo, del radar o de su último cierre.',
    'Los precios podían ir con horas de retraso: muchas de las actualizaciones programadas no llegaban a hacerse.',
  ] },
  { v: '0.2.3', f: '2026-10-20', h: '20:31', t: 'Cartera nueva y los días sin bolsa', cosas: [
    { d: 'grafica', ir: { v: 'cartera', sel: '.hero-panel', pos: true }, t: 'Tu patrimonio y su gráfica, en una pieza', x: 'La cifra va encima de la gráfica, más grande. Debajo, cuánto ha cambiado en el periodo que elijas, lo de hoy y lo ganado. Pasa el dedo por la curva: la cifra te dice lo que tenías ese día y lo de después se apaga. En 1D se cuenta desde el cierre de ayer.' },
    { d: 'cifras', ir: { v: 'cartera', sel: '.movers', pos: true }, t: 'Lo que más se mueve, a un toque', x: 'Toca cualquiera de «Lo que más ha movido hoy tu cartera» y se abre su ficha.' },
    { d: 'pestanas', ir: { v: 'cartera', sel: '.car-ordenar-mini', pos: true }, t: 'Personaliza Cartera', x: 'Con el botón de arriba eliges qué bloques salen y en qué orden: tus cifras, lo que viene, GrowIA, el reparto o la cuenta atrás de GTA VI.' },
    { d: 'pregunta', ir: { v: 'cartera', sel: '#bAsesor' }, t: 'Pregúntale hablando', x: 'Abre Pregúntale, toca el micrófono y dilo en voz alta. En la app de Android usa el dictado del móvil.' },
    { d: 'calendario', ir: { v: 'agenda', sel: '.ag-mes2' }, t: 'Los días sin bolsa, de un vistazo', x: 'En el calendario, el día entero sale rayado si la bolsa cierra, medio lleno si cierra antes (el 24 y el 31 de diciembre, a las 14:00) y con el borde a trazos si es festivo pero la bolsa abre, como el 8 de diciembre. Con tu comunidad puesta en Objetivos, también sus festivos.' },
    { d: 'capturas', ir: { v: 'cartera', sel: '#hEf', antes: () => { S.carTab = 'plan'; LS.set('inv-car', 'plan'); if (S.vista === 'cartera') pintar(); } }, t: 'Tu efectivo, con un extracto del banco', x: 'En Plan y movimientos > Efectivo > Cambiar: «Ponerlo con un extracto del banco». Sube una captura, el PDF o el CSV de tu cuenta y GrowIA saca el saldo más reciente; tú eliges a qué plataforma va.' },
    { d: 'movil', t: 'El widget, con el estilo nuevo', x: 'En la app de Android, el widget lleva la cifra gruesa, lo de hoy en su pastilla de color, la curva con brillo y, si es alto, lo que más ha movido hoy tu cartera (hasta cuatro).' },
    { d: 'gta', t: 'GTA VI, arriba', x: 'La cuenta atrás está ahora en la cabecera, junto a la luz de En directo, con los días que faltan.' },
  ] },
  { v: '0.2.2', f: '2026-10-20', h: '16:12', t: 'Tu perfil, tus avisos y cualquier bróker', cosas: [
    { d: 'perfil', ir: { v: 'objetivos', sel: '.pf-grid' }, t: 'Tu perfil, paso a paso', x: 'Si no lo tenías hecho, al entrar te lo pide con una pregunta por pantalla: tu edad, dónde vives, cuándo necesitarás el dinero, cuánto riesgo aguantas y para qué inviertes. Es un minuto, y con eso GrowIA te aconseja a ti. Mientras falte, te lo recuerda arriba en Cartera y con un punto en Objetivos.' },
    { d: 'capturas', ir: { v: 'cartera', sel: '[data-accion="nueva-pos"]' }, t: 'Importa de cualquier bróker o banco', x: 'En «Lo que ya tenía» > Importar de tu bróker: capturas, el PDF de un extracto o del informe fiscal, o los movimientos en CSV o Excel de DEGIRO, Interactive Brokers, ING, Revolut o el que uses. Con un listado de operaciones saca además desde cuándo tienes cada cosa, lo que te costó cada compra, tus ventas con su resultado y los dividendos del año para Fiscalidad.' },
    { d: 'aviso', ir: { v: 'cartera', sel: '#bAjustes' }, t: 'Avisos, solo si los quieres', x: 'En Ajustes > Avisos y resumen. Vienen apagados. Si los enciendes, te avisa cuando algo baja de tu precio de salida o se queda a menos de un 3 %, cuando una posición se mueve más de un 5 % en el día, el día antes de los resultados y dividendos de lo tuyo y cuando GrowIA te pregunta algo. En la app de Android llegan aunque la tengas cerrada. De 22:00 a 8:00, nada.' },
    { d: 'pregunta', ir: { v: 'objetivos', sel: '.tuv-cab' }, t: 'GrowIA te pregunta, bien a la vista', x: 'Cuando GrowIA necesita saber algo de ti para afinar sus consejos, te sale al entrar en una hoja con respuestas de un toque. Con los avisos encendidos, también como notificación.' },
    { d: 'calendario', ir: { v: 'cartera', sel: '#bAjustes' }, t: 'El resumen de hoy', x: 'La primera vez que abres GrowFolio cada día: cómo va tu cartera, lo que dice GrowIA, los mercados, las noticias de lo tuyo y de la bolsa y lo que viene hoy y mañana. Se puede quitar, y lo tienes también en Ajustes.' },
    { d: 'renta', ir: { v: 'impuestos', sel: '.fis-ccaa' }, t: 'Tu comunidad cuenta', x: 'Pon dónde vives, en tu perfil o en Fiscalidad. En País Vasco y Navarra se usa su propia escala del ahorro; en todas ves lo que se paga si tus padres te dan dinero, y en el resumen de hoy, las noticias de tu comunidad que tocan tu bolsillo.' },
    { d: 'pestanas', ir: { v: 'cartera', sel: '.car-ordenar-mini' }, t: 'Ordena Cartera como quieras', x: 'Arriba en Cartera, «Personalizar»: arrastra los bloques, quita los que no uses y añade otros, como Tu futuro, Tus metas, Hacienda de este año, las noticias de lo tuyo o lo que más se mueve. Se guarda en tu cartera, igual en todos tus dispositivos.' },
    { d: 'mercados', ir: { v: 'cartera', sel: '#estadoB' }, t: 'Las bolsas, de un vistazo', x: 'Arriba queda solo la luz de En directo. Al pasar el ratón por encima (o al tocarla en el móvil) ves cómo están Madrid, Fráncfort, París, Londres, Nueva York, Tokio y Hong Kong: si están abiertas y a qué hora abren o cierran, en hora de España.' },
    { d: 'buscar', ir: { v: 'mercados', sel: '.merc-busca' }, t: 'Lo que metes a mano, con precio', x: 'Si una acción o un fondo no estaba en GrowFolio (como Agios Pharmaceuticals), al meterlo pide su precio y en la siguiente actualización ya tiene precio diario, gráfica y cambio a euros. También se busca por ticker.' },
    { d: 'catalogo', ir: { v: 'mercados', sel: '.merc-busca' }, t: 'Más fondos', x: 'Fidelity Japan, Fidelity Pacific ex Japan y Amundi Core MSCI World, que no salían al buscarlos.' },
    { d: 'opinion', t: '¿Qué te parece?', x: 'Cuando lleves 5 días usando GrowFolio, te preguntará una vez qué nota le das, de 1 a 5 estrellas, y qué mejorarías. Llega a quien te la pasó.' },
    { d: 'intro', t: 'Novedades que se cuentan bajando', x: 'Como estas: al estrenar versión, cada cosa nueva entra con el scroll y tiene su botón para llevarte a ella. La lista de siempre sigue en Ajustes.' },
    { d: 'idioma', t: 'Más en inglés', x: 'Mercados, el asesor, los formularios, los motivos de las ideas y todo lo nuevo salen en inglés si eliges la bandera inglesa.' },
    { d: 'pulido', t: 'Entra más rápido', x: 'La lectura de prensa de las 840 empresas (medio mega) ya no frena la entrada: se baja después. Y al vender, el nombre de cada posición sale entero.' },
  ] },
  { v: '0.2.1', f: '2026-10-20', h: '13:14', t: 'La IA al frente y lo que habéis avisado', cosas: [
    { d: 'pregunta', ir: { v: 'cartera', sel: '.toca.iac' }, t: 'GrowIA, lo primero', x: 'En Cartera, debajo del patrimonio: lo que dice la IA de tu cartera en una frase, sus notas y lo que toca hacer ahora, con su botón para marcarlo hecho sin ir al Paso a paso.' },
    { d: 'pregunta', t: 'La IA ahora se llama GrowIA', x: 'Más corto. Así sale en Cartera, en el análisis, en el Paso a paso y al preguntarle.' },
    { d: 'intro', t: 'Una presentación nueva', x: 'Se cuenta bajando: el logo se monta pieza a pieza y cada idea entra con el scroll, con GrowIA de protagonista. Sale una vez a todos, y está en Ajustes > Ver la presentación.' },
    { d: 'hecho', ir: { v: 'ruta', sel: '.t-check' }, t: 'Lo hecho se queda hecho', x: 'Si la IA vuelve a escribir con otras palabras un paso que ya marcaste (como la orden stop de Repsol), sigue saliendo como hecho. Y la IA sabe lo que ya has hecho para no volver a pedírtelo.' },
    { d: 'calendario', ir: { v: 'agenda', sel: '.ag-mes2' }, t: 'El calendario, mes a mes', x: 'Toca «Ver el mes» y muévete con las flechas, o deslizando, hasta diciembre del año que viene. Al tocar un día ves lo que pasa.' },
    { d: 'cifras', t: 'Las acciones de Londres, en euros', x: 'Cotizan en peniques y algunas salían como si fueran euros (NatWest, a 666 €). Ahora se pasan bien a euros, también con el precio en directo.' },
    { d: 'calendario', ir: { v: 'agenda', sel: '.ag-mes2' }, t: 'Los días sin bolsa', x: 'El calendario marca los festivos de cada bolsa donde tienes algo: Madrid, Londres, Fráncfort, Euronext y Wall Street.' },
    { d: 'grafica', ir: { v: 'mercados', sel: '.merc-busca' }, t: 'Gráfica en cualquier empresa', x: 'Al consultar una empresa que no tienes, como Pfizer, sale su gráfica del último año, semana a semana, y no solo entre qué precios se ha movido.' },
    { d: 'catalogo', ir: { v: 'mercados', sel: '.merc-busca' }, t: 'Más del Euro Stoxx 50', x: 'Al buscar «Euro Stoxx» salen también el fondo indexado de Fidelity (Euro 50 Index), el iShares de reparto, el Xtrackers y el Amundi.' },
    { d: 'movil', t: 'GrowFolio en el iPhone', x: 'En Safari, Compartir > Añadir a pantalla de inicio, y se abre como una app, a pantalla completa. Al entrar desde un iPhone te lo explica, y también está en Ajustes.' },
    { d: 'idioma', ir: { v: 'cartera', sel: '#bIdioma' }, t: 'El idioma, arriba', x: 'La bandera de arriba, junto a Ajustes, cambia entre español e inglés.' },
    { d: 'pregunta', ir: { v: 'cartera', sel: '#bAsesor' }, t: 'Recortar, dentro de Pregúntale', x: 'El botón para recortar un trozo de la pantalla ya no va suelto arriba: está al abrir Pregúntale y junto a donde escribes.' },
    { d: 'logo', t: 'Adiós a la bellota', x: 'Si la pestaña del navegador o el acceso directo seguían con el icono y el nombre de antes, ya salen los de GrowFolio.' },
    { d: 'aviso', ir: { v: 'analisis', sel: '[data-accion="ia-actualizar"]' }, t: 'Cuando Google se satura', x: 'Si Gemini está saturado, GrowIA lo reintenta y pasa a otro modelo gratuito. Si ninguno responde, el análisis se vuelve a intentar solo a los 5, 15 y 30 minutos, y mientras tienes el último.' },
  ] },
  { v: '0.2.0', f: '2026-10-20', h: '05:03', t: 'Tu cartera, ahora en tu cuenta', cosas: [
    { d: 'perfil', ir: { v: 'cartera', sel: '#bAjustes' }, t: 'Cuentas con Google o con correo', x: 'Entras con Google o con tu correo en la web, en Chrome y en la app de Android, que abre la ventanita de Google del propio móvil. Tu cartera se guarda en tu cuenta y la ves igual en el móvil, en el ordenador y en la app.' },
    { d: 'calendario', ir: { v: 'agenda', sel: '.agc-fila' }, t: 'Calendario de lo que viene', x: 'En Más > Calendario. Lo próximo sale como entradas con los días que faltan y lo que te toca a ti: el dividendo en euros, tu posición antes de unos resultados, la Fed y el BCE con la hora de España. Pestañas para verlo todo o solo lo tuyo, el mes plegado en una semana que se despliega y, debajo, lo último de los mercados y de lo que tienes.' },
    { d: 'candado', t: 'Igual de privada', x: 'Se sube ya cifrada con la contraseña de tu cartera, que no sale de tu dispositivo: ni GrowFolio ni Google pueden ver tus cifras. El PIN y la huella siguen funcionando encima de la cuenta.' },
    { d: 'app', t: 'Sincronizada al momento', x: 'Si cambias algo en el móvil, el ordenador lo recibe solo, sin recargar. Sin conexión se guarda en el dispositivo y se sube en cuanto vuelve la red. Si cambias cosas distintas en dos dispositivos a la vez, se juntan; si es lo mismo, te pregunta con cuál quedarte.' },
    { d: 'pestanas', ir: { v: 'cartera', sel: '.navbar [data-mas], .nav [data-ir="agenda"]' }, t: 'Barra del móvil más clara', x: 'Cinco botones: Cartera, Pasos, Expertos, Análisis y Más, que abre el Calendario, Mercados, Fiscalidad y Objetivos (Ajustes, arriba, en la rueda). La pestaña en la que estás lleva una pastilla y, en la app, el móvil vibra un poco al cambiar.' },
    { d: 'gta', t: 'GTA VI, con tu cartera', x: 'El camino desde GTA V (17 de septiembre de 2013) en porcentaje, lo que tienes medido en copias del juego, lo que costó hacer el Adder y cuántos pagaría tu cartera, qué posición ha pagado más copias desde el primer tráiler y música synthwave original de fondo, con su botón de silencio.' },
    { d: 'app', t: 'El widget, como la app', x: 'Lo que más ha movido hoy tu cartera sale en el widget en pastillas de color, igual que en Cartera.' },
    { d: 'pulido', t: 'Más pulida y más rápida', x: 'Negro puro (en pantallas AMOLED apaga los píxeles), tarjetas con algo de relieve, títulos más legibles, pestañas que entran con una animación corta, hojas que se cierran arrastrándolas y un patrimonio que cuenta hasta el valor nuevo en vez de saltar. Cartera se pinta casi el doble de rápido, y vuelve el reparto de Cartera, que desde la 0.1.17 salía cambiado.' },
    { d: 'logo', t: 'Una entrada nueva', x: 'Al abrir GrowFolio se monta el logo y te saluda por tu nombre según la hora: buenos días, buenas tardes o buenas noches. El nombre se pone al crear la cuenta o en tu perfil.' },
    { d: 'tengo', ir: { v: 'cartera', sel: '#bAjustes' }, t: 'Trae tu cartera de antes', x: 'Si ya usabas GrowFolio, al crear la cuenta te ofrece subir esa cartera con la misma contraseña. Y si la usabas en más de un dispositivo, en cada uno te avisa de lo que falte y lo añade; también desde Ajustes > Recuperar tu cartera de antes.' },
    { d: 'opinion', ir: { v: 'cartera', sel: '#bFallo' }, t: 'Avisa de cualquier fallo', x: 'Es una alfa: el bichito dorado de arriba abre el formulario para contar lo que falla, lo que se ve raro o una idea. Llega directo y se arregla en la siguiente.' },
    { d: 'perfil', ir: { v: 'cartera', sel: '.hola-nom' }, t: 'Tu nombre, a tu gusto', x: 'Toca tu nombre en el saludo de Cartera (o en Ajustes) para cambiarlo. Es el mismo en todos tus dispositivos.' },
  ] },
  { v: '0.1.17', f: '2026-10-20', h: '01:06', t: 'Consulta cualquier valor y GTA VI en neón', cosas: [
    { d: 'buscar', ir: { v: 'mercados', sel: '.merc-busca' }, t: 'Busca cualquier fondo o acción', x: 'Mercados ya es una pestaña más. Arriba tiene un buscador para cualquier fondo, acción, cripto o mercado, lo tengas o no: precio, gráfica del año, datos, noticias y un botón para añadirlo a tu cartera. Debajo, las que más han subido y bajado en el día.' },
    { d: 'cifras', ir: { v: 'cartera', sel: '.hero-sub' }, t: 'Hoy y lo ganado, también en euros', x: 'La tabla dice cuánto ha subido o bajado hoy cada posición en euros, con el % debajo, y en pantallas medianas lo que llevas ganado en euros. Arriba, lo que más ha movido hoy tu cartera sale en etiquetas de colores.' },
    { d: 'perfil', ir: { v: 'futuro', sel: 'section[aria-labelledby="hLim"]' }, t: 'Tus límites, con deslizadores', x: 'Acciones sueltas, cripto y oro se reparten en una barra: si al subir uno os pasáis del 100 %, los demás bajan solos. En «Ahora mismo estás» ya puedes marcar varias, por ejemplo si estudias y trabajas.' },
    { d: 'app', t: 'En la app no se pierde nada', x: 'Si guardas en la app sin el token de GitHub, ya no sale el aviso de Android. Se queda en el móvil, manda sobre lo de GitHub si es más nuevo y se sube solo cuando haya token. Al apuntar una compra, la fecha ahora se llama «Cuándo la compraste».' },
    { d: 'tour', ir: { v: 'cartera', sel: '#bAjustes' }, t: 'Novedades que te llevan a cada cosa', x: 'Cada mejora tiene un «Enséñamelo» que te lleva hasta ella, resaltada. Si llevabas días sin entrar, salen todas las versiones que te has perdido, con su día y su hora, y al final está el registro de cambios completo en texto. Ajustes tiene su engranaje y va ordenado en tarjetas, y el tutorial enseña el widget de Android.' },
    { d: 'gta', t: 'El rincón de GTA VI, rehecho', x: 'Ahora es una escena de neón: atardecer, cuadrícula que se mueve, letras que se encienden y cifras que cuentan hacia arriba al aparecer. Según bajas se dibujan las gráficas: tu cartera medida en copias del juego en cada momento de la espera, lo que habría hecho desde el primer tráiler y el camino hasta el 19 de noviembre, que se va llenando. El tráiler de lanzamiento, al final.' },
    { d: 'idioma', ir: { v: 'cartera', sel: '#bAjustes' }, t: 'Mucho más en inglés', x: 'Paso a paso, Expertos, Fiscalidad, la ficha, las ideas y GTA VI ya salen en inglés, también las frases con nombres y cifras dentro («Sell part of Repsol: 98 shares»). Los informes de GrowIA y las noticias siguen en español por ahora.' },
  ] },
  { v: '0.1.16', f: '2026-10-19', h: '23:43', t: 'Compras arregladas y todo más claro', cosas: [
    { d: 'buscar', t: 'Apuntar compras, sin líos', x: 'Buscar «SP500», «sp 500» o «S&P500» ya encuentra el S&P 500. Primero pones cuánto pagaste en total y las participaciones salen solas con el precio de ese día (si cambias la fecha, cambia el precio). Si pones el total donde va el precio, te avisa antes de guardar, y ya no resta del efectivo si no tienes.' },
    { d: 'ficha', t: 'Ficha más limpia', x: 'Arriba, tipo y bróker en una línea, los cuatro botones en una fila en el móvil y la fecha del precio explicada (los fondos tienen un precio al día). Las medias y el RSI van plegados en «Para curiosos» y la gestora sale con su nombre.' },
    { d: 'pregunta', t: 'La IA habla más claro', x: 'GrowIA tiene una regla nueva: nada de jerga sin explicar y empezar por lo que te supone a ti. Se nota en los próximos informes y respuestas.' },
    { d: 'renta', t: 'Hacienda en una frase', x: 'En el Paso a paso, lo de Hacienda sale en una frase y el resto en «Más sobre Hacienda». Las noticias agrupan las fuentes («Yahoo Finance (3)») y las etiquetas «Bueno» y «Malo» ya no se estiran a lo ancho.' },
    { d: 'perfil', t: 'Riesgo y objetivos sin líos', x: 'El riesgo de 1 a 7 dice que 7 es lo más arriesgado y la nota de la IA se llama «Control del riesgo» (5 es lo mejor). En Objetivos ya no salen filas «sin decir» hasta que rellenas tu perfil, y al vender ves cuántas participaciones tienes.' },
  ] },
  { v: '0.1.15', f: '2026-10-19', h: '23:26', t: 'Menos ruido', cosas: [
    { d: 'ajustes', t: 'Ajustes ordenados', x: 'Seguridad (PIN, contraseña y este dispositivo), GrowIA y la app, Ayuda, y lo técnico (copias, archivos y GitHub) plegado en «Avanzado».' },
    { d: 'mercados', t: 'Mercados dice cuánto te toca', x: 'En vez de «te afecta» en todos, cada mercado dice qué parte de tu cartera depende de él. Y tocando la cinta de cotizaciones de arriba vas a Mercados.' },
    { d: 'movil', t: 'Menos iconos arriba en el móvil', x: 'El estado sale en corto («En directo», «Bolsas cerradas») y recortar la pantalla está dentro de Pregúntale. En Próximas fechas, las aportaciones del mismo día van en una sola fila.' },
    { d: 'jerga', t: 'Las mismas palabras en todas partes', x: '«Acciones» en vez de apuestas, «GrowIA» y «Pregúntale» para la IA, «bolsa de Madrid» o «fondo de Irlanda» al lado de cada cosa y Londres en libras, no en peniques. En el radar del móvil, solo lo importante.' },
  ] },
  { v: '0.1.14', f: '2026-10-19', h: '23:19', t: 'Más claro', cosas: [
    { d: 'cifras', t: 'Ideas con cifras de verdad', x: 'Antes salía lo que daría cada idea «al año» aunque su plazo fuera de 3 meses, y aparecían cosas como +110 %. Ahora ves lo que te quedarías en su plazo real, ya restados los impuestos.' },
    { d: 'hecho', t: 'Marcar un paso como hecho', x: 'Cada paso tiene su botón «Marcar como hecho» y lo hecho se queda tachado. Los contadores de arriba cuentan lo mismo que las listas.' },
    { d: 'grafica', t: 'Cartera más fácil de leer', x: 'La gráfica dice que es cómo se habría movido lo que tienes hoy; lo tuyo de verdad es «ganado desde que compraste». Los botones se llaman igual en todas partes: «Compra o venta» y «Lo que ya tenía».' },
    { d: 'jerga', t: 'Menos jerga y algún arreglo', x: 'Comisión en vez de TER, puntos en vez de pp, «puede subir» en vez de recorrido. Fiscalidad sin ventas te lo dice en una frase. En el móvil, Rentabilidad ya no descuadra la pantalla, y «coinciden» solo sale cuando la IA y los números dicen lo mismo.' },
  ] },
  { v: '0.1.13', f: '2026-10-19', h: '23:04', t: 'PIN y huella', cosas: [
    { d: 'pin', t: 'Entra con PIN o con la huella', x: 'En Ajustes, Bloqueo con PIN o huella. GrowFolio se abre sin escribir la contraseña y, una vez cada 72 horas, te pide el PIN de 4 cifras o la huella. Con cinco PIN mal seguidos vuelve a pedir la contraseña.' },
    { d: 'candado', t: 'Bloquear al momento', x: 'Con el PIN puesto, el botón Bloquear de Ajustes cierra GrowFolio y pide el PIN o la huella para volver. En la app de Android, la huella llega con la versión nueva de la app: te avisa al abrirla.' },
  ] },
  { v: '0.1.12', f: '2026-10-19', h: '22:57', t: 'Menos scroll y GTA VI', cosas: [
    { d: 'gta', t: 'Cuenta atrás para GTA VI', x: 'Al lado de tu patrimonio: los días que faltan, cuántos GTA VI vale tu cartera, en qué año podrías pagar el juego entero, el tráiler de lanzamiento y lo que pudo costar hacerlo.' },
    { d: 'mercados', t: 'Mercados, más fácil de leer', x: 'Cada mercado en una fila con su precio, lo de hoy y una gráfica pequeña; tócalo para ver qué es y qué significa para ti. Seis noticias a la vista y el resto, plegadas.' },
    { d: 'movil', t: 'Menos scroll en el móvil', x: 'Las explicaciones largas se pliegan en «Más detalles», las ideas de compra salen en corto hasta que las abres y el radar enseña diez filas. Mercados mide la mitad que antes e Ideas, menos de la mitad.' },
    { d: 'idioma', t: 'GrowFolio en inglés, en pruebas', x: 'En Ajustes, Idioma, con la bandera de cada uno, y también en la presentación y al entrar. Está a medias: botones, pestañas y formularios ya salen en inglés, pero las noticias, los informes de la IA y algunos textos siguen en español.' },
  ] },
  { v: '0.1.11', f: '2026-10-19', h: '21:33', t: 'GrowFolio', cosas: [
    { d: 'logo', t: 'Ahora se llama GrowFolio', x: 'Grow (crecer) y portfolio (cartera): tu cartera creciendo. Logo nuevo en la web y en la app, y la IA pasa a llamarse GrowIA (por dentro sigue usando Gemini, de Google).' },
    { d: 'intro', t: 'Una presentación al empezar', x: 'La primera vez que abres la web o la app, cinco diapositivas con lo que puedes hacer y, al final, el botón para crear tu cartera o entrar. Desde la pantalla de entrar se puede volver a ver.' },
    { d: 'tour', t: 'El tutorial, siempre a mano', x: 'Al final de cada pestaña y arriba del todo en Ajustes, aunque te lo saltaras al principio.' },
    { d: 'opinion', t: 'Tu opinión, desde la app', x: 'Cuenta qué se ve mal, qué falla o una idea, y en qué pestaña. Botón al final de cada pestaña y en Ajustes.' },
  ] },
  { v: '0.1.10', f: '2026-10-19', h: '21:18', t: 'A tu medida', cosas: [
    { d: 'perfil', t: 'Objetivos: tu perfil y tus metas', x: 'Tu edad, en qué andas, cuándo necesitas el dinero, cuánto riesgo aguantas, tus límites y tus metas con cifra y fecha. La IA, las ideas y el Paso a paso se ajustan a ti.' },
    { d: 'pregunta', t: 'La IA te pregunta', x: 'Cuando le falta algo de ti para acertar, te lo pregunta. Contestas con un toque y rehace sus consejos.' },
    { d: 'pasos', t: 'Paso a paso más claro', x: 'Separa lo que tienes que hacer tú, las fechas que vigilar y lo que va solo. Cada compra o venta dice lo que supone en la renta y qué evitar por Hacienda.' },
    { d: 'renta', t: 'Guía de la renta', x: 'En Fiscalidad: los pasos de la declaración, en qué casilla va cada cosa y tus ventas del año.' },
    { d: 'mundo', t: 'Noticias de todo el mundo', x: 'El informe de GrowIA repasa EEUU, Europa, España, Asia y emergentes, más tipos, divisas, materias primas y cripto, y dice qué supone cada cosa para tu cartera. En Mercados, los datos macro de un vistazo.' },
    { d: 'json', t: 'Tu cartera desde un archivo', x: 'Un JSON sencillo con el ISIN o el ticker de cada cosa, cuántas tienes y lo que pagaste: GrowFolio encuentra cada valor sola. Hay un ejemplo para descargar en Ajustes, Copias.' },
    { d: 'catalogo', t: 'Fondos que no tenían precio', x: 'El Fidelity S&P 500, True Value, Xetra-Gold y los ETF del DAX, Euro Stoxx 50 y LifeStrategy 80 % ya tienen precio diario.' },
    { d: 'app', t: 'El aviso de la app, nada más abrirla', x: 'Si hay versión nueva de la app, te lo dice al abrirla y se instala con un toque (desde la 0.1.10; la primera vez se baja con Chrome).' },
  ] },
  { v: '0.1.9', f: '2026-10-19', h: '20:28', t: 'Meter lo que tienes, sin líos', cosas: [
    { d: 'buscar', t: 'Un buscador que lo encuentra todo', x: 'Escribe el nombre, el ticker (VWCE, AAPL) o el ISIN: salen tus valores, unos 110 fondos y ETF y las ~800 empresas del radar, cada uno con su precio.' },
    { d: 'capturas', t: 'Importar desde capturas', x: 'Haz capturas de MyInvestor, Trade Republic o Bitvavo (o sube el PDF) y la IA lee qué tienes, cuántas y lo que pagaste. Lo revisas y se guarda.' },
    { d: 'tengo', t: 'Compra, venta o "ya la tenía"', x: 'Tres botones arriba del formulario. "Ya la tenía" mete lo que compraste antes de usar GrowFolio, con su fecha, sin tocar el efectivo.' },
    { d: 'catalogo', t: 'Una base de datos común de fondos', x: 'Cada fondo y ETF con su clase y su ISIN exactos y el precio de cada día, para que dos fondos que se llaman igual no se confundan.' },
    { d: 'aviso', t: 'Aviso si el fondo no cuadra', x: 'Si lo que pagaste no encaja con el precio del fondo ese día, GrowFolio te dice cuál es el tuyo y lo cambias con un toque.' },
    { d: 'tour', t: 'Un tour por la app', x: 'La primera vez te enseña cada pestaña. Lo puedes repetir cuando quieras desde Ajustes.' },
    { d: 'app', t: 'La app se actualiza sola', x: 'Cuando haya versión nueva de la app de Android sale un aviso con un botón que la descarga e instala encima.' },
  ] },
  { v: '0.1.8', f: '2026-10-19', h: '19:50', t: 'Pestañas más claras', cosas: [
    { d: 'pestanas', t: 'Paso a paso y Fiscalidad, cada una en su pestaña', x: 'El Plan está dentro de Cartera y Futuro va la última.' },
    { d: 'mercados', t: 'Mercados aparte, con qué te implica', x: 'Cada índice, bono, divisa o materia prima explica qué significa que suba o baje y a qué parte de tu cartera le afecta.' },
    { d: 'grafica', t: 'Gráfica de 1 día y 1 semana', x: 'Con el precio cada media hora.' },
    { d: 'desde', t: 'Ganancia desde que compraste', x: 'En cada posición: a cuánto compraste, cuánto vale ahora, lo ganado y lo que sale al año.' },
  ] },
  { v: '0.1.7', f: '2026-10-19', h: '12:26', t: 'Cada uno con su cartera', cosas: [
    { d: 'perfil', t: 'Tu cartera en tu móvil', x: 'Guardada y cifrada en tu dispositivo, sin cuenta de GitHub. La IA te hace recomendaciones a ti.' },
  ] },
  { v: '0.1.6', f: '2026-10-19', h: '12:06', t: 'Reglas más flexibles e IA rápida' },
  { v: '0.1.5', f: '2026-10-18', h: '22:14', t: 'App de Android con widget' },
  { v: '0.1.4', f: '2026-10-18', h: '18:30', t: 'Paso a paso, Fiscalidad y recortar la pantalla para preguntar a la IA' },
  { v: '0.1.3', f: '2026-10-18', h: '11:52', t: 'Asesor con Gemini e informe de prensa cada dos horas' },
  { v: '0.1.2', f: '2026-10-17', h: '16:51', t: 'Expertos, Mercados, Futuro y el radar de ideas' },
  { v: '0.1.1', f: '2026-10-17', h: '13:21', t: 'Primera versión: cartera cifrada con precios automáticos' },
];
// 0.2.3 < 0.2.3b < 0.2.4: la letra es una corrección de esa versión
const cmpVer = (a, b) => { const p = (v) => { const m = String(v || '0').match(/^(\d+)(?:\.(\d+))?(?:\.(\d+))?([a-z]*)/) || []; return [+m[1] || 0, +m[2] || 0, +m[3] || 0, m[4] || '']; }; const x = p(a), y = p(b); for (let i = 0; i < 3; i++) { const d = x[i] - y[i]; if (d) return d; } return x[3] < y[3] ? -1 : x[3] > y[3] ? 1 : 0; };
// día y hora de publicación de cada versión (la hora, desde la 0.1.17; las de antes salen del historial de GitHub)
const fechaNov = (f, h) => { const d = deIso(f); return L(`${d.getDate()} ${MESES[d.getMonth()]} ${d.getFullYear()}${h ? `, ${h}` : ''}`, `${MESES_EN[d.getMonth()].slice(0, 3)} ${d.getDate()}, ${d.getFullYear()}${h ? `, ${h}` : ''}`); };

/* un mundo diminuto para los dibujos (116 × 51): los países que importan sueltos, para pintarlos de un color, y el resto
   junto (sale de Natural Earth 1:110 millones, simplificado al máximo) */
const MUNDO_DIB = {"CA":"M23,11L22,9L20,7L23,4L27,3L30,4L34,4L35,3L36,5L33,7L33,8L37,8L38,6L41,7L42,10L39,10L38,12L38,11L33,14L34,12L31,11ZM39,3L42,5L41,6L38,5L40,4L36,3ZM33,3L33,4L30,4L30,3ZM38,0L45,0L39,2Z","US":"M23,11L31,11L34,12L33,14L38,11L38,12L32,18L28,18L27,20L25,17L22,17L21,15ZM23,4L20,7L22,9L19,7L15,8L15,5L20,3Z","ID":"M104,30L104,33L102,30ZM96,28L96,31L94,29ZM92,30L91,31L89,27Z","AR":"M40,41L40,42L39,49L37,48L37,38L38,38L41,39Z","RU":"M13,4L13,4L15,5L12,5L12,5L13,4ZM104,5L104,5L104,7L102,7L103,10L101,9L101,7L96,7L95,9L98,11L97,13L97,13L97,13L93,9L91,11L86,10L83,11L83,11L79,9L72,10L72,12L72,14L72,14L70,13L69,12L67,10L66,8L65,8L66,7L65,7L65,4L66,4L68,5L67,5L71,3L78,2L83,2L84,2L98,4L103,4L104,5Z","NO":"M66,4L65,4L63,4L61,7L59,6L63,4Z","ZA":"M63,40L64,39L67,38L68,38L68,39L68,39L68,39L67,42L64,43ZM67,40L67,40L67,40Z","MX":"M22,17L25,17L27,20L28,23L30,22L29,23L28,24L25,22Z","BR":"M42,42L40,41L41,39L39,37L39,36L35,33L35,31L36,29L38,27L40,29L40,28L41,28L42,29L47,31L45,38L43,38Z","FR":"M60,11L60,11L60,12L60,13L59,13L57,13L57,11L59,10L60,11Z","IN":"M89,19L88,21L86,21L84,23L83,26L81,21L80,20L82,16L83,18L86,19L86,19L87,19Z","SE":"M61,7L63,4L64,5L62,9Z","PL":"M65,9L65,10L64,11L63,11L62,10L62,9L63,9L64,9Z","DE":"M62,9L62,10L62,11L61,11L60,11L60,11L60,10L60,10L60,9L60,9L61,9Z","TR":"M72,15L71,15L69,16L66,14L70,14L71,14L71,14Z","ES":"M56,15L55,14L57,13L59,13Z","AU":"M97,42L94,43L94,39L101,34L103,36L104,33L106,39L104,44L101,44L99,41Z","CN":"M82,13L83,11L83,11L87,13L89,14L92,12L91,11L93,9L97,13L95,14L94,15L96,18L95,21L92,21L91,21L90,21L89,19L87,19L86,19L86,19L83,18L82,16L81,15L81,15L80,14Z","IT":"M61,12L62,12L62,12L63,14L60,13L60,12Z","FI":"M65,4L65,7L64,5L63,4Z","SA":"M69,18L70,17L73,18L73,19L74,20L74,20L74,20L76,21L75,22L72,23Z","_":"M69,30L71,31L71,33L69,34L69,33L68,33L68,31L68,30L68,30ZM83,11L82,13L79,13L74,12L75,14L74,14L72,12L72,10L79,9ZM75,14L74,12L79,13L79,14L79,15L78,15ZM104,30L106,33L104,33ZM36,36L37,38L37,48L39,49L37,49L36,43L35,36ZM68,31L68,33L66,33L62,32L62,32L62,31L64,28L67,27L68,28L68,30L67,30ZM72,30L72,28L74,26L74,25L74,27ZM71,31L69,30L69,28L69,27L72,28L72,30ZM66,26L65,25L66,22L66,21L70,21L70,23L70,24L69,26ZM66,22L65,25L63,27L63,25L63,21ZM48,0L55,0L54,1L53,4L48,5L45,7L44,2L42,1ZM35,33L39,36L39,37L38,38L37,38L36,36ZM35,31L35,33L36,36L35,36L33,35L32,31L33,29ZM36,29L35,31L33,29L32,29L33,27L33,26L35,25ZM38,27L36,29L35,25L39,26ZM40,29L38,27L39,26L39,27ZM68,38L67,38L66,36L68,35ZM67,38L64,39L66,36L66,36ZM64,39L63,40L62,36L65,36L66,36ZM53,24L53,23L54,24L54,25L54,25L53,25L53,24ZM54,25L54,24L56,24L56,20L59,22L58,24L56,25L55,26ZM53,21L55,19L56,20L56,24L54,24L53,23ZM63,21L63,25L63,25L59,25L59,25L58,24L59,22L62,20ZM59,27L59,25L63,25L61,28ZM63,25L63,27L63,29L62,29L62,29L61,28L61,28L63,25ZM58,25L58,27L57,27L57,26ZM55,26L56,25L57,26L57,27L55,28L55,26ZM54,25L54,25L55,26L55,26L55,26L54,26L53,25ZM56,25L58,24L59,25L58,25L58,25L57,26ZM67,27L64,28L63,29L63,27L65,25L66,26ZM64,28L62,31L62,31L62,31L62,29L63,29ZM68,33L69,33L69,35L68,35L66,36L66,36L65,36L66,33ZM69,34L71,33L68,39L68,39L68,39L68,38L68,35L69,35ZM62,32L66,33L65,36L62,36ZM74,34L73,39L72,35ZM55,19L55,19L57,16L61,15L61,18L62,20L59,22L56,20ZM70,17L70,17L71,15L72,15L73,18L73,18L73,18ZM76,21L76,20L77,21L75,23L75,22ZM92,24L91,25L91,27L91,27L90,26L90,22ZM93,24L92,24L90,22L90,21L91,21ZM90,22L90,26L88,22L88,21L89,19L90,21ZM92,25L93,24L91,21L92,21L93,25ZM83,11L86,10L91,11L92,12L89,14L87,13ZM82,16L80,20L77,20L77,18L79,18L81,15ZM78,15L79,15L81,15L81,15L79,18L77,18L77,16ZM79,13L82,13L80,14L79,14ZM74,14L75,14L78,15L77,16L74,15ZM73,18L72,15L71,14L72,15L72,15L73,15L74,15L77,16L77,18L77,20ZM69,17L69,17L69,16L69,16L71,15L70,17ZM66,8L67,10L65,10L65,9L65,8ZM67,10L69,12L68,12L68,12L67,12L66,12L66,11L65,11L64,11L64,11L65,10ZM66,12L67,12L66,13L65,13L64,12L65,11L66,11ZM70,24L70,23L72,25L72,25ZM39,37L41,39L38,38ZM75,22L75,23L72,25L72,23ZM57,16L55,19L53,21L56,16ZM70,21L66,21L66,17L69,18L69,18ZM66,21L66,22L63,21L62,20L61,18L62,17L66,17ZM74,26L72,28L69,27L69,26L70,24L72,25L72,25ZM69,30L68,30L68,30L68,28L69,28ZM68,28L67,27L66,26L69,26L69,27L69,28Z"};
const mundoDib = (col) => Object.entries(MUNDO_DIB).map(([k, d]) => `<path class="${(k !== '_' && col[k]) || 'mm'}" d="${d}"/>`).join('');
const PILDORA_DIB = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="15" rx="7.5" fill="#0D0C0A" stroke="rgba(247,242,232,.14)" stroke-width="1"/>`;
/* un dibujo pequeño por cada mejora (120 × 80, con los colores de la web) */
const DIBUJOS = {
  // 0.9: un dibujo propio para cada novedad del rediseño
  // Hoy, con cuatro gráficas: las cuatro pestañas (una elegida) y la línea debajo
  hoy4: '<rect class="fA" x="6" y="9" width="24" height="10" rx="5"/><rect class="fa" x="34" y="9" width="24" height="10" rx="5"/><rect class="fa" x="62" y="9" width="24" height="10" rx="5"/><rect class="fa" x="90" y="9" width="24" height="10" rx="5"/><path class="a" d="M8 62C22 58 30 44 44 46S62 58 76 40 100 30 112 26"/><circle class="fA" cx="112" cy="26" r="3"/><path class="m" d="M8 71h104"/>',
  // lo del día: la tarjeta con el día, la frase y lo que sube
  hoydia: '<rect class="fp" x="8" y="10" width="104" height="60" rx="10"/><rect class="fa" x="16" y="18" width="22" height="22" rx="6"/><text class="ta" x="20.5" y="33.5" style="font-size:11px" data-no-trad>15</text><path class="l" d="M46 24h46"/><path class="m" d="M46 34h32"/><path class="m" d="M16 52h56M16 61h40"/><path class="u" d="M86 62l8-10 6 5 8-9"/>',
  // la prueba de estrés: cuatro crisis, cada una con lo que caería
  estres: '<path class="m" d="M8 14h104" stroke-dasharray="3 4"/><rect class="fdn" x="14" y="14" width="16" height="44" rx="3"/><rect class="fdn" x="38" y="14" width="16" height="54" rx="3"/><rect class="fdn" x="62" y="14" width="16" height="32" rx="3"/><rect class="fdn" x="86" y="14" width="16" height="20" rx="3"/><path class="d" d="M14 58h16M38 68h16M62 46h16M86 34h16"/>',
  // tu semana y tus cobros: los siete días (hoy, marcado) y dos cobros
  semana: [0, 1, 2, 3, 4, 5, 6].map((i) => `<rect class="${i === 2 ? 'fA' : 'fa'}" x="${8 + i * 15}" y="12" width="12" height="16" rx="4"/>`).join('')
    + '<circle class="fa" cx="15" cy="45" r="6"/><path class="l" d="M27 45h36"/><path class="u" d="M92 45h16M100 37v16"/><circle class="fa" cx="15" cy="64" r="6"/><path class="m" d="M27 64h28"/><path class="u" d="M92 64h16M100 56v16"/>',
  // el efecto divisa: el dólar y el euro, y lo que va de uno a otro
  divisa: '<circle class="fa" cx="36" cy="40" r="20"/><circle class="a" cx="36" cy="40" r="20"/><text class="ta" x="30.5" y="46" style="font-size:17px" data-no-trad>$</text><circle class="fp" cx="84" cy="40" r="20"/><circle class="l" cx="84" cy="40" r="20"/><text x="78.5" y="46" style="font-size:17px" data-no-trad>€</text><path class="a" d="M50 18c7-6 13-6 20 0M66 18h5v-5"/><path class="m" d="M70 62c-7 6-13 6-20 0M54 62h-5v5"/>',
  // el reparto, de un vistazo: el anillo y su lista
  anillo: '<g transform="rotate(-90 38 40)" stroke-linecap="butt"><circle class="a" cx="38" cy="40" r="23" stroke-width="10" stroke-dasharray="92 52.5"/><circle class="l" cx="38" cy="40" r="23" stroke-width="10" stroke-dasharray="27 117.5" stroke-dashoffset="-95"/><circle class="u" cx="38" cy="40" r="23" stroke-width="10" stroke-dasharray="19.5 125" stroke-dashoffset="-125"/></g><circle class="fA" cx="78" cy="26" r="3"/><path class="l" d="M86 26h24"/><circle class="fp" cx="78" cy="40" r="3"/><path class="m" d="M86 40h18"/><circle class="fa" cx="78" cy="54" r="3"/><path class="m" d="M86 54h21"/>',
  // el menú del ordenador: la barra con nombres a la izquierda y la página al lado
  menu: '<rect class="fp" x="6" y="8" width="108" height="64" rx="9"/><rect class="fa" x="6" y="8" width="36" height="64" rx="9"/><rect class="fA" x="10" y="24" width="3" height="9" rx="1.5"/><path class="a" d="M18 28.5h16"/><path class="l" d="M18 17h12M18 40h14M18 51h17M18 62h10"/><path class="l" d="M52 20h30"/><path class="m" d="M52 30h50"/><rect class="fa" x="52" y="40" width="24" height="22" rx="5"/><rect class="fa" x="82" y="40" width="24" height="22" rx="5"/>',
  // los tres acabados: con vetas, híbrido (fondo liso y tarjetas) y liso (sin cajas)
  acabados: '<rect class="fp" x="6" y="12" width="32" height="56" rx="6"/><path class="m" d="M8 32c8-6 12 4 28-4M8 58c10-4 14 6 28 0"/><rect class="fa" x="11" y="19" width="22" height="14" rx="4"/><rect class="fa" x="11" y="42" width="22" height="14" rx="4"/><rect class="fp" x="44" y="12" width="32" height="56" rx="6"/><rect class="fA" x="49" y="19" width="22" height="14" rx="4"/><rect class="fa" x="49" y="42" width="22" height="14" rx="4"/><rect class="l" x="82" y="12" width="32" height="56" rx="6"/><path class="l" d="M88 23h20M88 30h13"/><path class="m" d="M88 40h20"/><path class="l" d="M88 49h20M88 56h12"/>',
  // la moneda de Hoy, con canto
  moneda: '<circle class="fa" cx="52" cy="40" r="26"/><circle class="a" cx="52" cy="40" r="26"/><path class="a" d="M60 15.2C76 17 88 27 88 40S76 63 60 64.8"/><path class="l" d="M69 21.5h5M74 30h5M76 40h5M74 50h5M69 58.5h5"/><circle class="a" cx="52" cy="40" r="11"/><path class="a" d="M52 23v34"/><path class="u" d="M104 14v10M99 19h10"/>',
  // 0.8.6: un dibujo propio para cada novedad (Carlos, 10 nov: «hacen falta bastantes nuevos logos, no reciclar siempre los mismos»)
  // la Lista de seguimiento: tres filas con su logo, su gráfica del mes y el tono de su noticia (▲ buena, ▼ mala, ● neutra)
  lista: '<path class="m" d="M6 29h108M6 51h108"/>'
    + '<circle class="fa" cx="14" cy="18" r="6"/><path class="l" d="M25 15h26"/><path class="m" d="M25 21h16"/><path class="u" d="M58 22l6-4 5 2 6-7 6 2"/><rect class="fa" x="90" y="11" width="24" height="14" rx="7"/><path class="u" d="M97 21l3-4 3 4"/><path class="u" d="M106 19h3"/>'
    + '<circle class="fa" cx="14" cy="40" r="6"/><path class="l" d="M25 37h22"/><path class="m" d="M25 43h18"/><path class="d" d="M58 35l6 3 5-2 6 7 6-1"/><rect class="fdn" x="90" y="33" width="24" height="14" rx="7"/><path class="d" d="M97 38l3 4 3-4"/><path class="d" d="M106 40h3"/>'
    + '<circle class="fa" cx="14" cy="62" r="6"/><path class="l" d="M25 59h28"/><path class="m" d="M25 65h14"/><path class="l" d="M58 63l6-2 5 1 6-2 6 1"/><rect class="fp" x="90" y="55" width="24" height="14" rx="7"/><circle class="fA" cx="99" cy="62" r="2.2"/><path class="m" d="M105 62h4"/>',
  // Frente a un indexado: tu cartera (oro) y el mismo dinero en el indexado (discontinua) y, debajo, la diferencia en el tiempo
  frente: '<path class="l" d="M8 40C30 36 50 30 70 22S100 12 112 9" stroke-dasharray="3 4"/><path class="a" d="M8 42C28 38 46 35 68 26S98 18 112 16"/><circle class="l" cx="112" cy="9" r="2.4"/><circle class="fA" cx="112" cy="16" r="3"/><path class="m" d="M8 63h104"/>'
    + [-3, -5, -2, 3, 5, 7, 4, -2, -5, -7, -4].map((h, k) => `<path class="${h > 0 ? 'u' : 'd'}" d="M${13 + k * 9.4} 63v${-h}" stroke-width="4.2"/>`).join(''),
  // Entiende tu cartera: un libro abierto con la lección marcada y los cinco capítulos, tres leídos
  entiende: '<path class="l" d="M48 18C38 12 22 12 10 16V66C22 62 38 62 48 68Z"/><path class="l" d="M48 18C58 12 74 12 86 16V66C74 62 58 62 48 68Z"/><path class="m" d="M17 27h22M17 35h24M17 43h18M17 51h22"/><path class="a" d="M55 27h24"/><path class="m" d="M55 35h20M55 43h24M55 51h16"/>'
    + [1, 1, 1, 0, 0].map((x, k) => `<circle class="${x ? 'fA' : 'fp'}" cx="104" cy="${14 + k * 13}" r="4.5"/>`).join(''),
  // Tu año en Toisón: las tarjetas apiladas, la de delante con el año y lo aportado mes a mes, y compartir
  tuano: '<rect class="fp" x="30" y="6" width="62" height="58" rx="8" transform="rotate(-7 61 35)"/><rect class="fa" x="26" y="9" width="64" height="60" rx="8" transform="rotate(5 58 39)"/><rect class="fp" x="20" y="12" width="68" height="62" rx="9"/><rect class="l" x="20" y="12" width="68" height="62" rx="9"/><text class="ta" x="29" y="34" style="font-size:15px" data-no-trad>2026</text>'
    + [6, 9, 8, 12, 15, 18].map((h, k) => `<rect class="fA" x="${29 + k * 9}" y="${66 - h}" width="5.5" height="${h}" rx="1.5"/>`).join('')
    + '<path class="a" d="M104 46V30M98 36l6-6 6 6"/><path class="a" d="M97 44v10h14V44"/>',
  // el modo discreto: las cantidades tapadas, los porcentajes a la vista y el ojo tachado
  discreto: '<rect class="fp" x="8" y="10" width="104" height="60" rx="10"/><text class="ta" x="18" y="37" style="font-size:16px" data-no-trad>•••• €</text><text class="tu" x="18" y="57" style="font-size:11px" data-no-trad>+4,2 %</text><path class="a" d="M82 40c6-8 22-8 28 0-6 8-22 8-28 0z"/><circle class="a" cx="96" cy="40" r="4"/><path class="a" d="M84 54l24-28"/>',
  // 0.8: el símbolo de Toisón (con getter: sus trazos se definen más abajo, en 49-avisos-y-ajustes.js)
  get toison() { return `<g class="simb-ts" transform="translate(60 41) scale(.4)"><path class="s-o" d="${TS_O_D}"/><path class="s-t" d="${TS_T_D}"/></g>`; },
  // 0.7: la ficha con sus factores (bueno, malo, neutro), los titulares marcados, GrowIA con su cupo y el banco de cada noche
  fichas: '<rect class="fp" x="8" y="6" width="104" height="66" rx="9"/><path class="u" d="M15 18.5l4-5 4 5"/><path class="l" d="M29 16h44"/><rect class="fA" x="80" y="12" width="24" height="8" rx="4"/><path class="d" d="M15 24.5l4 5 4-5"/><path class="m" d="M29 27h56"/><path class="u" d="M15 40.5l4-5 4 5"/><path class="m" d="M29 38h38"/><circle class="fa" cx="19" cy="49" r="3"/><path class="m" d="M29 49h50"/><path class="d" d="M15 57.5l4 5 4-5"/><path class="m" d="M29 60h32"/>',
  marcas: '<path class="l" d="M10 12h80M10 19h56"/><rect class="fa" x="10" y="25" width="30" height="9" rx="4.5"/><path class="u" d="M14 31.5l3-4 3 4"/><path class="a" d="M24 29.5h12"/><path class="m" d="M10 46h72M10 53h48"/><rect class="fp" x="10" y="59" width="30" height="9" rx="4.5"/><path class="d" d="M14 61.5l3 4 3-4"/><path class="m" d="M24 63.5h12"/><path class="a" d="M106 66V14M100 20l6-6 6 6"/>',
  growiafiable: '<path class="l" d="M14 8h56a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8H36l-10 8v-8H14a8 8 0 0 1-8-8V16a8 8 0 0 1 8-8z"/><path class="m" d="M16 20h44M16 28h32M16 36h38"/><circle class="a" cx="97" cy="26" r="9"/><path class="a" d="M103.5 32.5l7 7"/><text class="ta" x="94" y="29.5">1</text><rect class="fp" x="8" y="62" width="104" height="8" rx="4"/><rect class="fA" x="8" y="62" width="34" height="8" rx="4"/>',
  inicio07: '<rect class="fp" x="6" y="8" width="70" height="46" rx="6"/><rect class="fA" x="10" y="12" width="30" height="38" rx="3"/><rect class="fa" x="42" y="12" width="30" height="18" rx="3"/><rect class="fa" x="42" y="32" width="30" height="18" rx="3"/><rect class="fp" x="80" y="8" width="34" height="46" rx="6"/><path class="m" d="M85 18h24M85 28h20M85 38h22M85 48h16"/><rect class="fa" x="6" y="60" width="50" height="14" rx="5"/><rect class="fa" x="62" y="60" width="52" height="14" rx="5"/><rect class="fA" x="9" y="63" width="8" height="8" rx="2"/><rect class="fA" x="65" y="63" width="8" height="8" rx="2"/><path class="l" d="M21 67h28M77 67h30"/>',
  banco: '<path class="a" d="M101 6a12 12 0 1 0 13 16 9 9 0 0 1-13-16z"/><path class="u" d="M10 20l3 3 6-6"/><path class="l" d="M27 20h42"/><path class="u" d="M10 35l3 3 6-6"/><path class="l" d="M27 35h50"/><path class="u" d="M10 50l3 3 6-6"/><path class="l" d="M27 50h36"/><path class="d" d="M11 62l6 6M17 62l-6 6"/><path class="m" d="M27 65h46"/>',
  // 0.6: lo que se baja al abrir y lo que llega después (los trozos), el cronómetro de la entrada corta y las pruebas en tres pantallas
  partes: '<rect class="l" x="6" y="14" width="40" height="52" rx="7"/><path class="m" d="M14 26h24M14 34h18M14 42h22M14 50h14"/><path class="a" d="M52 40h10M58 35l5 5-5 5"/><rect class="fA" x="70" y="14" width="13" height="13" rx="3"/><rect class="fa" x="86" y="14" width="13" height="13" rx="3"/><rect class="fa" x="102" y="14" width="13" height="13" rx="3"/><rect class="fa" x="70" y="33" width="13" height="13" rx="3"/><rect class="fA" x="86" y="33" width="13" height="13" rx="3"/><rect class="fa" x="102" y="33" width="13" height="13" rx="3"/><rect class="fa" x="70" y="52" width="13" height="13" rx="3"/><rect class="fa" x="86" y="52" width="13" height="13" rx="3"/><rect class="fA" x="102" y="52" width="13" height="13" rx="3"/>',
  trozos: '<rect class="fp" x="8" y="10" width="58" height="60" rx="9"/><path class="l" d="M18 24h36M18 34h28M18 44h32"/><rect class="fA" x="18" y="54" width="22" height="7" rx="3.5"/><rect class="fa" x="78" y="10" width="34" height="16" rx="5"/><rect class="fa" x="78" y="32" width="34" height="16" rx="5"/><rect class="fa" x="78" y="54" width="34" height="16" rx="5"/><path class="a" d="M70 18h4M70 40h4M70 62h4"/>',
  entrada: '<circle class="l" cx="56" cy="44" r="26"/><path class="l" d="M50 12h12M56 12v6"/><path class="a" d="M56 18A26 26 0 0 1 78.5 31"/><path class="a" d="M56 44l9-15"/><circle class="fA" cx="56" cy="44" r="3"/><rect class="fA" x="88" y="36" width="26" height="15" rx="7.5"/><text class="tn" x="94" y="46.5">1 s</text>',
  pruebas: '<rect class="l" x="8" y="22" width="20" height="38" rx="4"/><rect class="l" x="34" y="16" width="26" height="48" rx="5"/><rect class="l" x="66" y="16" width="48" height="32" rx="4"/><path class="l" d="M82 58h16M90 48v10"/><path class="u" d="M12.5 41l3 3 6-6"/><path class="u" d="M40 40l4 4 8-8"/><path class="u" d="M83 32l4 4 8-8"/>',
  // 0.5: el código de recuperación (seis grupos, uno marcado), la copia de seguridad (un archivo cerrado que baja) y los dos modos
  codigo: '<rect class="fp" x="8" y="12" width="104" height="50" rx="9"/><rect class="fa" x="15" y="20" width="27" height="14" rx="4"/><rect class="fa" x="46" y="20" width="27" height="14" rx="4"/><rect class="fA" x="77" y="20" width="27" height="14" rx="4"/><rect class="fa" x="15" y="40" width="27" height="14" rx="4"/><rect class="fa" x="46" y="40" width="27" height="14" rx="4"/><rect class="fa" x="77" y="40" width="27" height="14" rx="4"/><text class="ta" x="18.5" y="30.2" style="font-size:8px" data-no-trad>K7QM</text><text class="ta" x="49.5" y="30.2" style="font-size:8px" data-no-trad>X2HP</text><text class="tn" x="80.5" y="30.2" style="font-size:8px" data-no-trad>9RWT</text><text class="ta" x="18.5" y="50.2" style="font-size:8px" data-no-trad>BN4E</text><text class="ta" x="49.5" y="50.2" style="font-size:8px" data-no-trad>Z8LC</text><text class="ta" x="80.5" y="50.2" style="font-size:8px" data-no-trad>F3YD</text><circle class="a" cx="22" cy="71" r="4"/><path class="a" d="M26 71h14M35 71v3.5M39 71v3"/>',
  copia: '<path class="l" d="M30 8h36l14 14v44a5 5 0 0 1-5 5H30a5 5 0 0 1-5-5V13a5 5 0 0 1 5-5z"/><path class="m" d="M66 8v14h14"/><rect class="fa" x="40" y="34" width="20" height="16" rx="4"/><path class="a" d="M44 34v-4a6 6 0 0 1 12 0v4"/><circle class="fA" cx="50" cy="42" r="2.2"/><path class="a" d="M98 30v26M90 48l8 8 8-8"/><path class="l" d="M88 66h20"/>',
  fundador: '<rect class="fp" x="5" y="24" width="110" height="30" rx="15"/><rect class="fA" x="9" y="28" width="58" height="22" rx="11"/><text class="tn" x="18" y="42.5" style="font-size:9px">Fundador</text><text class="tm" x="76" y="42.5" style="font-size:9px">Estándar</text><path class="a" d="M38 6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
  dosequipos: '<rect class="l" x="14" y="12" width="30" height="54" rx="6"/><path class="m" d="M24 59h10"/><rect class="l" x="58" y="16" width="50" height="34" rx="4"/><path class="l" d="M52 58h62"/><circle class="fa" cx="29" cy="34" r="9"/><path class="u" d="M24.5 34.5l3 3 6-6.5"/><circle class="fa" cx="83" cy="33" r="9"/><path class="u" d="M78.5 33.5l3 3 6-6.5"/><circle class="a" cx="47" cy="72" r="3.2"/><path class="a" d="M50.2 72H64M60 72v3M63 72v2.6"/>',
  // 0.4: el mapa del mundo (cada país del color de su bolsa, la lupa para acercarse a Europa)
  get mapa() { return `<g class="mapita" transform="translate(2 26)">${mundoDib({ US: 'mp-u3', CA: 'mp-u1', MX: 'mp-d2', BR: 'mp-u2', AR: 'mp-n', GB: 'mp-d2', FR: 'mp-u3', DE: 'mp-u2', ES: 'mp-d3', IT: 'mp-d1', SE: 'mp-u3', NO: 'mp-u1', FI: 'mp-u2', PL: 'mp-n', TR: 'mp-d1', CN: 'mp-d3', IN: 'mp-u1', JP: 'mp-d2', KR: 'mp-d4', ID: 'mp-u1', AU: 'mp-u4', ZA: 'mp-d1', SA: 'mp-u2' })}</g>${PILDORA_DIB(5, 5, 44)}<circle class="fA" cx="12.5" cy="12.5" r="2.2"/><text class="tu" x="18" y="15.8" data-no-trad>+0,8 %</text>${PILDORA_DIB(72, 8, 42)}<text class="td" x="79" y="18.8" data-no-trad>−1,2 %</text><circle class="a" cx="59" cy="38" r="7.5"/><path class="a" d="M64.5 43.5l5 5M59 35v6M56 38h6"/>`; },
  // 0.4b: lo tuyo arriba en la ficha del país (la bandera, lo que tienes, tu barra dorada frente a la del fondo mundial)
  tuyo: '<rect class="fp" x="8" y="7" width="104" height="66" rx="8"/><rect x="16" y="15" width="6" height="12" fill="#0055A4"/><rect x="22" y="15" width="6" height="12" fill="#F1EDE5"/><rect x="28" y="15" width="6" height="12" fill="#EF4135"/><path class="l" d="M41 18h26"/><path class="m" d="M41 25h18"/><text class="ta" x="16" y="45" style="font-size:13px" data-no-trad>2.949 €</text><rect x="16" y="52" width="62" height="5" rx="2.5" fill="var(--primario)"/><rect x="16" y="62" width="62" height="5" rx="2.5" fill="#2E2820"/><rect x="16" y="62" width="40" height="5" rx="2.5" fill="#6B6358"/><path class="a" d="M97 58V24M89 32l8-8 8 8"/>',
  // 0.4e: los botones de América y Oriente Medio (sus dos recuadros sobre el mundo)
  get zonas() { return `<g class="mapita" transform="translate(2 22)">${mundoDib({ US: 'mp-u3', CA: 'mp-u1', MX: 'mp-d2', BR: 'mp-u2', AR: 'mp-n', CL: 'mp-u1', SA: 'mp-u2', AE: 'mp-u1', TR: 'mp-d2', EG: 'mp-n', IR: 'mp-n', IL: 'mp-u1' })}<rect x="14" y="-1" width="36" height="52" rx="3" fill="none" stroke="var(--primario)" stroke-width="1.3" stroke-dasharray="3 2.5"/><rect x="63" y="11" width="20" height="14" rx="2.5" fill="none" stroke="var(--primario)" stroke-width="1.3" stroke-dasharray="3 2.5"/></g>${PILDORA_DIB(6, 5, 40)}<text class="ta" x="12" y="15.8" data-no-trad>${L('América', 'Americas')}</text>${PILDORA_DIB(70, 5, 44)}<text class="ta" x="76" y="15.8" data-no-trad>${L('O. Medio', 'Mid. East')}</text>`; },
  // 0.4: dónde está tu dinero (el mapa en dorado, más oscuro donde menos tienes) y lo que pesa EEUU
  get tudinero() { return `<g class="mapita" transform="translate(2 26)">${mundoDib({ US: 'mp-a4', CA: 'mp-a2', GB: 'mp-a3', FR: 'mp-a2', DE: 'mp-a3', ES: 'mp-a2', IT: 'mp-a1', SE: 'mp-a1', NO: 'mp-a1', JP: 'mp-a2', CN: 'mp-a1', IN: 'mp-a1', KR: 'mp-a1', AU: 'mp-a1', BR: 'mp-a1' })}</g><circle cx="104" cy="15" r="8.5" fill="none" stroke="#2E2820" stroke-width="5"/><circle cx="104" cy="15" r="8.5" fill="none" stroke="var(--primario)" stroke-width="5" stroke-dasharray="33 54" transform="rotate(-90 104 15)"/>${PILDORA_DIB(5, 5, 38)}<text class="ta" x="13" y="15.8" data-no-trad>62 %</text>`; },
  // 0.4: tu cartera de un vistazo (rectángulos del tamaño de cada cosa, con su logo)
  rectangulos: '<rect class="mp-u3" x="6" y="6" width="58" height="68" rx="6"/><rect x="11" y="11" width="13" height="13" rx="3.5" fill="#F1EDE5"/><circle cx="17.5" cy="17.5" r="3.6" fill="#C8102E"/><path d="M11 58h28M11 66h18" stroke="#0D0B08" stroke-opacity=".5" stroke-width="3"/><rect class="mp-d2" x="67" y="6" width="47" height="38" rx="5"/><rect x="71" y="10" width="10" height="10" rx="3" fill="#F1EDE5"/><circle cx="76" cy="15" r="2.8" fill="#1A73E8"/><path class="l" d="M71 32h22M71 38h14"/><rect class="mp-n" x="67" y="47" width="25" height="27" rx="4"/><rect x="74" y="55" width="11" height="11" rx="3" fill="#F1EDE5"/><circle cx="79.5" cy="60.5" r="3" fill="#EDBB45"/><rect class="mp-u4" x="95" y="47" width="19" height="27" rx="4"/><rect x="99.5" y="55" width="10" height="10" rx="3" fill="#F1EDE5"/><path d="M102 62l2.5-4.5 2.5 4.5z" fill="#0D0B08"/>',
  // 0.4: tu peor caída (la cartera por debajo de su máximo, cuánto bajó y lo que tardó en volver)
  caida: '<path class="a" d="M14 7h92M14 4v6M106 4v6"/><path class="m" d="M6 16h108" stroke-dasharray="3 4"/><path class="fdn" d="M8 16C18 16 24 24 31 38S43 66 51 64 67 42 78 30 96 16 106 16L112 16Z"/><path class="d" d="M8 16C18 16 24 24 31 38S43 66 51 64 67 42 78 30 96 16 106 16L112 16"/><circle class="fp" cx="51" cy="64" r="3.4"/><circle class="d" cx="51" cy="64" r="3.4"/>' + '<rect x="60" y="58" width="38" height="15" rx="7.5" fill="#0D0C0A" stroke="rgba(228,106,92,.4)" stroke-width="1"/><text class="td" x="67" y="68.8">−34 %</text>',
  // 0.4: te contestan (lo tuyo a la derecha, la respuesta con la marca a la izquierda, ya leída)
  get respuesta() { return `<rect class="fp" x="40" y="6" width="74" height="26" rx="10"/><path class="m" d="M48 15h52M48 23h34"/><rect class="fa" x="6" y="40" width="86" height="32" rx="10" stroke="rgba(237,187,69,.35)" stroke-width="1"/><g transform="translate(11 45) scale(0.27)"><rect width="48" height="48" rx="12" fill="#15130F"/>${marcaWF()}</g><path class="l" d="M29 51h52M29 59h40M29 66h22"/><circle class="u" cx="105" cy="62" r="8"/><path class="u" d="M101 62l3 3 5-6"/>`; },
  // 0.4: todo en inglés (la misma cifra, con su nombre en los dos idiomas)
  ingles: '<rect class="fp" x="6" y="6" width="108" height="27" rx="8"/><rect x="13" y="13.5" width="18" height="12" rx="1.6" fill="#AA151B"/><rect x="13" y="16.5" width="18" height="6" fill="#F1BF00"/><text class="t" x="38" y="23.5" style="font-size:10px" data-no-trad>Patrimonio</text><path class="a" d="M60 36v7M56.5 40l3.5 3.5 3.5-3.5"/><rect class="fa" x="6" y="47" width="108" height="27" rx="8"/><rect x="13" y="54.5" width="18" height="12" rx="1.6" fill="#012169"/><path d="M13 54.5l18 12M31 54.5l-18 12" stroke="#fff" stroke-width="2.6"/><path d="M13 54.5l18 12M31 54.5l-18 12" stroke="#C8102E" stroke-width="1"/><path d="M22 54.5v12M13 60.5h18" stroke="#fff" stroke-width="3.8"/><path d="M22 54.5v12M13 60.5h18" stroke="#C8102E" stroke-width="2.1"/><text class="ta" x="38" y="64.5" style="font-size:10px" data-no-trad>Net worth</text>',
  // 0.3.8: los primeros pasos, en orden (uno hecho, el que toca y el que falta) y lo que llevas
  tareas: '<circle class="u" cx="16" cy="14" r="7"/><path class="u" d="M12.5 14l2.5 2.5 4.5-5"/><path class="m" d="M30 14h48"/><circle class="fA" cx="16" cy="36" r="7.5"/><text class="tn" x="13.3" y="39.3">2</text><path class="l" d="M30 33h54M30 40h34"/><rect class="fa" x="91" y="28" width="23" height="15" rx="7.5"/><path class="a" d="M98 35.5h8M103 32.5l3 3-3 3"/><circle class="m" cx="16" cy="58" r="7"/><path class="m" d="M30 58h42"/><rect class="fp" x="6" y="71" width="108" height="5" rx="2.5"/><rect class="fA" x="6" y="71" width="40" height="5" rx="2.5"/>',
  // 0.3.11: dos fondos que se pisan (lo que tienen en común, en dorado)
  solape: '<circle class="l" cx="44" cy="40" r="25"/><circle class="a" cx="76" cy="40" r="25"/><path class="fA" d="M60 20.8A25 25 0 0 1 60 59.2A25 25 0 0 1 60 20.8Z"/><text class="tn" x="60" y="43.4" text-anchor="middle" style="font-size:8.5px" data-no-trad>38 %</text><path class="m" d="M26 36h14M28 44h10"/><path class="a" d="M80 36h14M82 44h10"/>',
  // 0.3.11: los dividendos, mes a mes (los meses que cobras, en dorado)
  dividendos: '<path class="m" d="M6 73h108"/>' + [6, 10, 26, 8, 7, 30, 9, 6, 22, 8, 10, 36].map((h, k) => `<rect class="${k % 3 === 2 ? 'fA' : 'fp'}" x="${8 + k * 9}" y="${72 - h}" width="6" height="${h}" rx="2"/>`).join('') + '<circle class="fA" cx="103" cy="15" r="9"/><circle cx="103" cy="15" r="6.2" fill="none" stroke="#1A1408" stroke-opacity=".35" stroke-width="1"/><text class="tn" x="99.6" y="18.4" style="font-size:10px">€</text>',
  // 0.3.11: seguir una empresa sin tenerla (su ficha, su gráfica y la estrella)
  seguir: '<rect class="fp" x="6" y="14" width="80" height="58" rx="9"/><rect x="12" y="20" width="13" height="13" rx="3.5" fill="#F1EDE5"/><circle cx="18.5" cy="26.5" r="3.6" fill="#4CBF8E"/><path class="l" d="M31 23h34M31 30h22"/><path class="a" d="M13 62l11-7 9 4 12-12 10 4 13-11 10 3"/><path class="m" d="M13 50h64" stroke-dasharray="2 4"/><path class="fA" d="M101 10l3.3 6.7 7.4 1.1-5.4 5.2 1.3 7.4-6.6-3.5-6.6 3.5 1.3-7.4-5.4-5.2 7.4-1.1z"/>',
  // 0.3.10: lo que ha rendido tu dinero (lo que has metido, a escalones, y lo que vale, por encima)
  rinde: '<path class="m" d="M8 66h22V56h22V46h22V36h22V26h16"/><path class="fa" d="M8 64C28 58 40 48 60 41S92 20 112 12V66H8Z" opacity=".55"/><path class="a" d="M8 64C28 58 40 48 60 41S92 20 112 12"/><circle class="fA" cx="112" cy="12" r="3"/><rect class="fa" x="8" y="7" width="44" height="16" rx="8"/><text class="ta" x="14" y="18.3" data-no-trad>+7,2 %</text>',
  // 0.3.10: frente al índice que quieras (la tuya y la del índice, discontinua)
  comparar: '<path class="l" d="M8 62C28 54 46 52 66 42S98 30 112 27" stroke-dasharray="3 4"/><path class="a" d="M8 64C26 52 44 56 64 36S96 20 112 13"/><circle class="fA" cx="112" cy="13" r="3"/><circle class="l" cx="112" cy="27" r="2.6"/><rect class="fp" x="8" y="5" width="30" height="14" rx="7"/><path class="a" d="M14 12h18"/><rect class="fp" x="42" y="5" width="30" height="14" rx="7"/><path class="l" d="M48 12h18" stroke-dasharray="3 3"/>',
  // 0.3.9a: lo que esperan de cada acción (la cotización hasta hoy y, en dorado, hasta dónde la ven)
  objetivo: '<path class="l" d="M8 60l11-4 10 6 12-12 10 4 11-8"/><circle class="fA" cx="62" cy="46" r="3.2"/><path class="a" d="M62 46L100 20" stroke-dasharray="3 4"/><circle class="a" cx="104" cy="18" r="9"/><circle class="a" cx="104" cy="18" r="4.4"/><circle class="fA" cx="104" cy="18" r="1.8"/><rect class="fa" x="70" y="57" width="42" height="16" rx="8"/><text class="tu" x="77" y="68.3" data-no-trad>+18 %</text>',
  // 0.3.6: las materias primas, aparte (lingotes de oro)
  oro: '<path class="fA" d="M14 70l8-17h28l8 17z"/><path class="fA" d="M62 70l8-17h28l8 17z"/><path class="fA" d="M38 50l8-17h28l8 17z"/><path d="M24 56h22M72 56h22M48 36h22" stroke="#F9DE9C" stroke-width="1.6"/><path class="a" d="M100 10l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>',
  // 0.3.9 y 0.3.3: el efectivo (la cartera con su tarjeta y unas monedas)
  efectivo: '<rect class="fa" x="22" y="12" width="50" height="18" rx="3"/><rect class="l" x="14" y="22" width="72" height="48" rx="8"/><path class="l" d="M14 34h72"/><rect class="fp" x="64" y="40" width="28" height="16" rx="5"/><circle class="fA" cx="72" cy="48" r="3"/><circle class="fA" cx="104" cy="60" r="9"/><text class="tn" x="100.6" y="63.4" style="font-size:10px">€</text><circle class="a" cx="105" cy="38" r="6.5"/>',
  meta: '<path class="m" d="M6 70H114"/><path class="l" d="M8 70L36 38L52 52L80 18L112 70"/><path class="l" d="M80 18V4"/><path class="fA" d="M80 4h18l-5 6 5 6H80z"/><path class="m" d="M14 64C34 60 54 50 74 26" stroke-dasharray="3 5"/>',
  calendario: '<rect class="l" x="8" y="8" width="64" height="64" rx="10"/><path class="m" d="M8 24h64M22 4v8M58 4v8"/><rect class="m" x="15" y="31" width="9" height="8" rx="2"/><rect class="m" x="28" y="31" width="9" height="8" rx="2"/><rect class="m" x="41" y="31" width="9" height="8" rx="2"/><rect class="m" x="54" y="31" width="9" height="8" rx="2"/><rect class="m" x="15" y="45" width="9" height="8" rx="2"/><rect class="fA" x="28" y="45" width="9" height="8" rx="2"/><rect class="m" x="41" y="45" width="9" height="8" rx="2"/><rect class="m" x="54" y="45" width="9" height="8" rx="2"/><rect class="m" x="15" y="59" width="9" height="8" rx="2"/><rect class="m" x="28" y="59" width="9" height="8" rx="2"/><circle class="fA" cx="45.5" cy="63" r="2.2"/><rect class="fA" x="80" y="20" width="34" height="40" rx="10"/><text class="tn" x="97" y="42" text-anchor="middle" style="font-size:17px;font-weight:800">7</text><text class="tn" x="97" y="53" text-anchor="middle" style="font-size:8px">días</text>',
  pulido: '<rect class="fp" x="12" y="16" width="78" height="52" rx="12"/><path class="m" d="M22 30h40M22 40h28"/><rect class="fA" x="22" y="50" width="30" height="9" rx="4.5"/><path class="a" d="M102 8l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path class="a" d="M96 52l2 4 4 2-4 2-2 4-2-4-4-2 4-2z"/>',
  ficha: '<rect class="fp" x="14" y="6" width="92" height="68" rx="10"/><circle class="fa" cx="28" cy="20" r="7"/><path class="l" d="M40 17h40M40 24h26"/><text class="ta" x="24" y="44" style="font-size:13px;font-weight:700">12,68 €</text><rect class="fa" x="22" y="54" width="16" height="12" rx="4"/><rect class="fp" x="42" y="54" width="16" height="12" rx="4"/><rect class="fp" x="62" y="54" width="16" height="12" rx="4"/><rect class="fp" x="82" y="54" width="16" height="12" rx="4"/>',
  ajustes: '<rect class="fp" x="16" y="6" width="88" height="16" rx="6"/><rect class="fa" x="22" y="11" width="22" height="6" rx="3"/><rect class="fp" x="16" y="26" width="88" height="16" rx="6"/><rect class="fa" x="22" y="31" width="30" height="6" rx="3"/><rect class="fp" x="16" y="46" width="88" height="16" rx="6"/><rect class="fa" x="22" y="51" width="18" height="6" rx="3"/><path class="m" d="M16 72h88"/><path class="a" d="M94 68l4 4 4-4"/><text class="t" x="18" y="78">Avanzado</text>',
  cifras: '<rect class="fp" x="14" y="10" width="92" height="60" rx="10"/><text class="t" x="24" y="27">Te quedas</text><text class="ta" x="24" y="49" style="font-size:17px;font-weight:700">+20 %</text><text class="t" x="24" y="62">en 3 meses</text><path class="u" d="M80 52l6-8 5 4 8-12"/>',
  jerga: '<rect class="fp" x="12" y="12" width="96" height="24" rx="8"/><text class="t" x="22" y="28" style="text-decoration:line-through">TER 0,15 %</text><rect class="fa" x="12" y="44" width="96" height="24" rx="8"/><text class="ta" x="22" y="60">Comisión 0,15 %</text>',
  hecho: '<rect class="fp" x="10" y="12" width="100" height="56" rx="10"/><path class="l" d="M22 28h50M22 38h34"/><rect class="fa" x="50" y="48" width="52" height="14" rx="7"/><path class="u" d="M56 55l3 3 6-6"/><text class="ta" x="68" y="58.5">hecho</text>',
  pin: '<circle class="fA" cx="36" cy="12" r="4.5"/><circle class="fA" cx="50" cy="12" r="4.5"/><circle class="fA" cx="64" cy="12" r="4.5"/><circle class="l" cx="78" cy="12" r="4.5"/><rect class="fp" x="28" y="26" width="16" height="14" rx="7"/><rect class="fp" x="49" y="26" width="16" height="14" rx="7"/><rect class="fp" x="70" y="26" width="16" height="14" rx="7"/><rect class="fp" x="28" y="44" width="16" height="14" rx="7"/><rect class="fa" x="49" y="44" width="16" height="14" rx="7"/><rect class="fp" x="70" y="44" width="16" height="14" rx="7"/><path class="a" d="M101 52v4a7 7 0 0 1-1.6 4.4M97.7 50.2a3.4 3.4 0 0 1 6.6 1.3v2.4M95.3 48.1a6.4 6.4 0 0 1 12.1 3.4M94.2 53.8V51.5"/>',
  candado: '<rect class="fa" x="42" y="34" width="36" height="30" rx="7"/><path class="a" d="M50 34v-8a10 10 0 0 1 20 0v8"/><circle class="fA" cx="60" cy="47" r="3.5"/><path class="a" d="M60 50v5"/><text class="t" x="84" y="22">72 h</text>',
  gta: '<path class="l" d="M32 34h56a13 13 0 0 1 13 14l-1.6 10a7.5 7.5 0 0 1-13 3.6L80 54H40l-6.4 7.6a7.5 7.5 0 0 1-13-3.6L19 48a13 13 0 0 1 13-14z"/><path class="a" d="M36 41v10M31 46h10"/><circle class="fA" cx="80" cy="43" r="3"/><circle class="fA" cx="87" cy="50" r="3"/><rect class="fa" x="36" y="6" width="48" height="18" rx="9"/><text class="ta" x="47" y="19">19 nov</text>',
  movil: '<rect class="l" x="38" y="4" width="44" height="72" rx="8"/><rect class="fp" x="44" y="14" width="32" height="10" rx="3"/><rect class="fp" x="44" y="28" width="32" height="10" rx="3"/><rect class="fa" x="44" y="42" width="32" height="10" rx="3"/><path class="a" d="M69 45.5l2.5 2.5 2.5-2.5"/><path class="m" d="M46 60h20M46 66h14"/><path class="u" d="M96 24v32M91 29l5-5 5 5M91 51l5 5 5-5"/>',
  idioma: '<rect x="18" y="16" width="36" height="24" rx="4" fill="#AA151B"/><rect x="18" y="22" width="36" height="12" fill="#F1BF00"/><clipPath id="dibUKr"><rect x="66" y="16" width="36" height="24" rx="4"/></clipPath><g clip-path="url(#dibUKr)"><svg x="66" y="16" width="36" height="24" viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice"><clipPath id="dibUKb"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath><path d="M0 0v30h60V0z" fill="#012169" stroke="none"/><path d="M0 0l60 30m0-30L0 30" fill="none" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30m0-30L0 30" clip-path="url(#dibUKb)" fill="none" stroke="#C8102E" stroke-width="4"/><path d="M30 0v30M0 15h60" fill="none" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" fill="none" stroke="#C8102E" stroke-width="6"/></svg></g><rect class="fa" x="30" y="52" width="60" height="16" rx="8"/><text class="ta" x="60" y="63.5" text-anchor="middle">en pruebas</text>',
  buscar: '<rect class="fp" x="8" y="6" width="104" height="20" rx="10"/><circle class="a" cx="21" cy="16" r="4.5"/><path class="a" d="M24.5 19.5l3.5 3.5"/><text class="ta" x="35" y="19.5">VWCE</text><path class="a" d="M62 11v10"/><rect class="fa" x="8" y="32" width="104" height="15" rx="5"/><circle class="fA" cx="19" cy="39.5" r="4.5"/><path class="l" d="M30 39.5h44"/><path class="a" d="M90 39.5h14"/><circle class="fp" cx="19" cy="57" r="4.5"/><path class="m" d="M30 57h36"/><path class="m" d="M90 57h14"/><circle class="fp" cx="19" cy="72" r="4.5"/><path class="m" d="M30 72h28"/><path class="m" d="M90 72h14"/>',
  capturas: '<rect class="l" x="14" y="8" width="32" height="64" rx="6"/><path class="m" d="M21 20h18M21 29h11M21 38h18M21 47h9M21 56h15"/><path class="a" d="M9 15V7h8M43 7h8v8M51 65v8h-8M17 73H9v-8"/><path class="a" d="M57 40h13M65 35l5 5-5 5"/><rect class="fa" x="77" y="14" width="36" height="14" rx="4"/><path class="u" d="M81 21l2.5 2.5L88 18.5"/><path class="l" d="M93 21h15"/><rect class="fa" x="77" y="33" width="36" height="14" rx="4"/><path class="u" d="M81 40l2.5 2.5L88 37.5"/><path class="l" d="M93 40h11"/><rect class="fa" x="77" y="52" width="36" height="14" rx="4"/><path class="u" d="M81 59l2.5 2.5L88 56.5"/><path class="l" d="M93 59h13"/>',
  tengo: '<rect class="fp" x="2" y="10" width="116" height="22" rx="11"/><text class="t" x="18" y="24" text-anchor="middle" style="font-size:7.5px">Compra</text><text class="t" x="44" y="24" text-anchor="middle" style="font-size:7.5px">Venta</text><rect class="fA" x="60" y="12" width="56" height="18" rx="9"/><text class="tn" x="88" y="24" text-anchor="middle" style="font-size:7.5px">Ya la tenías</text><ellipse class="l" cx="60" cy="68" rx="17" ry="5"/><path class="l" d="M43 68v-7M77 68v-7"/><ellipse class="l" cx="60" cy="61" rx="17" ry="5"/><path class="a" d="M43 61v-7M77 61v-7"/><ellipse class="a" cx="60" cy="54" rx="17" ry="5"/>',
  catalogo: '<ellipse class="a" cx="36" cy="15" rx="24" ry="7"/><path class="a" d="M12 15v48c0 4 11 7 24 7s24-3 24-7V15"/><path class="a" d="M12 31c0 4 11 7 24 7s24-3 24-7M12 47c0 4 11 7 24 7s24-3 24-7"/><rect class="fp" x="70" y="10" width="44" height="15" rx="4"/><text class="t" x="75" y="20.5">IE00B…</text><rect class="fp" x="70" y="32" width="44" height="15" rx="4"/><text class="t" x="75" y="42.5">LU168…</text><rect class="fa" x="70" y="54" width="44" height="15" rx="4"/><text class="ta" x="75" y="64.5">BTC</text>',
  aviso: '<rect class="fp" x="4" y="14" width="48" height="36" rx="6"/><text class="t" x="10" y="29">S&amp;P 500</text><text class="tm" x="10" y="41">iShares</text><path class="d" d="M22 58l8 8M30 58l-8 8"/><path class="a" d="M55 32h10M61 28l4 4-4 4"/><rect class="fa" x="68" y="14" width="48" height="36" rx="6"/><text class="ta" x="74" y="29">S&amp;P 500</text><text class="t" x="74" y="41">Fidelity</text><path class="u" d="M86 62l4 4 8-8"/>',
  tour: '<rect class="l" x="30" y="4" width="50" height="72" rx="8"/><path class="m" d="M38 15h26M38 23h18"/><rect class="fp" x="38" y="30" width="34" height="18" rx="4"/><path class="m" d="M30 61h50"/><circle class="fp" cx="42" cy="68.5" r="2.5"/><circle class="fA" cx="55" cy="68.5" r="2.5"/><circle class="fp" cx="68" cy="68.5" r="2.5"/><circle class="a" cx="55" cy="68.5" r="7.5"/><path class="a" d="M61 63l25-12"/><rect class="fa" x="84" y="34" width="32" height="22" rx="5"/><path class="a" d="M90 42h20M90 49h13"/>',
  app: '<rect class="l" x="40" y="4" width="40" height="72" rx="8"/><path class="a" d="M60 17v26M51 35l9 9 9-9"/><path class="a" d="M50 51h20"/><rect class="fp" x="48" y="60" width="24" height="5" rx="2.5"/><rect class="fA" x="48" y="60" width="15" height="5" rx="2.5"/><rect class="fA" x="80" y="8" width="36" height="15" rx="7.5"/><text class="tn" x="85" y="18.5">nueva</text>',
  mundo: '<circle class="l" cx="42" cy="40" r="30"/><path class="m" d="M12 40h60M42 10c-12 9-12 51 0 60M42 10c12 9 12 51 0 60M17 24h50M17 56h50"/><circle class="fA" cx="30" cy="28" r="4"/><circle class="fA" cx="49" cy="27" r="4"/><circle class="fA" cx="62" cy="38" r="4"/><circle class="fA" cx="36" cy="52" r="4"/><rect class="fa" x="80" y="14" width="36" height="14" rx="5"/><path class="u" d="M85 24l4-4 3 3 5-6"/><path class="a" d="M101 21h11"/><rect class="fa" x="80" y="33" width="36" height="14" rx="5"/><path class="d" d="M85 37l4 4 3-3 5 6"/><path class="a" d="M101 40h11"/><rect class="fa" x="80" y="52" width="36" height="14" rx="5"/><path class="l" d="M85 59h12"/><path class="a" d="M101 59h11"/>',
  macro: '<rect class="fp" x="6" y="8" width="52" height="30" rx="6"/><text class="t" x="12" y="20">BCE</text><text class="ta" x="12" y="32">2,00 %</text><rect class="fp" x="62" y="8" width="52" height="30" rx="6"/><text class="t" x="68" y="20">Bono 10a</text><text class="ta" x="68" y="32">5,10 %</text><rect class="fp" x="6" y="44" width="52" height="30" rx="6"/><text class="t" x="12" y="56">EUR/USD</text><text class="ta" x="12" y="68">1,124</text><rect class="fp" x="62" y="44" width="52" height="30" rx="6"/><text class="t" x="68" y="56">Brent</text><text class="ta" x="68" y="68">110 $</text>',
  get logo() { return `<g transform="translate(22.8 2.3) scale(1.55)">${marcaWF()}</g>`; },
  get growia() { const k = idMarca('dg'); return `<g transform="translate(24 4) scale(3)"><defs>${MARCA_IA.grad.replace(/__K__/g, k)}</defs><path d="${MARCA_IA.d}" fill="url(#${k})"/></g>`; },
  // un aviso del móvil: el icono de GrowFolio, el título y el texto
  get avisover() { return `<rect class="fp" x="8" y="16" width="104" height="48" rx="12"/><g transform="translate(14 22) scale(0.75)"><rect width="48" height="48" rx="12" fill="#15130F"/>${marcaWF()}</g><rect class="fA" x="56" y="28" width="44" height="7" rx="3.5"/><rect class="fa" x="56" y="41" width="34" height="6" rx="3"/><rect class="fa" x="56" y="51" width="24" height="6" rx="3"/>`; },
  letra: '<text x="60" y="55" text-anchor="middle" style="font: 800 42px var(--ui); letter-spacing: -0.02em; fill: var(--texto)"><tspan style="fill: var(--primario)">A</tspan>a</text>',
  intro: '<rect class="l" x="40" y="4" width="40" height="72" rx="8"/><rect class="fa" x="46" y="14" width="28" height="22" rx="4"/><path class="a" d="M52 30l5-6 4 3 6-8"/><path class="m" d="M48 44h24M48 51h16"/><circle class="fA" cx="54" cy="64" r="2.4"/><circle class="fp" cx="60" cy="64" r="2.4"/><circle class="fp" cx="66" cy="64" r="2.4"/><path class="a" d="M88 40h18M100 34l6 6-6 6"/><path class="m" d="M14 40h18M20 34l-6 6 6 6"/>',
  opinion: '<path class="a" d="M10 10h66a7 7 0 017 7v24a7 7 0 01-7 7H38l-12 10V48H10a7 7 0 01-7-7V17a7 7 0 017-7z"/><path class="l" d="M16 23h52M16 32h38"/><circle class="fA" cx="96" cy="50" r="14"/><path d="M90 50.5l4 4 8-8.5" fill="none" stroke="#1A1408" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><rect class="fp" x="84" y="12" width="30" height="14" rx="7"/><text class="t" x="89" y="22">idea</text>',
  pregunta: '<path class="a" d="M14 8h62a8 8 0 018 8v22a8 8 0 01-8 8H40l-12 10V46H14a8 8 0 01-8-8V16a8 8 0 018-8z"/><text class="ta" x="40" y="35" style="font-size:22px">?</text><rect class="fA" x="56" y="54" width="26" height="14" rx="7"/><rect class="fp" x="86" y="54" width="28" height="14" rx="7"/><rect class="fp" x="70" y="34" width="0" height="0"/><path class="m" d="M60 61h18M90 61h20"/>',
  pasos: '<circle class="fA" cx="16" cy="16" r="7"/><path class="l" d="M30 13h52M30 20h34"/><circle class="a" cx="16" cy="40" r="7"/><path class="m" d="M30 37h60M30 44h40"/><circle class="u" cx="16" cy="64" r="7"/><path class="u" d="M12.5 64l2.5 2.5 4.5-5"/><path class="m" d="M30 61h46M30 68h28"/><rect class="fa" x="92" y="8" width="24" height="16" rx="5"/><text class="ta" x="96" y="19.5">€</text>',
  renta: '<path class="l" d="M22 6h44l14 14v54H22z"/><path class="l" d="M66 6v14h14"/><path class="m" d="M32 30h38M32 39h30M32 48h38"/><rect class="fa" x="30" y="56" width="30" height="12" rx="4"/><text class="ta" x="34" y="65">0328</text><circle class="fA" cx="96" cy="56" r="14"/><path d="M89 56l5 5 9-10" fill="none" stroke="#1A1408" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
  json: '<path class="l" d="M10 6h28l12 12v56H10z"/><path class="l" d="M38 6v12h12"/><text class="ta" x="16" y="36">{ }</text><path class="m" d="M17 46h26M17 55h20M17 64h24"/><path class="a" d="M56 40h13M64 35l5 5-5 5"/><rect class="fa" x="76" y="14" width="38" height="14" rx="4"/><circle class="fA" cx="83" cy="21" r="3"/><path class="l" d="M90 21h19"/><rect class="fa" x="76" y="33" width="38" height="14" rx="4"/><circle class="fA" cx="83" cy="40" r="3"/><path class="l" d="M90 40h15"/><rect class="fa" x="76" y="52" width="38" height="14" rx="4"/><circle class="fA" cx="83" cy="59" r="3"/><path class="l" d="M90 59h17"/>',
  pestanas: '<rect class="l" x="10" y="6" width="64" height="38" rx="6"/><path class="m" d="M18 16h32M18 25h44M18 34h24"/><circle class="a" cx="98" cy="24" r="13"/><path class="a" d="M85 24h26M98 11c-5 4-5 22 0 26M98 11c5 4 5 22 0 26"/><rect class="fp" x="6" y="52" width="108" height="24" rx="8"/><rect class="m" x="14" y="59" width="10" height="10" rx="3"/><rect class="m" x="32" y="59" width="10" height="10" rx="3"/><rect class="fA" x="50" y="59" width="10" height="10" rx="3"/><rect class="m" x="68" y="59" width="10" height="10" rx="3"/><rect class="m" x="86" y="59" width="10" height="10" rx="3"/><rect class="m" x="102" y="59" width="6" height="10" rx="3"/>',
  mercados: '<path class="m" d="M8 70h104"/><rect class="fp" x="14" y="44" width="12" height="26" rx="2"/><rect class="fp" x="32" y="32" width="12" height="38" rx="2"/><rect class="fa" x="50" y="22" width="12" height="48" rx="2"/><path class="u" d="M56 15V5M52 9l4-4 4 4"/><path class="d" d="M70 12l10 10 8-4 14 16"/><path class="d" d="M97 34h5v-5"/><rect class="fa" x="70" y="46" width="44" height="17" rx="6"/><text class="ta" x="76" y="57.5">¿y a mí?</text>',
  grafica: '<rect class="fA" x="8" y="5" width="22" height="14" rx="7"/><text class="tn" x="13" y="15">1D</text><rect class="fp" x="34" y="5" width="22" height="14" rx="7"/><text class="t" x="39.5" y="15">1S</text><rect class="fp" x="60" y="5" width="22" height="14" rx="7"/><text class="t" x="64" y="15">1M</text><path class="a" d="M8 60l12-6 10 4 12-14 10 5 12-10 10 3 14-16 10 6 14-8"/><path class="m" d="M8 72h104M20 70v4M44 70v4M68 70v4M92 70v4"/>',
  desde: '<path class="m" d="M8 72h104"/><path class="l" d="M14 58c14-2 22 6 34 0s18-20 30-18 14-12 28-22"/><path class="a" d="M20 57H104V24" stroke-dasharray="3 4"/><circle class="fp" cx="20" cy="57" r="5"/><circle class="a" cx="20" cy="57" r="5"/><circle class="fA" cx="104" cy="19" r="5"/><rect class="fa" x="60" y="62" width="40" height="14" rx="7"/><text class="tu" x="66" y="72.5">+12 %</text>',
  perfil: '<circle class="l" cx="34" cy="22" r="9"/><path class="l" d="M18 56c0-10 7-16 16-16s16 6 16 16"/><circle class="a" cx="86" cy="22" r="9"/><path class="a" d="M70 56c0-10 7-16 16-16s16 6 16 16"/><rect class="fp" x="28" y="64" width="12" height="10" rx="2"/><path class="l" d="M30.5 64v-3a3.5 3.5 0 017 0v3"/><rect class="fa" x="80" y="64" width="12" height="10" rx="2"/><path class="a" d="M82.5 64v-3a3.5 3.5 0 017 0v3"/>',
};
const dibujo = (k) => `<svg class="dib" viewBox="0 0 120 80" aria-hidden="true">${DIBUJOS[k] || ''}</svg>`;

