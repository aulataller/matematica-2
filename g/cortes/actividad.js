// Matemática 2, capítulo 11, sección 5.2: cortar un cubo con el plano que pasa por tres puntos de sus aristas.
const CORTES = (() => {
  // Vértices del cubo de arista 1 y sus 12 aristas (los que difieren en una coordenada).
  const VS = [0, 1, 2, 3, 4, 5, 6, 7].map(i => [i & 1, i >> 1 & 1, i >> 2 & 1]);
  const AR = []; VS.forEach((v, i) => [1, 2, 4].forEach(b => { if (!(i & b)) AR.push([i, i | b]); }));
  const T = 3.9, G = Math.PI / 180, INCL = 24 * G;
  const en3 = ({ a, t }) => { const [u, v] = AR[a].map(i => VS[i]); return u.map((x, i) => x + (v[i] - x) * t); };
  // Proyección paralela, con el cubo girado sobre su eje vertical.
  const ver = (e, [x, y, z]) => { const c = Math.cos(e.giro * G), s = Math.sin(e.giro * G), X = x - .5, Y = y - .5; return { x: T * (X * c - Y * s), y: T * ((z - .5) * Math.cos(INCL) + (X * s + Y * c) * Math.sin(INCL)), f: X * s + Y * c }; };
  const res = (a, b) => a.map((x, i) => x - b[i]), cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], pun = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0), lar = a => Math.sqrt(pun(a, a));
  // Vértices del corte, en orden.
  function corte(e) {
    const [p, q, r] = [e.P, e.Q, e.R].map(en3), n = cruz(res(q, p), res(r, p));
    if (lar(n) < .02) return [];
    const pts = [];
    for (const [i, j] of AR) {
      const a = pun(n, res(VS[i], p)), b = pun(n, res(VS[j], p));
      if (Math.abs(a) < 1e-9) pts.push(VS[i]); if (Math.abs(b) < 1e-9) pts.push(VS[j]);
      if (a * b < 0 && Math.abs(a) >= 1e-9 && Math.abs(b) >= 1e-9) pts.push(VS[i].map((x, k) => x + (VS[j][k] - x) * a / (a - b)));
    }
    const u = pts.filter((x, i) => pts.findIndex(y => lar(res(x, y)) < 1e-6) === i), c = [0, 1, 2].map(k => u.reduce((s, x) => s + x[k], 0) / u.length);
    if (u.length < 3) return [];
    const e1 = res(u[0], c), e2 = cruz(n, e1), l1 = lar(e1), l2 = lar(e2);
    return u.map(x => ({ x, t: Math.atan2(pun(res(x, c), e2) / l2, pun(res(x, c), e1) / l1) })).sort((a, b) => a.t - b.t).map(a => a.x);
  }
  function nombre(ps) {
    const n = ps.length, l = ps.map((p, i) => res(ps[(i + 1) % n], p)), igual = (a, b) => Math.abs(lar(a) - lar(b)) < 1e-6, parl = (a, b) => lar(cruz(a, b)) < 1e-6, rec = (a, b) => Math.abs(pun(a, b)) < 1e-6;
    if (n === 3) return igual(l[0], l[1]) && igual(l[1], l[2]) ? 'Triángulo equilátero' : 'Triángulo';
    if (n === 4) {
      if (!(parl(l[0], l[2]) && parl(l[1], l[3]))) return 'Trapecio';
      const r = rec(l[0], l[1]), i = igual(l[0], l[1]);
      return r && i ? 'Cuadrado' : r ? 'Rectángulo' : i ? 'Rombo' : 'Paralelogramo';
    }
    return { 5: 'Pentágono', 6: l.every(x => igual(x, l[0])) && ps.every((p, i) => igual(res(p, ps[(i + 2) % 6]), res(ps[1], ps[3]))) ? 'Hexágono regular' : 'Hexágono' }[n] || '';
  }
  const punto = id => ({
    nombre: 'Punto ' + id, en: e => ver(e, en3(e[id])), salto: .35,
    // Va al lugar más cercano sobre cualquiera de las 12 aristas, de a décimos.
    mover(e, p) {
      const c = AR.map(([i, j], a) => { const u = ver(e, VS[i]), v = ver(e, VS[j]), d = { x: v.x - u.x, y: v.y - u.y }, t = Math.round(entre(((p.x - u.x) * d.x + (p.y - u.y) * d.y) / (d.x ** 2 + d.y ** 2), 0, 1) * 10) / 10, q = { x: u.x + t * d.x, y: u.y + t * d.y }; return { a, t, d: dist(p, q) + (a === e[id].a ? -.12 : 0) }; }).sort((x, y) => x.d - y.d);
      for (const s of c.slice(0, 3)) { const q = { ...e, [id]: { a: s.a, t: s.t } }; if (corte(q).length) { e[id] = q[id]; return; } }
    }
  });
  const arista = (i, j) => AR.findIndex(a => a[0] === i && a[1] === j);
  return {
    libro: 2, cap: 11, bloque: 3, titulo: 'Cortes en la pantalla', ruta: '11/espacio', alto: 284, k: 34, ox: 180, oy: 142,
    // Tres puntos sobre las aristas que salen de un mismo vértice: empieza en un triángulo.
    inicio(e) { e.giro = 28; e.P = { a: arista(4, 5), t: .5 }; e.Q = { a: arista(4, 6), t: .5 }; e.R = { a: arista(0, 4), t: .4 }; },
    controles: [{ id: 'giro', nombre: 'Girar el cubo', rotulo: () => 'Girar', valores: Array.from({ length: 41 }, (_, i) => 4 + 2 * i) }],
    asas: { P: punto('P'), Q: punto('Q'), R: punto('R') },
    dibujo(e, g) {
      const v = VS.map(x => ver(e, x)), fondo = VS.reduce((m, p, i) => p[2] === 0 && v[i].f > v[m].f ? i : m, 0); // el vértice de atrás, abajo, no se ve
      const ps = corte(e).map(x => ver(e, x)), o = { x: 0, y: 0 };
      return AR.filter(a => a.includes(fondo)).map(([i, j]) => g.seg(v[i], v[j], 'fino guion')).join('') + `<g opacity=".82">${g.pol(ps, 'plano')}</g>`
        + AR.filter(a => !a.includes(fondo)).map(([i, j]) => g.seg(v[i], v[j])).join('')
        + ['P', 'Q', 'R'].map(s => { const p = ver(e, en3(e[s])), d = dist(p, o) || 1; return g.txt(p, s, p.x / d * 20, -p.y / d * 20); }).join('');
    },
    datos(e) { const p = corte(e); return `<p class="formula">${nombre(p)}</p><p class="estado">El corte tiene ${p.length} lados</p>`; },
    pasos: [
      { q: 'Llevá P, Q y R a otras aristas. Buscá un corte que sea un trapecio.', logro(e) { return nombre(corte(e)) === 'Trapecio' ? this.si : null; }, avance: () => 'Los puntos pueden pasar de una arista a otra.',
        si: '¡Trapecio! El plano corta dos caras paralelas del cubo, y las corta en segmentos paralelos.' },
      { q: 'Ahora buscá un pentágono.', logro(e) { return corte(e).length === 5 ? this.si : null; }, avance: () => 'El plano tiene que atravesar cinco caras.',
        si: '¡Pentágono! Tiene cinco lados porque el plano atraviesa cinco caras.' },
      { q: '¿Cuál es la mayor cantidad de lados que puede tener el corte?', cortas: true, ops: ['5', '6', '8'], ok: 1,
        no: { 0: 'Se puede uno más. Probá con los tres puntos en aristas que no se toquen.', 2: 'Contá las caras del cubo.' },
        si: 'Sí. El cubo tiene seis caras y el plano corta a cada una, a lo sumo, en un segmento.' }
    ],
    cierre: '¡Muy bien! Ahora pensá cuántos lados puede tener, como máximo, el corte de una pirámide de base cuadrada.'
  };
})();
