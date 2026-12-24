// Matemática 2, capítulo 11, sección 5.2: cortar un cubo, un cilindro y un cono con un plano.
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
    nombre: 'Punto ' + id, pasos: [0, 1, 2], en: e => ver(e, en3(e[id])), salto: .35,
    // Va al lugar más cercano sobre cualquiera de las 12 aristas, de a décimos.
    mover(e, p) {
      const c = AR.map(([i, j], a) => { const u = ver(e, VS[i]), v = ver(e, VS[j]), d = { x: v.x - u.x, y: v.y - u.y }, t = Math.round(entre(((p.x - u.x) * d.x + (p.y - u.y) * d.y) / (d.x ** 2 + d.y ** 2), 0, 1) * 10) / 10, q = { x: u.x + t * d.x, y: u.y + t * d.y }; return { a, t, d: dist(p, q) + (a === e[id].a ? -.12 : 0) }; }).sort((x, y) => x.d - y.d);
      for (const s of c.slice(0, 3)) { const q = { ...e, [id]: { a: s.a, t: s.t } }; if (corte(q).length) { e[id] = q[id]; return; } }
    }
  });
  // Cilindro y cono, de eje vertical. El plano pasa por dos puntos del contorno de la sección que contiene al eje
  // (un rectángulo o un triángulo, en coordenadas x, z) y es perpendicular a esa sección.
  const H = 1.4, RED = {
    cilindro: { r: .58, radio: () => .58, borde: [[[-.58, 0], [.58, 0]], [[-.58, 0], [-.58, H]], [[.58, 0], [.58, H]], [[-.58, H], [.58, H]]], ini: [{ a: 1, t: .3 }, { a: 2, t: .7 }] },
    cono: { r: .65, radio: z => .65 * (1 - z / H), borde: [[[-.65, 0], [.65, 0]], [[-.65, 0], [0, H]], [[.65, 0], [0, H]]], ini: [{ a: 1, t: .2 }, { a: 2, t: .5 }] }
  };
  const enRed = (c, { a, t }) => { const [u, v] = RED[c].borde[a]; return [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t]; };
  const verRed = (e, x, y, z) => ver({ giro: 15 + .6 * e.giro }, [x + .5, y + .5, z - H / 2 + .5]);
  const ancho = (c, [x, z]) => { const w = RED[c].radio(z) ** 2 - x * x; return w < 1e-9 ? 0 : Math.sqrt(w); }; // mitad del ancho del corte
  // Los dos puntos no pueden estar en un mismo lado del contorno: el plano apenas tocaría el cuerpo.
  const corta = (c, p, q) => { const x = (p[0] + q[0]) / 2, z = (p[1] + q[1]) / 2; return z > 1e-6 && z < H - 1e-6 && Math.abs(x) < RED[c].radio(z) - 1e-6; };
  function corteRed(e) {
    const p = enRed(e.cuerpo, e.M), q = enRed(e.cuerpo, e.N), ida = [], vuelta = [];
    for (let i = 0; i <= 60; i++) { const s = (1 - Math.cos(Math.PI * i / 60)) / 2, a = [p[0] + (q[0] - p[0]) * s, p[1] + (q[1] - p[1]) * s], w = ancho(e.cuerpo, a); ida.push(verRed(e, a[0], w, a[1])); vuelta.unshift(verRed(e, a[0], -w, a[1])); }
    return ida.concat(vuelta);
  }
  // Nombre del corte y una frase.
  function nombreRed(e) {
    const c = e.cuerpo, p = enRed(c, e.M), q = enRed(c, e.N), rectos = [p, q].filter(a => ancho(c, a) > 0).length, igual = i => Math.abs(p[i] - q[i]) < 1e-6;
    if (igual(1)) return ['Círculo', c === 'cono' ? 'Es más chico que la base' : 'Es igual a la base'];
    if (c === 'cilindro' && igual(0)) return ['Rectángulo', 'El corte tiene 4 lados'];
    if (c === 'cono' && Math.max(p[1], q[1]) > H - 1e-6) return ['Triángulo isósceles', 'El corte tiene 3 lados'];
    return rectos ? ['Borde curvo y recto', rectos === 1 ? 'El corte tiene un lado recto' : 'El corte tiene dos lados rectos'] : ['Elipse', 'El corte es la región que encierra'];
  }
  const puntoRed = (id, otro, letra) => ({
    nombre: 'Punto ' + letra, pasos: [3, 4], salto: .35, en: e => { if (!RED[e.cuerpo]) return { x: 0, y: 0 }; const [x, z] = enRed(e.cuerpo, e[id]); return verRed(e, x, 0, z); },
    mover(e, p) {
      const c = e.cuerpo, l = RED[c].borde.map(([u, v], a) => { const A = verRed(e, u[0], 0, u[1]), B = verRed(e, v[0], 0, v[1]), d = { x: B.x - A.x, y: B.y - A.y }, t = Math.round(entre(((p.x - A.x) * d.x + (p.y - A.y) * d.y) / (d.x ** 2 + d.y ** 2), 0, 1) * 10) / 10; return { a, t, d: dist(p, { x: A.x + t * d.x, y: A.y + t * d.y }) + (a === e[id].a ? -.12 : 0) }; }).sort((x, y) => x.d - y.d);
      const s = l.find(s => corta(c, enRed(c, s), enRed(c, e[otro])));
      if (s) e[id] = { a: s.a, t: s.t };
    }
  });
  function dibujoRed(e, g) {
    const c = e.cuerpo, r = RED[c].r, si = Math.sin(INCL), alto = H / 2 * Math.cos(INCL), o = { x: 0, y: 0 };
    // Arco de una base, de a a b grados; los ángulos negativos quedan adelante.
    const base = (y, a, b, k) => `<polyline class="${k}" points="${Array.from({ length: 49 }, (_, i) => { const t = (a + (b - a) * i / 48) * G; return g.X(T * r * Math.cos(t)).toFixed(2) + ',' + g.Y(T * (y + r * Math.sin(t) * si)).toFixed(2); }).join(' ')}"/>`;
    // Punto donde el costado del dibujo toca la base.
    const f = c === 'cono' ? Math.asin(r * si / (2 * alto)) / G : 0, x = T * r * Math.cos(f * G), y = T * (r * Math.sin(f * G) * si - alto);
    const lados = [-1, 1].map(s => g.seg({ x: s * x, y }, { x: c === 'cono' ? 0 : s * x, y: T * alto })).join('');
    const guia = RED[c].borde.map(([u, v]) => g.seg(verRed(e, u[0], 0, u[1]), verRed(e, v[0], 0, v[1]), 'fino hilo')).join('');
    return base(-alto, f, 180 - f, 'fino guion') + guia + `<g opacity=".82">${g.pol(corteRed(e), 'plano')}</g>` + base(-alto, f, -180 - f, 'ln') + (c === 'cono' ? '' : base(alto, 0, 360, 'ln')) + lados
      + [['M', 'P'], ['N', 'Q']].map(([i, s]) => { const [u, v] = enRed(c, e[i]), p = verRed(e, u, 0, v), d = dist(p, o) || 1; return g.txt(p, s, p.x / d * 20, -p.y / d * 20); }).join('');
  }
  const arista = (i, j) => AR.findIndex(a => a[0] === i && a[1] === j);
  return {
    libro: 2, cap: 11, bloque: 3, titulo: 'Cortes en la pantalla', ruta: '11/espacio', alto: 284, k: 34, ox: 180, oy: 142,
    // Tres puntos sobre las aristas que salen de un mismo vértice: empieza en un triángulo.
    inicio(e) { e.cuerpo = 'cubo'; e.giro = 28; e.P = { a: arista(4, 5), t: .5 }; e.Q = { a: arista(4, 6), t: .5 }; e.R = { a: arista(0, 4), t: .4 }; },
    // Las tres primeras preguntas son del cubo; después, el cilindro y el cono.
    entra(e, paso) {
      const c = paso < 3 ? 'cubo' : paso === 3 ? 'cilindro' : 'cono';
      if (c !== e.cuerpo && RED[c]) [e.M, e.N] = RED[c].ini.map(p => ({ ...p }));
      e.cuerpo = c;
    },
    controles: [{ id: 'giro', nombre: 'Girar el cuerpo', rotulo: () => 'Girar', valores: Array.from({ length: 41 }, (_, i) => 4 + 2 * i) }],
    asas: { P: punto('P'), Q: punto('Q'), R: punto('R'), M: puntoRed('M', 'N', 'P'), N: puntoRed('N', 'M', 'Q') },
    dibujo(e, g) {
      if (e.cuerpo !== 'cubo') return dibujoRed(e, g);
      const v = VS.map(x => ver(e, x)), fondo = VS.reduce((m, p, i) => p[2] === 0 && v[i].f > v[m].f ? i : m, 0); // el vértice de atrás, abajo, no se ve
      const ps = corte(e).map(x => ver(e, x)), o = { x: 0, y: 0 };
      return AR.filter(a => a.includes(fondo)).map(([i, j]) => g.seg(v[i], v[j], 'fino guion')).join('') + `<g opacity=".82">${g.pol(ps, 'plano')}</g>`
        + AR.filter(a => !a.includes(fondo)).map(([i, j]) => g.seg(v[i], v[j])).join('')
        + ['P', 'Q', 'R'].map(s => { const p = ver(e, en3(e[s])), d = dist(p, o) || 1; return g.txt(p, s, p.x / d * 20, -p.y / d * 20); }).join('');
    },
    datos(e) {
      if (e.cuerpo !== 'cubo') { const [n, f] = nombreRed(e); return `<p class="formula">${n}</p><p class="estado">${f}</p>`; }
      const p = corte(e); return `<p class="formula">${nombre(p)}</p><p class="estado">El corte tiene ${p.length} lados</p>`;
    },
    pasos: [
      { q: 'Llevá P, Q y R a otras aristas. Buscá un corte que sea un trapecio.', logro(e) { return nombre(corte(e)) === 'Trapecio' ? this.si : null; }, avance: () => 'Los puntos pueden pasar de una arista a otra.',
        si: '¡Trapecio! El plano corta dos caras paralelas del cubo, y las corta en segmentos paralelos.' },
      { q: 'Ahora buscá un pentágono.', logro(e) { return corte(e).length === 5 ? this.si : null; }, avance: () => 'El plano tiene que atravesar cinco caras.',
        si: '¡Pentágono! Tiene cinco lados porque el plano atraviesa cinco caras.' },
      { q: '¿Cuál es la mayor cantidad de lados que puede tener el corte?', cortas: true, ops: ['5', '6', '8'], ok: 1,
        no: { 0: 'Se puede uno más. Probá con los tres puntos en aristas que no se toquen.', 2: 'Contá las caras del cubo.' },
        si: 'Sí. El cubo tiene seis caras y el plano corta a cada una, a lo sumo, en un segmento.' },
      { q: 'Ahora, un cilindro. Mové P y Q hasta que el corte sea un rectángulo.', logro(e) { return nombreRed(e)[0] === 'Rectángulo' ? this.si : null; }, avance: () => 'P y Q pueden pasar de los costados a las bases.',
        si: '¡Rectángulo! El plano es perpendicular a las bases.' },
      { q: 'Y un cono. ¿Por dónde tiene que pasar el plano para que el corte sea un triángulo?', ops: ['Por el centro de la base', 'Por el vértice', 'Por el borde de la base'], ok: 1,
        no: { 0: 'Dejá Q en el centro de la base y mové P. ¿Es siempre un triángulo?', 2: 'Dejá Q en el borde de la base y mové P por el costado.' },
        si: 'Sí. Desde el vértice, el plano corta el costado del cono en dos segmentos iguales: el triángulo es isósceles.' }
    ],
    cierre: '¡Muy bien! Ahora pensá cuántos lados puede tener, como máximo, el corte de una pirámide de base cuadrada.'
  };
})();
