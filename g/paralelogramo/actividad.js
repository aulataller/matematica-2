// Matemática 2, capítulo 8, sección 3: AB queda fijo, D se mueve y C = D + B − A.
const PARALELOGRAMO = (() => {
  const A = { x: -1.5, y: -.7 }, B = { x: 1.5, y: -.7 }, L = 3, IMAN = .25;
  const c = e => ({ x: e.D.x + L, y: e.D.y }), O = e => ({ x: (e.D.x + B.x) / 2, y: (e.D.y + B.y) / 2 });
  const recta = e => e.D.x === A.x, rombo = e => Math.abs(dist(e.D, A) - L) < 1e-9;
  const otra = (e, lista) => { if (lista.every(p => dist(p, e.D) > .8)) lista.push({ ...e.D }); return lista.length >= 3; };
  return {
    libro: 2, cap: 8, bloque: 3, titulo: 'Un paralelogramo que se mueve', ruta: '8/diagonales', alto: 288, k: 34, ox: 180, oy: 136,
    inicio(e) { e.D = { x: -.4, y: 1.6 }; e.r = []; e.s = []; },
    entra(e, paso, g, ya) { if (!ya) { if (paso === 1) { e.r = []; e.D = { x: -3, y: 1.5 }; } if (paso === 2) { e.s = []; e.D = { x: -2.6, y: 1 }; } } },
    asas: {
      D: { nombre: 'Vértice D', en: e => e.D,
        mover(e, p, g) {
          const k = g.caja(16); let d = { x: entre(p.x, k.x0, k.x1 - L), y: entre(p.y, k.y0, k.y1) };
          if (Math.abs(d.y - A.y) < .7) return;
          // Cerca de un rectángulo o de un rombo, D se acomoda: así las igualdades que se leen son exactas.
          if (Math.abs(d.x - A.x) < IMAN) d.x = A.x;
          const r = dist(d, A);
          if (Math.abs(r - L) < IMAN) d = d.x === A.x ? { x: A.x, y: A.y + Math.sign(d.y - A.y) * L } : { x: A.x + (d.x - A.x) * L / r, y: A.y + (d.y - A.y) * L / r };
          if (d.y >= k.y0 - .3 && Math.abs(d.y - A.y) > .5) e.D = d;
        } }
    },
    dibujo(e, g, paso, ya) {
      const C = c(e), D = e.D, o = O(e), s = D.y > A.y ? 1 : -1;
      return (paso === 1 && ya ? g.seg({ x: A.x, y: -9 }, { x: A.x, y: 9 }, 'fino guion') : '') + (paso === 2 && ya ? g.circ(A, L, 'fino guion') : '')
        + g.pol([A, B, C, D]) + g.seg(A, C, 'fino') + g.seg(B, D, 'fino') + (rombo(e) ? g.recto(o, { x: (C.x - A.x) / dist(A, C), y: (C.y - A.y) / dist(A, C) }, { x: (D.x - B.x) / dist(B, D), y: (D.y - B.y) / dist(B, D) }) : '')
        + (recta(e) ? g.recto(A, { x: 1, y: 0 }, { x: 0, y: s }, 12) : '')
        + g.seg(A, B, 'la') + g.seg(D, C, 'la') + g.seg(A, D, 'lb') + g.seg(B, C, 'lb')
        + (paso === 1 ? e.r : paso === 2 ? e.s : []).map(p => g.pto(p, 'pc', 5)).join('') + [A, B, C, o].map(p => g.pto(p)).join('')
        + g.txt(A, 'A', -14, s * 16) + g.txt(B, 'B', 14, s * 16) + g.txt(C, 'C', 16, -s * 15) + g.txt(D, 'D', -16, -s * 17) + g.txt(o, 'O', 0, -17);
    },
    datos(e) {
      const o = O(e), n = (p, q) => num(dist(p, q)), ad = n(A, e.D), ao = n(A, o), bo = n(B, o);
      return `<div class="pares"><span class="pa">AB = 3</span><span class="pa">DC = 3</span><span class="pb">AD = ${ad}</span><span class="pb">BC = ${ad}</span><span>AO = ${ao}</span><span>OC = ${ao}</span><span>BO = ${bo}</span><span>OD = ${bo}</span></div>`;
    },
    pasos: [
      { q: 'Mové D. ¿Qué pasa siempre con las diagonales?', ops: ['Son iguales', 'Se cortan en su punto medio', 'Son perpendiculares'], ok: 1,
        no: { 0: 'Incliná la figura y compará AO con BO.', 2: 'Incliná la figura y mirá cómo se cruzan en O.' },
        si: 'Sí. AO = OC y BO = OD en todos los paralelogramos.' },
      { q: 'Encontrá tres posiciones de D donde se forme un rectángulo.', avance: e => `Encontraste ${e.r.length} de 3.`,
        logro(e) { return recta(e) && otra(e, e.r) ? this.si : null; },
        si: '¡Las tres! D está siempre en la perpendicular a AB que pasa por A. Y las cuatro mitades son iguales: las diagonales miden lo mismo.' },
      { q: 'Ahora, tres posiciones de D donde se forme un rombo.', avance: e => `Encontraste ${e.s.length} de 3.`,
        logro(e) { return rombo(e) && otra(e, e.s) ? this.si : null; },
        si: '¡Las tres! D está siempre en la circunferencia de centro A y radio AB, porque AD = AB. Y las diagonales son perpendiculares.' }
    ],
    cierre: '¡Muy bien! ¿Dónde tiene que estar D para que sea un cuadrado? Buscalo y explicá por qué.'
  };
})();
