// Matemática 2, capítulo 6, sección 1.3: y = mx + b.
const RECTA = (() => {
  const V = { x0: -5, x1: 5, y0: -4, y1: 4 }, mitad = x => Math.round(x * 2) / 2;
  const guardar = e => { const k = e.m + ' ' + e.b; if (!e.rastro.some(r => r.k === k)) e.rastro.push({ k, m: e.m, b: e.b }); };
  return {
    libro: 2, cap: 6, bloque: 2, titulo: 'Dos números que mueven una recta', ruta: '6/recta', alto: 272, k: 33, ox: 180, oy: 136,
    inicio(e) { e.m = 1; e.b = 1; e.rastro = []; },
    entra(e, paso) { e.rastro = []; if (paso === 1) { e.b = 1; e.m = 1; } guardar(e); },
    asas: {
      B: { nombre: 'Corte con el eje vertical, b', pasos: [0, 2], salto: .5, en: e => ({ x: 0, y: e.b }),
        mover(e, p, g, paso) { e.b = mitad(entre(p.y, -3.5, 3.5)); if (paso === 2) e.m = entre(e.m, -3.5 - e.b, 3.5 - e.b); guardar(e); } },
      // Está en x = 1: su altura respecto de b es la pendiente.
      M: { nombre: 'Pendiente, m', pasos: [1, 2], salto: .5, en: e => ({ x: 1, y: e.b + e.m }),
        mover(e, p) { e.m = mitad(entre(p.y, -3.5, 3.5)) - e.b; guardar(e); } }
    },
    dibujo(e, g, paso) {
      const r = (q, c) => g.seg({ x: V.x0, y: q.m * V.x0 + q.b }, { x: V.x1, y: q.m * V.x1 + q.b }, c), o = { x: 0, y: e.b }, a = { x: 1, y: e.b }, m = { x: 1, y: e.b + e.m };
      return g.ejes(V) + (paso < 2 ? e.rastro.map(q => r(q, 'gris')).join('') : '') + r(e, 'lc')
        + g.seg(o, a, 'la') + (e.m ? g.seg(a, m, 'lb') + g.txt({ x: 1, y: e.b + e.m / 2 }, neg(e.m), 20, 0, 'pb ch') : '') + g.txt({ x: .5, y: e.b }, '1', 0, e.m < 0 ? -13 : 13, 'pa ch') + (paso === 1 ? g.pto(o) : paso === 0 ? g.pto(m) : '');
    },
    datos: e => `<p class="formula">${Y_} = ${e.m === 0 ? neg(e.b) : `<span class="tb">${veces(e.m)}</span>${X_}${mas(e.b)}`}</p><p class="estado">Avanza <span class="ta">1</span> y ${e.m === 0 ? 'no sube ni baja' : `${e.m > 0 ? 'sube' : 'baja'} <span class="tb">${num(Math.abs(e.m))}</span>`}</p>`,
    pasos: [
      { q: 'Mové el punto y cambiá _b_. ¿Qué tienen en común todas las rectas?', ops: ['Pasan por un mismo punto', 'Son paralelas', 'Tienen el mismo cero'], ok: 1,
        no: { 0: 'Mirá las rectas grises que van quedando.', 2: 'Mirá dónde corta cada una al eje horizontal.' },
        si: 'Sí. Tienen la misma pendiente: al cambiar _b_, la recta sube o baja sin inclinarse.' },
      { q: 'Ahora cambiá _m_. ¿Por qué punto pasan todas?', cortas: true, ops: ['(1; 0)', '(0; 0)', '(0; 1)'], ok: 2,
        no: { 0: 'Buscá el punto donde se juntan las rectas grises.', 1: 'Buscá el punto donde se juntan las rectas grises.' },
        si: `Sí. Con ${X_} = 0, el término _m_${X_} vale 0 y la salida es _b_, que acá vale 1.` },
      { q: 'Movés los dos números. ¿Qué rectas no aparecen nunca?', ops: ['Las horizontales', 'Las verticales', 'Las que pasan por el origen'], ok: 1,
        no: { 0: 'Poné los dos puntos a la misma altura.', 2: 'Llevá _b_ al 0.' },
        si: 'Sí. En una recta vertical la entrada no cambia: no tiene pendiente ni es el gráfico de una función.' }
    ],
    cierre: '¡Muy bien! Ahora escribí la fórmula de dos rectas paralelas y de dos que corten el eje vertical en el mismo punto.'
  };
})();
