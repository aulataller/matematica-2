// Matemática 2, capítulo 6, sección 4.2: y = a|x − h| + k.
const VALOR_ABSOLUTO = (() => {
  const V = { x0: -5, x1: 5, y0: -4, y1: 4 };
  const formula = (a, h, k) => `${Y_} = ${veces(a)}|${menos(h)}|${mas(k)}`;
  return {
    libro: 2, cap: 6, bloque: 2, titulo: 'Mover la V', ruta: '6/grafico', alto: 272, k: 33, ox: 180, oy: 136,
    inicio(e) { e.h = 0; e.k = 0; e.a = 1; },
    entra(e, paso) { if (paso < 2) e.a = 1; },
    controles: [{ id: 'a', nombre: 'Número que multiplica las barras', rotulo: v => '× ' + neg(v), valores: [-3, -2, -1, -.5, .5, 1, 2, 3], pasos: [2] }],
    asas: { V: { nombre: 'Vértice de la V', salto: 1, en: e => ({ x: e.h, y: e.k }), mover(e, p) { e.h = Math.round(entre(p.x, -4, 4)); e.k = Math.round(entre(p.y, -3, 3)); } } },
    dibujo: (e, g) => g.ejes(V) + g.curva(Math.abs, V.x0, V.x1, 'gris') + `<path class="lc" style="fill:none" d="${[V.x0, e.h, V.x1].map((x, i) => (i ? 'L' : 'M') + g.X(x) + ' ' + g.Y(e.a * Math.abs(x - e.h) + e.k)).join('')}"/>`,
    datos: e => `<p class="formula">${formula(e.a, e.h, e.k)}</p><p class="estado">Vértice: ${par(e.h, e.k)}</p>`,
    pasos: [
      { q: 'Mové el vértice hacia los costados, sin subir ni bajar. ¿Qué número cambia?', ops: ['El que está dentro de las barras', 'El que está fuera de las barras', 'Los dos'], ok: 0,
        no: { 1: 'Ese cambia al subir o bajar. Probalo.', 2: 'Movelo solo hacia un costado y mirá la fórmula.' },
        si: 'Sí. El de adentro corre la V hacia los costados y el de afuera la sube o la baja.' },
      { q: 'Llevá el vértice a (−2; 1). ¿Qué fórmula queda?', ops: [formula(1, 2, 1), formula(1, 1, -2), formula(1, -2, 1)], ok: 2,
        no: { 0: 'Esa tiene el vértice en (2; 1). Compará los signos.', 1: 'Esa tiene el vértice en (1; −2).' },
        si: `Sí. ${X_} + 2 vale 0 cuando ${X_} = −2: ahí está el vértice.` },
      { q: 'Ahora cambiá el número que multiplica. ¿Con cuáles la V queda más abierta y hacia arriba?', ops: ['Con los mayores que 1', 'Con los que están entre 0 y 1', 'Con los negativos'], ok: 1,
        no: { 0: 'Con 2 y con 3 la V se cierra.', 2: 'Con los negativos la V queda hacia abajo.' },
        si: 'Sí. Cada altura se multiplica por un número menor que 1. Si el número es negativo, la V se da vuelta.' }
    ],
    cierre: '¡Muy bien! Ahora elegí un vértice y escribí su fórmula antes de dibujarla.'
  };
})();
