// Matemática 2, capítulo 10, sección 5.1: ángulo inscripto y central. Las posiciones son ángulos enteros, en grados.
const INSCRIPTO = (() => {
  const O = { x: 0, y: 0 }, R = 3.35, mod = a => ((a % 360) + 360) % 360;
  const en = a => ({ x: R * Math.cos(a * Math.PI / 180), y: R * Math.sin(a * Math.PI / 180) });
  const lejos = (a, b, m = 10) => { const d = mod(a - b); return d >= m && d <= 360 - m; };
  // Arco que abarca el ángulo: el que va de A a B sin pasar por P. Devuelve dónde empieza y cuánto mide.
  const arco = e => mod(e.P - e.A) > mod(e.B - e.A) ? { i: e.A, d: mod(e.B - e.A) } : { i: e.B, d: mod(e.A - e.B) };
  const punto = (id, paso) => ({
    nombre: 'Punto ' + id, en: e => en(e[id]), pasos: id === 'P' ? undefined : [1, 2], salto: .35,
    mover(e, p, g, n) {
      if (Math.hypot(p.x, p.y) < .5) return;
      const a = mod(Math.round(Math.atan2(p.y, p.x) * 180 / Math.PI / paso) * paso), q = { ...e, [id]: a };
      if (!lejos(q.A, q.B, 20) || !lejos(q.P, q.A) || !lejos(q.P, q.B)) return;
      if (n === 0 && arco(q).i !== arco(e).i) return; // en la primera pregunta, P no pasa por A ni por B
      e[id] = a;
    }
  });
  return {
    libro: 2, cap: 10, bloque: 3, titulo: 'Un vértice que recorre la circunferencia', ruta: '10/angulos', alto: 282, k: 34, ox: 180, oy: 141,
    inicio(e) { e.A = 210; e.B = 320; e.P = 80; },
    asas: { P: punto('P', 1), A: punto('A', 2), B: punto('B', 2) },
    dibujo(e, g) {
      const A = en(e.A), B = en(e.B), P = en(e.P), a = arco(e), ang = (p, q) => Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI;
      const i = ang(P, en(a.i)), t = (p, s) => { const z = en(e[s]); return g.txt(z, s, z.x / R * 20, -z.y / R * 20); };
      const m = (a.i + a.d / 2) * Math.PI / 180, pm = (i + a.d / 4) * Math.PI / 180;
      return g.circ(O, R, 'fino') + g.arco(O, R * 34, a.i, a.d, 'arcog') + g.seg(O, A, 'la') + g.seg(O, B, 'la') + g.seg(P, A, 'lb') + g.seg(P, B, 'lb')
        + g.arco(O, 20, a.i, a.d, 'la fina') + g.arco(P, 26, i, a.d / 2, 'lb fina') + [O, A, B].map(p => g.pto(p)).join('')
        + g.txt(O, a.d + '°', Math.cos(m) * 42, -Math.sin(m) * 36, 'pa ch') + g.txt(P, neg(a.d / 2) + '°', Math.cos(pm) * 48, -Math.sin(pm) * 48, 'pb ch')
        + g.txt(O, 'O', -Math.cos(m) * 15, Math.sin(m) * 15) + t(A, 'A') + t(B, 'B') + t(P, 'P');
    },
    datos(e) { const d = arco(e).d; return `<div style="--et:74px">${barra('Central', [[d / 360, 'fa']], d + '°')}<div style="height:5px"></div>${barra('Inscripto', [[d / 720, 'fb']], neg(d / 2) + '°')}</div>` + (d === 180 ? '<p class="estado">AB es un diámetro</p>' : ''); },
    pasos: [
      { q: 'Mové P por su arco. ¿Qué pasa con el ángulo de vértice P?', ops: ['Crece cerca de A', 'No cambia', 'Es mayor arriba'], ok: 1,
        no: { 0: 'Llevá P cerca de A y mirá su medida.', 2: 'Bajá P por un costado y mirá su medida.' },
        si: 'Sí. Todos los inscriptos que abarcan el mismo arco son iguales.' },
      { q: 'Mové también A y B. ¿Qué relación hay entre los dos ángulos?', ops: ['El central es el doble del inscripto', 'Suman siempre lo mismo', 'La diferencia es siempre la misma'], ok: 0,
        no: { 1: 'Abrí el arco y sumalos otra vez.', 2: 'Abrí el arco y restalos otra vez.' },
        si: 'Sí. El inscripto mide la mitad del central que abarca el mismo arco.' },
      { q: 'Mové A hasta que AB sea un diámetro. ¿Cuánto mide el ángulo de vértice P?', cortas: true, ops: ['45°', '90°', '180°'], ok: 1,
        no: { 0: 'Mirá la barra de abajo cuando AB pasa por O.', 2: 'Ese es el central. Mirá el inscripto.' },
        si: 'Sí, donde esté P: es la mitad de 180°.' }
    ],
    cierre: '¡Muy bien! Ahora explicá por qué un triángulo con un lado que es diámetro es rectángulo.'
  };
})();
