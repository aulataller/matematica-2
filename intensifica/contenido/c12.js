// Capítulo 12
CAPS[12] = (() => {
const suma = l => l.reduce((a, b) => a + b, 0), ord = l => [...l].sort((a, b) => a - b);
const v4 = v => +v.toFixed(4), nom = (a, b) => m(`[${a}; ${b})`);
const listar = l => m(l.map(n).join('; '));                                              // con punto y coma: hay decimales
// Lista de cinco datos distintos con media entera
const cinco = (min, max) => { let l; do { l = []; while (l.length < 5) { const v = azar(min, max); if (!l.includes(v)) l.push(v); } } while (suma(l) % 5 || suma(l) / 5 === ord(l)[2]); return l; };
const dist = l => { const M = suma(l) / l.length; return l.map(v => Math.abs(v - M)); };
// Histograma: [desde, hasta, altura, rótulo]
const histo = (b, max, paso, rot) => { const W = 340, x0 = 34, y0 = 130, f = b[b.length - 1][1], a = b[0][0], X = v => x0 + (v - a) * (W - x0 - 14) / (f - a), Y = v => y0 - v * 112 / max; let s = ''; for (let v = 0; v <= max + 1e-9; v += paso) s += L(x0, Y(v), W - 10, Y(v), v ? 'cua' : '') + T(x0 - 7, Y(v) + 4, n(v), 'der'); b.forEach(([d, h, k, t], i) => { s += R(X(d), Y(k), X(h) - X(d), y0 - Y(k), 'g') + T(X(d), y0 + 17, d) + (i === b.length - 1 ? T(X(h), y0 + 17, h) : '') + (t ? T((X(d) + X(h)) / 2, Y(k) - 6, t, 'f') : ''); }); return svg(W, 154, s, rot); };
return {
  num: 12, titulo: 'Estadística: gráficos, medidas de centro y desvío', corto: 'centro, histogramas y dispersión',
  mapa: [['encuesta'], ['centro', 'histograma'], ['equilibrio', 'acumulada'], ['dispersion']],
  fuera: 'Quedan en el libro la prueba de que la mediana hace mínima la suma de distancias (sección 1.1, página 165), las cotas de la media con datos agrupados (sección 2.2, página 169) y las pruebas sobre el desvío medio (sección 4.2, página 172).',
  previo: 'Este capítulo usa la media, la moda y la mediana de Matemática 1 (capítulo 13).',
  pregunta: 'en un curso, un solo viaje dura 50 minutos y el resto, menos de 20. ¿Qué número describe el viaje típico?',

  temas: [
    {
      id: 'centro', t: 'Media o mediana', sec: 'Secciones 1.1 y 1.3', pag: '164 a 167', antes: [],
      meta: 'Calcular la media y la mediana, y elegir cuál responde tu pregunta.',
      esencial: [
        ['La media reparte el total en partes iguales.', 'Se suma todo y se divide por la cantidad de datos.'],
        ['La mediana es el dato del medio, con la lista ordenada.', 'Si quedan dos en el medio, es la media de esos dos.'],
        ['Un dato muy alejado mueve la media, no la mediana.', ''],
        ['Si importa el total, la media. Si importa el caso típico, la mediana.', ''],
        ['En la mediana, la suma de las distancias a todos los datos es la menor.', 'Ahí conviene poner la parada.']
      ],
      fig: () => graduada({ b: 20, paso: 1, marcas: [[0, '0'], [5, '5'], [10, '10'], [15, '15'], [20, '20']], puntos: [[1, ''], [3, ''], [4, 'mediana'], [6, ''], [16, '16']], rot: 'Casas en 1, 3, 4, 6 y 16. La mediana es 4' }),
      ejemplo: {
        t: 'Cinco casas están en las cuadras 1, 3, 4, 6 y 16. ¿Dónde conviene la parada?',
        pasos: [
          ['mediana = 4', 'Es la del medio: deja dos casas de cada lado.'],
          [`media = ${fr(30, 5)} = 6`, 'La casa de la 16 la corre hacia la derecha.'],
          ['3 + 1 + 0 + 2 + 12 = 18', 'Lo que caminan entre todas, con la parada en 4.'],
          ['5 + 3 + 2 + 0 + 10 = 20', 'Con la parada en 6 caminan más. Conviene la mediana.']
        ]
      },
      cuidado: 'Para la mediana, primero ordená la lista.',
      videos: [['parada-y-mediana', '¿Dónde va la parada?']],
      ej: [
        {
          tipo: 'num', ini: [8, 3, 15, 4, 10], rnd: () => cinco(1, 20),
          make: (...l) => ({
            q: `Calculá la media y la mediana de ${listar(l)}.`, r: [suma(l) / 5, ord(l)[2]], rot: ['Media', 'Mediana'],
            pistas: ['Para la mediana, ordená primero.', `La suma es ${suma(l)}. Ordenados: ${listar(ord(l))}.`],
            err: [[[suma(l) / 5, l[2]], 'Para la mediana, falta ordenar la lista.'], [[ord(l)[2], suma(l) / 5], 'Están al revés.']].filter(e => e[0][0] !== suma(l) / 5 || e[0][1] !== ord(l)[2]),
            por: `${m(`${suma(l)} ÷ 5 = ${suma(l) / 5}`)}. Ordenados, el del medio es ${ord(l)[2]}.`
          })
        },
        {
          tipo: 'num', ini: [4, 7, 12, 21], rnd: () => { const s = new Set(); while (s.size < 4) s.add(azar(1, 30)); return ord([...s]); },
          make: (a, b, c, d) => ({
            q: `¿Cuál es la mediana de ${listar([c, a, d, b])}?`, r: (b + c) / 2,
            pistas: ['Ordená. ¿Cuántos quedan en el medio?', `Quedan dos: ${b} y ${c}.`],
            err: [[(a + d) / 2, 'En la lista sin ordenar, los del medio son otros.'], [b, 'Quedan dos en el medio: hace falta su media.'], [c, 'Quedan dos en el medio: hace falta su media.'], [(a + b + c + d) / 4, 'Esa es la media de los cuatro.']].filter(e => e[0] !== (b + c) / 2 && Math.abs(e[0] * 1e4 % 1) < 1e-9),
            por: `${m(`${fr(`${b} + ${c}`, 2)} = ${n((b + c) / 2)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [9, 60], rnd: () => { const a = azar(5, 9); return [a, azar(6, 9) * 10]; },
          make: (a, g) => ({
            q: `En una lista de cinco sueldos ordenados, el más alto se multiplica por ${g / 10}. ¿Qué pasa?`, ok: 1, ops: ['Cambian la media y la mediana', 'Cambia la media, pero no la mediana', 'No cambia ninguna'],
            pistas: ['¿Cambia la suma?', '¿Cambia el que está en el medio?'],
            err: [[0, 'El del medio sigue siendo el mismo.'], [2, 'La suma aumenta: la media también.']],
            por: 'La suma aumenta, pero el dato del medio es el mismo.'
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 2)],
          make: t => {
            const [q, ok, por] = [['Un kiosco quiere saber cuánto vendió por día para calcular el total del mes.', 0, 'La media conserva el total: por la cantidad de días da lo que vendió.'], ['Diez casas valen parecido y una vale 20 veces más. Querés contar cuánto sale una casa típica.', 1, 'La casa muy cara no mueve la mediana.'], ['Querés un lugar en una calle donde la suma de lo que caminan todos sea la menor.', 1, 'En la mediana, la suma de las distancias es la menor.']][t];
            return { q: `${q} ¿Qué conviene usar?`, ok, ops: ['La media', 'La mediana'], pistas: ['¿Importa el total o el caso típico?', '¿Hay un dato muy alejado?'], err: [[1 - ok, por]], por };
          }
        },
        {
          tipo: 'txt', q: 'En un equipo, la media de edad es 20 años. ¿Se puede asegurar que la mitad tiene más de 20? Mostralo con cinco edades.',
          modelo: 'No. Por ejemplo, con 16, 17, 17, 18 y 32 la media es 20 y una sola persona tiene más de 20. La que deja la mitad de cada lado es la mediana, que acá es 17.',
          mirar: ['Da un ejemplo que tiene media 20.', 'Dice que esa propiedad es de la mediana.']
        }
      ]
    },
    {
      id: 'histograma', t: 'Intervalos e histogramas', sec: 'Sección 2', pag: '167 a 169', antes: [],
      meta: 'Agrupar datos y dibujar un histograma que no engañe.',
      esencial: [
        [`El intervalo ${m('[10; 20)')} incluye el 10 y no el 20.`, 'Así cada dato cae en uno solo.'],
        ['En un histograma, el área muestra la cantidad de datos.', ''],
        ['Si los anchos son distintos, la altura es la frecuencia dividida por el ancho.', ''],
        ['Si todos los anchos son iguales, alcanza con la frecuencia.', '']
      ],
      fig: () => histo([[0, 10, 1.2, '12'], [10, 20, 2, '20'], [20, 50, .6, '18']], 2.5, .5, 'Histograma con alturas 1,2, 2 y 0,6 sobre los intervalos de 0 a 10, de 10 a 20 y de 20 a 50'),
      ejemplo: {
        t: `En ${nom(0, 10)} hay 12 datos; en ${nom(10, 20)}, 20, y en ${nom(20, 50)}, 18. ¿Qué altura lleva cada rectángulo?`,
        pasos: [
          ['12 ÷ 10 = 1,2', 'Frecuencia dividida por el ancho.'],
          ['20 ÷ 10 = 2', 'El segundo es el más alto: ahí los datos están más juntos.'],
          ['18 ÷ 30 = 0,6', 'El tercero es ancho: va de 20 a 50.'],
          ['0,6 · 30 = 18', 'Comprobamos: el área da la cantidad de datos.']
        ]
      },
      cuidado: 'Si ponés la frecuencia como altura, un intervalo ancho parece tener más datos de los que tiene.',
      videos: [['area-del-histograma', 'El área también cuenta']],
      ej: [
        {
          tipo: 'op', ini: [30], rnd: () => [azar(2, 8) * 10],
          make: a => ({
            q: `¿En qué intervalo va el dato ${a}?`, ok: 1, ops: [nom(a - 10, a), nom(a, a + 10), 'En los dos'],
            pistas: ['¿Qué extremo incluye el corchete?', 'El corchete incluye. El paréntesis no.'],
            err: [[0, `Ese intervalo llega hasta ${a}, pero no lo incluye.`], [2, 'Cada dato va en uno solo.']],
            por: `${nom(a, a + 10)} incluye su extremo izquierdo.`
          })
        },
        {
          tipo: 'num', ini: [20, 35, 45], rnd: () => { const w = elegir(5, 10, 15, 20), a = azar(1, 6) * 10; return [a, a + w, w * azar(2, 9)]; },
          make: (a, b, f) => ({
            q: `En un histograma con intervalos de distinto ancho, ${nom(a, b)} tiene ${f} datos. ¿Qué altura lleva?`, r: f / (b - a),
            pistas: ['¿Cuánto mide el ancho?', m(`${f} ÷ ${b - a}`)],
            err: [[f, 'Esa es la frecuencia. Falta dividir por el ancho.'], [f * (b - a), 'Hay que dividir por el ancho, no multiplicar.']].filter(e => e[0] !== f / (b - a)),
            por: `${m(`${f} ÷ ${b - a} = ${n(f / (b - a))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [10, 40, 0.8], rnd: () => { const a = azar(1, 5) * 10; return [a, a + elegir(10, 20, 30, 40), azar(2, 19) / 10]; },
          make: (a, b, h) => ({
            q: `En un histograma, el rectángulo de ${nom(a, b)} tiene altura ${n(h)}. ¿Cuántos datos hay en ese intervalo?`, r: v4(h * (b - a)),
            pistas: ['El área es la cantidad de datos.', m(`${n(h)} · ${b - a}`)],
            err: [[v4(h * b), `El ancho no es ${b}: va de ${a} a ${b}.`]],
            por: `${m(`${n(h)} · ${b - a} = ${n(v4(h * (b - a)))}`)}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: `${nom(0, 5)} tiene altura 3 y ${nom(5, 25)}, altura 1. ¿Dónde hay más datos?`, ok: 1, ops: ['En el primero, porque es más alto', 'En el segundo, porque tiene más área', 'Hay la misma cantidad'],
            pistas: ['Calculá las dos áreas.', `Una es ${m('3 · 5')} y la otra, ${m('1 · 20')}.`],
            err: [[0, 'Más alto quiere decir más juntos, no más datos.'], [2, 'Las áreas son 15 y 20.']],
            por: `${m('3 · 5 = 15')} y ${m('1 · 20 = 20')}.`
          })
        },
        {
          tipo: 'txt', q: '¿Qué te dice la altura de un rectángulo del histograma? ¿Y el área?',
          modelo: 'El área dice cuántos datos hay en el intervalo. La altura dice qué tan juntos están: cuántos hay por cada unidad de ancho.',
          mirar: ['Relaciona el área con la cantidad.', 'Relaciona la altura con lo juntos que están los datos.']
        }
      ]
    },
    {
      id: 'equilibrio', t: 'La media como equilibrio', sec: 'Sección 1.2', pag: '166', antes: ['centro'],
      meta: 'Usar que los desvíos respecto de la media suman 0.',
      esencial: [
        ['El desvío de un dato es el dato menos la media.', 'Lleva signo: negativo si queda por debajo.'],
        ['Los desvíos suman siempre 0.', 'Lo que falta de un lado sobra del otro.'],
        ['Por eso la media es el punto de equilibrio.', ''],
        ['La media por la cantidad de datos da el total.', 'Sirve para encontrar un dato que falta.']
      ],
      fig: () => { const X = v => 24 + v * 17, y = 74; let s = L(X(0), y, X(17), y, 'gr'); for (let i = 0; i <= 17; i++) s += L(X(i), y - 3, X(i), y + 3); [1, 3, 4, 6, 16].forEach(v => s += R(X(v) - 7, y - 18, 14, 16, 'g') + T(X(v), y - 25, v)); s += P([[X(6), y + 4], [X(6) - 11, y + 24], [X(6) + 11, y + 24]], 'n') + T(X(6), y + 42, 'media 6', 'f'); return svg(340, 124, s, 'Una regla con pesas en 1, 3, 4, 6 y 16, en equilibrio sobre la media, 6'); },
      ejemplo: {
        t: 'Comprobar el equilibrio en 1, 3, 4, 6 y 16',
        pasos: [
          [`${fr(30, 5)} = 6`, 'La media.'],
          ['−5, −3, −2, 0 y 10', 'Los desvíos: cada dato menos 6.'],
          ['−10 + 10 = 0', 'Los negativos compensan justo a los positivos.']
        ]
      },
      cuidado: 'Equilibrio no quiere decir la misma cantidad de datos de cada lado. Un dato lejano compensa a varios cercanos.',
      videos: [['punto-de-equilibrio', 'El punto de equilibrio']],
      ej: [
        {
          tipo: 'num', ini: [14, 4, 40], rnd: () => { const c = azar(4, 6), M = azar(8, 20); return [M, c, M * (c - 1) + azar(-6, 6)]; },
          make: (M, c, s) => ({
            q: `La media de ${c} datos es ${M}. ${['', '', '', 'Tres', 'Cuatro', 'Cinco'][c - 1]} de ellos suman ${s}. ¿Cuál es el que falta?`, r: M * c - s,
            pistas: ['¿Cuánto suman todos?', m(`${c} · ${M} = ${c * M}`)],
            err: [[M, 'Ese es el valor de la media, no el del dato que falta.'], [s - M, 'Primero calculá el total de todos.']].filter(e => e[0] !== M * c - s),
            por: `${m(`${c * M} − ${s} = ${M * c - s}`)}.`
          })
        },
        {
          tipo: 'num', ini: [-6, -1, 4], rnd: () => { let a, b, c; do { a = -azar(1, 9); b = -azar(1, 9); c = azar(1, 9); } while (a + b + c >= 0); return [a, b, c]; },
          make: (a, b, c) => ({
            q: `Los desvíos de cuatro datos respecto de su media son ${listar([a, b, c])} y otro más. ¿Cuál es el que falta?`, r: -(a + b + c),
            pistas: ['¿Cuánto suman todos los desvíos?', `Esos tres suman ${n(a + b + c)}.`],
            err: [[-a - b + c, 'Revisá los signos: el tercero ya es positivo.']].filter(e => e[0] !== -(a + b + c)),
            por: `${m(`${n(a + b + c)} + ${-(a + b + c)} = 0`)}.`
          })
        },
        {
          tipo: 'op', ini: [15], rnd: () => [azar(8, 30)],
          make: M => ({
            q: `La media de una lista es ${M}. Se agrega un dato igual a ${M}. ¿Qué pasa con la media?`, ok: 0, ops: ['No cambia', 'Aumenta', 'Baja'],
            pistas: ['¿Qué desvío tiene el dato nuevo?', 'Los desvíos siguen sumando 0.'],
            err: [[1, 'El total aumenta, pero también la cantidad de datos.'], [2, 'El dato nuevo está justo en el equilibrio.']],
            por: 'Su desvío es 0: no rompe el equilibrio.'
          })
        },
        {
          tipo: 'num', ini: [7, 5, 10, 8], rnd: () => [azar(2, 9), azar(3, 8), azar(4, 9), azar(7, 10)],
          make: (a, b, c, M) => ({
            q: `En tres pruebas sacaste ${a}, ${b} y ${c}. ¿Cuánto tendría que darte la cuarta para que la media sea ${M}? Decí el resultado, aunque pase de 10.`, r: 4 * M - a - b - c,
            pistas: ['¿Cuánto tienen que sumar las cuatro?', `Tienen que sumar ${4 * M}.`],
            err: [[M, 'Eso solo vale si las tres anteriores ya tenían esa media.'], [3 * M - a - b - c, 'Las pruebas son cuatro.']].filter(e => e[0] !== 4 * M - a - b - c),
            por: `${m(`${4 * M} − ${a + b + c} = ${n(4 * M - a - b - c)}`)}.${4 * M - a - b - c > 10 ? ' Como las notas llegan a 10, no se puede.' : ''}`
          })
        },
        {
          tipo: 'txt', q: '¿Puede pasar que todos los datos de una lista estén por debajo de su media? Explicalo con los desvíos.',
          modelo: 'No. Todos los desvíos serían negativos y su suma también. Pero los desvíos siempre suman 0. Si hay datos por debajo de la media, tiene que haber alguno por encima.',
          mirar: ['Usa que los desvíos suman 0.', 'Concluye que hay alguno por encima.']
        }
      ]
    },
    {
      id: 'acumulada', t: 'Frecuencia acumulada', sec: 'Sección 3', pag: '170 y 171', antes: ['histograma'],
      meta: 'Leer cuántos datos quedan por debajo de un valor.',
      esencial: [
        ['La acumulada dice cuántos datos son menores que un valor.', 'Se suman las frecuencias desde abajo.'],
        ['Nunca baja, y termina en el total.', ''],
        ['Para saber cuántos hay entre dos valores, restá las acumuladas.', ''],
        ['En los extremos de los intervalos es exacta.', 'Adentro se estima, suponiendo que los datos se reparten parejo.'],
        ['La mediana está donde llega a la mitad del total.', '']
      ],
      fig: () => plano({ ex: [50, 10, 'minutos'], ey: [50, 10, 'datos'], alto: 150, trazos: [[[[0, 0], [10, 12], [20, 32], [50, 50]]]], puntos: [[10, 12, '12', 8, 12], [20, 32, '32', 8, 14], [50, 50, '50', -8, -6]], rot: 'Polígono de acumuladas que pasa por (0; 0), (10; 12), (20; 32) y (50; 50)' }),
      ejemplo: {
        t: `En ${nom(0, 10)} hay 12 datos; en ${nom(10, 20)}, 20, y en ${nom(20, 50)}, 18. ¿Cuántos son menores que 20? ¿Y que 15?`,
        pasos: [
          ['12; 32; 50', 'Las acumuladas en 10, en 20 y en 50.'],
          ['32', 'Menores que 20: es exacto.'],
          ['20 ÷ 2 = 10', `15 está en la mitad de ${nom(10, 20)}: tomamos la mitad de sus datos.`],
          ['12 + 10 = 22', 'Menores que 15 hay unos 22. Es una estimación.']
        ]
      },
      cuidado: 'La acumulada en 20 no es la frecuencia del intervalo que termina en 20. Suma también los anteriores.',
      videos: [['sumar-desde-abajo', 'Sumar desde abajo']],
      ej: [
        {
          tipo: 'num', ini: [7, 13, 11, 9], rnd: () => [azar(3, 15), azar(3, 15), azar(3, 15), azar(3, 15)],
          make: (a, b, c, d) => ({
            q: `¿Cuántos datos son menores que 30?${tabla(null, [['Intervalo', '[0; 10)', '[10; 20)', '[20; 30)', '[30; 40)'], ['Frecuencia', a, b, c, d]], 'llana')}`, r: a + b + c,
            pistas: ['Sumá desde abajo.', '¿Qué intervalos terminan en 30 o antes?'],
            err: [[c, 'Esos son solo los del tercer intervalo.'], [a + b, 'El tercer intervalo también tiene datos menores que 30.'], [a + b + c + d, 'Ese es el total.']],
            por: `${m(`${a} + ${b} + ${c} = ${a + b + c}`)}.`
          })
        },
        {
          tipo: 'num', ini: [18, 47], rnd: () => { const a = azar(8, 25); return [a, a + azar(6, 30)]; },
          make: (a, b) => ({
            q: `Hasta 5 minutos, la acumulada es ${a}. Hasta 10 minutos, ${b}. ¿Cuántos datos hay en ${nom(5, 10)}?`, r: b - a,
            pistas: [`¿Los ${a} primeros están incluidos en los ${b}?`, 'Restá.'],
            err: [[b, 'Esos son todos los menores que 10, también los menores que 5.'], [a + b, 'Contaste dos veces los primeros.']],
            por: `${m(`${b} − ${a} = ${b - a}`)}.`
          })
        },
        {
          tipo: 'num', ini: [10, 8, 25], rnd: () => [azar(5, 20), azar(2, 9) * 4, elegir(25, 30, 35)],
          make: (a, f, v) => ({
            q: `Hasta 20 hay ${a} datos acumulados, y en ${nom(20, 40)} hay ${f}. Si se reparten parejo, ¿cuántos son menores que ${v}?`, r: a + f * (v - 20) / 20,
            pistas: [`¿Qué parte del intervalo hay entre 20 y ${v}?`, `Es ${m(simple(v - 20, 20))} del intervalo.`],
            err: [[a + f, 'Esos son los menores que 40.'], [f * (v - 20) / 20, 'Falta sumar los menores que 20.']],
            por: `${m(`${a} + ${simple(v - 20, 20)} · ${f} = ${n(a + f * (v - 20) / 20)}`)}. Es una estimación.`
          })
        },
        {
          tipo: 'op', ini: [80, 25, 46, 70], rnd: () => { const t = azar(5, 10) * 10, h = t / 2, k = azar(0, 2); return k === 0 ? [t, h + azar(1, 6), h + azar(8, 12), h + azar(14, 18)] : k === 1 ? [t, h - azar(4, 9), h + azar(1, 5), h + azar(8, 14)] : [t, h - azar(9, 12), h - azar(2, 6), h + azar(3, 9)]; },
          make: (t, a, b, c) => {
            const h = t / 2, ok = a > h ? 0 : b > h ? 1 : 2; return {
              q: `Son ${t} datos. Las acumuladas en 10, 20 y 30 son ${a}, ${b} y ${c}. ¿En qué intervalo está la mediana?`, ok, ops: [nom(0, 10), nom(10, 20), nom(20, 30)],
              pistas: ['¿Cuánto es la mitad del total?', `¿Dónde la acumulada pasa de ${h}?`],
              err: [0, 1, 2].filter(i => i !== ok).map(i => [i, i < ok ? `Hasta ahí hay ${[a, b][i]} datos: todavía no llega a ${h}.` : `La acumulada ya pasó ${h} antes.`]),
              por: `La mitad es ${h}, y la acumulada la pasa en ese intervalo.`
            };
          }
        },
        {
          tipo: 'txt', q: 'En un polígono de acumuladas hay un tramo horizontal. ¿Qué te dice sobre los datos de ese intervalo? ¿Y un tramo muy empinado?',
          modelo: 'En el tramo horizontal no se suma ningún dato: ese intervalo está vacío. En el tramo empinado se suman muchos en poco ancho: ahí los datos están más juntos.',
          mirar: ['Dice que el intervalo horizontal está vacío.', 'Relaciona lo empinado con datos más juntos.']
        }
      ]
    },
    {
      id: 'dispersion', t: 'Rango y desvío medio', sec: 'Sección 4', pag: '171 a 173', antes: ['equilibrio'],
      meta: 'Medir cuánto se alejan los datos y comparar dos grupos.',
      esencial: [
        ['El rango es el mayor menos el menor.', 'Solo mira los extremos.'],
        ['El desvío medio es la media de las distancias a la media.', 'Las distancias van sin signo. Con signo, sumarían 0.'],
        ['Más desvío medio, datos más separados.', ''],
        ['Si sumás lo mismo a todos, el desvío medio no cambia.', ''],
        ['Si multiplicás todos por 3, el desvío medio se multiplica por 3.', '']
      ],
      fig: () => { const X = v => 24 + v * 14.6; const fila = (y, l, t) => L(X(0), y, X(20), y) + L(X(10), y - 12, X(10), y + 12, 'eje') + l.map(v => C(X(v), y, 5, 'n')).join('') + T(X(0), y + 24, t, 'izq'); return svg(340, 118, fila(20, [4, 9, 10, 11, 16], '4, 9, 10, 11 y 16: desvío medio 2,8') + fila(80, [4, 5, 10, 15, 16], '4, 5, 10, 15 y 16: desvío medio 4,4'), 'Dos listas con la misma media y el mismo rango. En la segunda, los datos están más lejos del centro'); },
      ejemplo: {
        t: 'Calcular el rango y el desvío medio de 4, 9, 10, 11 y 16',
        pasos: [
          ['16 − 4 = 12', 'El rango.'],
          [`${fr(50, 5)} = 10`, 'La media.'],
          ['6, 1, 0, 1 y 6', 'Las distancias a la media, sin signo.'],
          [`${fr(14, 5)} = 2,8`, 'El desvío medio: la media de esas distancias.']
        ]
      },
      cuidado: 'Las distancias se miden desde la media y no llevan signo.',
      videos: [['distancias-a-la-media', '¿Cuánto se alejan los datos?']],
      ej: [
        {
          tipo: 'num', ini: [5, 9, 6, 15, 10], rnd: () => cinco(1, 20),
          make: (...l) => ({
            q: `¿Cuáles son el rango y el desvío medio de ${listar(l)}?`, r: [Math.max(...l) - Math.min(...l), suma(dist(l)) / 5], rot: ['Rango', 'Desvío medio'],
            pistas: [`La media es ${suma(l) / 5}. ¿A qué distancia está cada dato?`, `Las distancias son ${listar(dist(l))}.`],
            err: [[[Math.max(...l) - Math.min(...l), 0], 'Las distancias van sin signo.'], [[Math.max(...l) - Math.min(...l), suma(dist(l))], 'Falta dividir por la cantidad de datos.']],
            por: `${m(`${Math.max(...l)} − ${Math.min(...l)} = ${Math.max(...l) - Math.min(...l)}`)} y ${m(`${suma(dist(l))} ÷ 5 = ${n(suma(dist(l)) / 5)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [18, 4, 7], rnd: () => [azar(10, 40), azar(2, 8), azar(2, 9)],
          make: (M, d, k) => ({
            q: `Una lista tiene media ${M} y desvío medio ${d}. Se suma ${k} a todos los datos. ¿Cuánto valen ahora?`, r: [M + k, d], rot: ['Media', 'Desvío medio'],
            pistas: ['Imaginá los puntos sobre una recta, todos corridos.', '¿Cambian las distancias a la media?'],
            err: [[[M + k, d + k], 'Los datos y la media se corren juntos: las distancias no cambian.'], [[M, d], 'La media se corre con los datos.']],
            por: `La media pasa a ${m(`${M} + ${k} = ${M + k}`)}. Las distancias son las mismas.`
          })
        },
        {
          tipo: 'num', ini: [12, 3, 5], rnd: () => [azar(5, 20), azar(2, 6), elegir(2, 3, 4, 5, 10, 60)],
          make: (M, d, k) => ({
            q: `Una lista tiene media ${M} y desvío medio ${d}. Se multiplican todos los datos por ${k}. ¿Cuánto valen ahora?`, r: [M * k, d * k], rot: ['Media', 'Desvío medio'],
            pistas: ['¿Qué pasa con cada distancia a la media?', `Cada una se multiplica por ${k}.`],
            err: [[[M * k, d], 'Las distancias también se multiplican.'], [[M + k, d], 'Multiplicar no es lo mismo que sumar.']],
            por: `${m(`${k} · ${M} = ${k * M}`)} y ${m(`${k} · ${d} = ${k * d}`)}.`
          })
        },
        {
          tipo: 'op', ini: [6, 2, 9], rnd: () => { const a = azar(2, 9); let b; do b = azar(2, 9); while (b === a); return [azar(5, 9), a, b]; },
          make: (M, a, b) => {
            const ok = a < b ? 0 : 1; return {
              q: `Dos colectivos tardan en promedio ${M * 5} minutos. El desvío medio del primero es ${a} minutos y el del segundo, ${b}. ¿Cuál es más parejo?`, ok, ops: ['El primero', 'El segundo', 'Son iguales, porque tienen la misma media'],
              pistas: ['¿Qué mide el desvío medio?', 'Menos desvío medio, tiempos más parecidos.'],
              err: [[1 - ok, 'Ese tiene más desvío medio: sus tiempos varían más.'], [2, 'La media es igual, pero uno varía más.']],
              por: 'Tiene menos desvío medio: sus tiempos se alejan menos de la media.'
            };
          }
        },
        {
          tipo: 'txt', q: '¿Por qué para medir la dispersión no se promedian los desvíos con su signo?',
          modelo: 'Porque suman siempre 0, sea cual sea la lista: los negativos compensan a los positivos. No serviría para distinguir una lista muy junta de una muy separada. Por eso se usan las distancias.',
          mirar: ['Dice que suman siempre 0.', 'Dice que así no se distinguen las listas.']
        }
      ]
    },
    conMat({
      id: 'encuesta', t: 'De la encuesta al gráfico', sec: 'Antes de empezar', pag: '163 y 164', antes: [],
      meta: 'Reconocer población, muestra y variables, y pasar las respuestas a un gráfico circular.',
      esencial: [
        ['La población es el conjunto sobre el que se quiere saber algo.', 'La muestra es la parte a la que se le pregunta.'],
        ['La muestra tiene que parecerse a la población.', 'Elegir al azar evita preferir a un grupo.'],
        ['Una variable cualitativa se responde con categorías.', 'Un número también puede ser una categoría, como el del colectivo.'],
        ['Una variable cuantitativa se responde con cantidades.', 'Discreta, si se cuenta. Continua, si se mide.'],
        ['La frecuencia relativa es la parte del total.', 'El ángulo en el gráfico circular es esa misma parte de 360°.']
      ],
      fig: () => { const c = [100, 82], r = 66, G_ = a => a * Math.PI / 180, d = [['cine', 144, 'g'], ['música', 126, 'cl'], ['teatro', 90, 'b']]; let s = '', u = 0; d.forEach(([t, g, k], i) => { const q = z => [c[0] + r * Math.sin(G_(z)), c[1] - r * Math.cos(G_(z))], a = q(u), b = q(u + g), w = u + g / 2; s += `<path class="${k}" d="M${c}L${a}A${r} ${r} 0 0 1 ${b}Z"/>` + T(c[0] + r * .6 * Math.sin(G_(w)), c[1] - r * .6 * Math.cos(G_(w)) + 5, g + '°', 'f') + R(192, 38 + i * 30, 14, 14, k) + T(214, 50 + i * 30, `${t}: ${g / 4.5} de 80`, 'izq'); u += g; }); return svg(340, 164, s, 'Gráfico circular de 80 respuestas: cine 32, con 144°; música 28, con 126°; teatro 20, con 90°'); },
      ejemplo: {
        t: 'Un centro cultural tiene 600 inscriptos y encuesta a 80. Prefieren cine 32, música 28 y teatro 20. ¿Qué ángulo le toca a música?',
        pasos: [
          ['600 y 80', 'La población son los 600 inscriptos. La muestra, los 80 encuestados.'],
          ['Cualitativa', 'La variable es la actividad preferida: se responde con categorías.'],
          ['{[28/80] = 0,35}', 'La frecuencia relativa de música: el 35 %.'],
          ['{0,35 · 360 = 126}', 'Le tocan 126° de los 360°.']
        ],
        fin: 'Controlamos: 0,4 + 0,35 + 0,25 = 1, y 144° + 126° + 90° = 360°.'
      },
      cuidado: 'El porcentaje no es el ángulo. El 35 % ocupa 126°, no 35°.',
      videos: [['de-la-parte-al-angulo', '¿Qué ángulo le toca?']],
      ej: [
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 8)],
          make: w => { const [q, k] = [['el peso de una mochila', 2], ['la cantidad de materias aprobadas', 1], ['el número de camiseta', 0], ['la temperatura al mediodía', 2], ['la marca del celular', 0], ['la cantidad de mascotas', 1], ['el código postal', 0], ['el agua que toma una persona por día, en litros', 2], ['la cantidad de libros que tiene una casa', 1]][w]; return {
            q: `¿Qué clase de variable es ${q}?`, ok: k, ops: ['Cualitativa', 'Cuantitativa discreta', 'Cuantitativa continua'],
            pistas: ['¿Tiene sentido sumar esas respuestas?', 'Si es una cantidad, ¿se cuenta o se mide?'],
            err: [0, 1, 2].filter(i => i !== k).map(i => [i, k === 0 ? 'Nombra una categoría. Aunque sea un número, no es una cantidad.' : i === 0 ? 'La respuesta es una cantidad.' : k === 1 ? 'Se cuenta de a uno.' : 'Se mide, no se cuenta.']),
            por: ['Nombra una categoría.', 'Es una cantidad que se cuenta.', 'Es una cantidad que se mide.'][k] }; }
        },
        {
          tipo: 'num', ini: [60, 9], rnd: () => { const t = elegir(20, 25, 50, 60, 80, 200); let k; do k = azar(2, t - 3); while (k * 100 % t || t === 80 && k === 28 || k * 2 === t); return [t, k]; },
          make: (t, k) => ({
            q: `De ${t} encuestados, ${k} eligieron "a la mañana". ¿Cuál es la frecuencia relativa, como decimal?`, r: k / t,
            pistas: ['¿Qué parte del total es?', `{[${k}/${t}]}`],
            err: errs(k / t, [k, 'Esa es la frecuencia. Falta compararla con el total.'], [t / k, 'Está al revés: se divide por el total.'], [100 * k / t, 'Ese es el porcentaje.']),
            por: `{[${k}/${t}] = ${n(k / t)}}`
          })
        },
        {
          tipo: 'num', ini: [15], rnd: () => { let q; do q = 5 * azar(1, 17); while (q === 35 || q === 50); return [q]; },
          make: q => ({
            q: `Una categoría reúne el ${q} % de las respuestas. ¿Qué ángulo le toca en el gráfico circular?`, r: 3.6 * q, u: '°',
            pistas: ['El 100 % son los 360°.', `{${n(q / 100)} · 360}`],
            err: errs(3.6 * q, [q, 'Ese es el porcentaje.'], [1.8 * q, 'La vuelta completa tiene 360°, no 180°.'], [360 - 3.6 * q, 'Ese es el ángulo de las demás respuestas.']),
            por: `{${n(q / 100)} · 360 = ${n(3.6 * q)}}`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 2)],
          make: w => { const [q, a, b, c] = [['Para saber qué música prefiere un barrio, ¿a quiénes conviene preguntar?', 'A 200 personas en un recital de rock', 'A 50 vecinos elegidos al azar', 'A 90 alumnos de una escuela de tango'], ['Para saber cuánto deporte hacen los trabajadores de un hospital, ¿a quiénes conviene preguntar?', 'A los que van en bicicleta', 'A 30 sorteados de la lista de todo el personal', 'A los que están en un torneo interno'], ['Para saber si gusta la comida de un comedor escolar, ¿a quiénes conviene preguntar?', 'A los que piden repetir', 'A 40 sorteados entre todos los que comen ahí', 'A los que dejaron el plato lleno']][w]; return {
            q, ok: 1, ops: [a, b, c], pistas: ['¿La muestra se parece a la población?', '¿Quiénes no pueden salir elegidos?'],
            err: [[0, 'Es un grupo con una preferencia en común.'], [2, 'Es un grupo con una preferencia en común.']], por: 'Elegir al azar evita preferir a un grupo.' }; }
        },
        {
          tipo: 'txt', q: 'Dos barras muestran 60 y 66 votos, pero el eje empieza en 54 y la segunda parece el doble de la primera. ¿Qué pasó? ¿Cómo lo arreglás?',
          modelo: 'El ojo compara alturas, y las que se ven son 60 − 54 = 6 y 66 − 54 = 12. Por eso una parece el doble. En realidad 66 es solo un 10 % más que 60. Se arregla con el eje desde 0: ahí las alturas son proporcionales a los datos.',
          mirar: ['Calcula las alturas que se ven.', 'Propone empezar el eje en 0.']
        }
      ]
    })
  ],

  diag: [
    { t: 'centro', q: '¿Cuál es la mediana de 7, 2, 9, 3 y 14?', ok: 1, ops: ['9', '7', '35'], err: { 0: 'Ordená: 2, 3, 7, 9 y 14.', 2: 'Esa es la suma. Ordená y buscá el dato del medio.' } },
    { t: 'centro', q: 'Cuatro personas ganan $700.000 y una, $9.000.000. ¿Qué describe mejor un sueldo típico de ese grupo?', ok: 0, ops: ['La mediana', 'La media', 'Las dos igual'], err: { 1: 'El sueldo muy alto la corre: ninguno gana algo parecido.', 2: 'La media da $2.360.000 y la mediana, $700.000.' } },
    { t: 'histograma', q: `¿Qué datos entran en ${nom(5, 10)}?`, ok: 2, ops: ['Del 5 al 10, los dos incluidos', 'Los mayores que 5, hasta el 10', 'El 5 y los que siguen, sin llegar a 10'], err: { 0: 'El paréntesis no incluye el 10.', 1: 'El corchete incluye el 5 y el paréntesis no incluye el 10.' } },
    { t: 'histograma', q: `${nom(10, 30)} tiene 40 datos. Los anchos son distintos. ¿Qué altura lleva en el histograma?`, ok: 1, ops: ['40', '2', '20'], err: { 0: 'Falta dividir por el ancho.', 2: 'Ese es el ancho del intervalo.' } },
    { t: 'equilibrio', q: '¿Cuánto suman los desvíos de los datos respecto de la media?', ok: 0, ops: ['0', 'La media', 'Depende de la lista'], err: { 1: 'Los negativos compensan a los positivos.', 2: 'Pasa lo mismo en todas las listas.' } },
    { t: 'equilibrio', q: 'La media de tres números es 10. Dos son 8 y 9. ¿Cuál es el tercero?', ok: 2, ops: ['10', '11', '13'], err: { 0: 'Con 10, la suma sería 27. Tiene que ser 30.', 1: 'Hay que compensar 2 del primero y 1 del segundo.' } },
    { t: 'acumulada', q: 'Las frecuencias de tres intervalos seguidos son 4, 9 y 6. ¿Cuál es la acumulada al terminar el segundo?', ok: 1, ops: ['9', '13', '19'], err: { 0: 'Falta sumar los del primero.', 2: 'Ese es el total.' } },
    { t: 'acumulada', q: 'Hay 25 datos menores que 10 y 40 menores que 20. ¿Cuántos hay de 10 a 20?', ok: 0, ops: ['15', '40', '65'], err: { 1: 'Ahí también están los menores que 10.', 2: 'Los menores que 10 quedaron contados dos veces.' } },
    { t: 'dispersion', q: 'La media de 2, 6 y 10 es 6. ¿Cuál es el desvío medio?', ok: 2, ops: ['0', '8', m(fr(8, 3))], err: { 0: 'Las distancias van sin signo: 4, 0 y 4.', 1: 'Falta dividir por 3. Ese es también el rango.' } },
    { t: 'dispersion', q: 'A todos los datos se les suma 10. ¿Qué pasa con el desvío medio?', ok: 1, ops: ['Aumenta 10', 'No cambia', 'Se multiplica por 10'], err: { 0: 'La que aumenta 10 es la media.', 2: 'Eso pasa si multiplicás todos los datos.' } },
    ...conMat([
    { t: 'encuesta', q: '¿Qué clase de variable es el número de un documento?', ok: 2, ops: ['Cuantitativa discreta', 'Cuantitativa continua', 'Cualitativa'], err: { 0: 'No cuenta nada: sirve para identificar.', 1: 'No mide nada: sirve para identificar.' } },
    { t: 'encuesta', q: 'El 20 % de los encuestados eligió "sí". ¿Qué ángulo ocupa en el gráfico circular?', ok: 1, ops: ['20°', '72°', '36°'], err: { 0: 'Ese es el porcentaje. La vuelta entera tiene 360°.', 2: 'Ese es el 10 %.' } }
    ])
  ],

  examen: [
    {
      temas: ['centro'], q: ['Seis casas están en las cuadras 1, 4, 7, 9, 10 y 35.', ['Calculá la media y la mediana.', '¿Dónde conviene poner una garita para que la suma de las distancias sea la menor?', 'La casa de la 35 se muda a la 20. ¿Qué cambia?']],
      res: [`<b>a)</b> Media: ${m(`${fr(66, 6)} = 11`)}. Mediana: entre 7 y 9, 8.`, '<b>b)</b> En la mediana, 8. También en cualquier lugar entre la 7 y la 9.', '<b>c)</b> La media baja a 8,5. La mediana no cambia, y el mejor lugar tampoco.'],
      si: 'Explica por qué el dato lejano no mueve la mediana.', no: 'En b, elegir la media.'
    },
    {
      temas: ['histograma'], q: [`Se agruparon las distancias a la escuela, en cuadras: ${nom(0, 4)}, 10 estudiantes; ${nom(4, 8)}, 16; ${nom(8, 20)}, 18.`, ['¿En qué intervalo va quien vive a 8 cuadras?', 'Calculá la altura de cada rectángulo del histograma.', '¿Dónde están más juntos los datos?']],
      res: [`<b>a)</b> En ${nom(8, 20)}.`, `<b>b)</b> ${m('10 ÷ 4 = 2,5')}; ${m('16 ÷ 4 = 4')}; ${m('18 ÷ 12 = 1,5')}.`, `<b>c)</b> En ${nom(4, 8)}: es el rectángulo más alto.`],
      si: 'Divide por el ancho de cada intervalo.', no: 'Dibujar el tercero como el más alto porque tiene 18.'
    },
    {
      temas: ['acumulada'], q: [`Con los datos del ejercicio anterior (${nom(0, 4)}, 10; ${nom(4, 8)}, 16; ${nom(8, 20)}, 18):`, ['Armá la tabla de acumuladas.', '¿Cuántos viven a menos de 8 cuadras?', 'Estimá cuántos viven a menos de 14 cuadras. ¿Qué supusiste?']],
      res: ['<b>a)</b> En 4, 10; en 8, 26; en 20, 44.', '<b>b)</b> 26. Es exacto.', `<b>c)</b> 14 está en la mitad del tercer intervalo: ${m('26 + 9 = 35')}. Suponemos que los datos se reparten parejo.`],
      si: 'Distingue lo exacto de lo estimado.', no: 'En b, contestar 16.'
    },
    {
      temas: ['equilibrio'], q: ['Cinco amigos juntaron en promedio $4.000 cada uno. Cuatro pusieron $3.000, $2.500, $5.000 y $3.500.', ['¿Cuánto puso el quinto?', 'Comprobá que los desvíos suman 0.']],
      res: [`<b>a)</b> El total es ${m('5 · 4.000 = 20.000')}. El quinto puso ${m('20.000 − 14.000 = 6.000')}: $6.000.`, `<b>b)</b> ${m('−1.000 − 1.500 + 1.000 − 500 + 2.000 = 0')}.`],
      si: 'Usa el total o el equilibrio.', no: 'Contestar $4.000 porque es el promedio.'
    },
    {
      temas: ['dispersion'], q: ['Dos personas anotaron cuántos minutos esperaron el colectivo cinco días. Una: 7, 8, 9, 10 y 11. La otra: 1, 3, 9, 15 y 17.', ['Calculá la media, el rango y el desvío medio de cada una.', 'Escribí una frase que las compare.']],
      res: ['<b>a)</b> Las dos tienen media 9. Rangos: 4 y 16. Desvíos medios: 1,2 y 5,6.', '<b>b)</b> En promedio esperaron lo mismo, pero la espera de la segunda varió mucho más.'],
      si: 'Compara con un centro y una dispersión.', no: 'Decir que son iguales porque tienen la misma media.'
    },
    {
      temas: ['dispersion'], q: ['Las alturas de un grupo tienen media 1,6 m y desvío medio 0,08 m.', ['¿Cuánto valen en centímetros?', 'Todos se paran en un escalón de 20 cm. ¿Qué pasa con la media y con el desvío medio de la altura a la que quedan sus cabezas?']],
      res: ['<b>a)</b> 160 cm y 8 cm: todo se multiplica por 100.', '<b>b)</b> La media pasa a 180 cm. El desvío medio sigue siendo 8 cm.'],
      si: 'Distingue multiplicar de sumar.', no: 'En b, sumar 20 también al desvío medio.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[12].resumen = {
  centro: [
    ['La media', 'Es lo que le tocaría a cada uno si se repartiera el total en partes iguales.', '1, 3, 4, 6 y 16: {[30/5] = 6}.', 'La suma de los datos dividida por la cantidad.', 'Un dato muy alejado la mueve.'],
    ['La mediana', 'Es el dato del medio cuando la lista está ordenada.', '1, 3, 4, 6 y 16: es 4.', '', 'Si quedan dos en el medio, es la media de esos dos.'],
    ['Cuál usar', 'Si importa el total, la media. Si importa el caso típico y hay un dato muy alejado, la mediana.', 'Una parada para casas en 1, 3, 4, 6 y 16 conviene en la 4.', '', 'En la mediana, la suma de las distancias es la menor.']
  ],
  equilibrio: [
    ['Los desvíos se compensan', 'Lo que les falta a los datos bajos para llegar a la media es lo que les sobra a los altos.', 'Media 6: {−5 − 3 − 2 + 0 + 10 = 0}.', 'La suma de los desvíos es 0.', 'No hace falta que haya la misma cantidad de datos de cada lado.'],
    ['Encontrar un dato que falta', 'Multiplicá la media por la cantidad de datos: da el total. Después restá los que conocés.', 'Media 10 de tres datos, con 8 y 9: {3 · 10 − 17 = 13}.', '', '']
  ],
  histograma: [
    ['Qué incluye un intervalo', 'El corchete incluye ese extremo. El paréntesis no.', '[10; 20) tiene el 10 y no tiene el 20.', '[a; b): desde {a}, sin llegar a {b}.', ''],
    ['Altura en el histograma', 'Lo que muestra cuántos datos hay es el área, no la altura.', '18 datos en [20; 50): {18 ÷ 30 = 0,6}.', 'altura = {[frecuencia/ancho]}', 'Si todos los anchos son iguales, alcanza con la frecuencia.']
  ],
  acumulada: [
    ['Frecuencia acumulada', 'Es cuántos datos hay por debajo de un valor. Se suman los intervalos desde el primero.', '12, 20 y 18: las acumuladas son 12, 32 y 50.', '', 'Nunca baja.'],
    ['Cuántos hay entre dos valores', 'Restá las dos acumuladas.', 'Entre 10 y 20: {32 − 12 = 20}.', '', ''],
    ['Dónde está la mediana', 'Donde la acumulada llega a la mitad de los datos.', 'La mitad de 50 es 25: está entre 10 y 20.', '', '']
  ],
  dispersion: [
    ['Rango', 'Es la distancia entre el dato más chico y el más grande.', '4, 9, 10, 11 y 16: {16 − 4 = 12}.', 'rango = mayor − menor', 'Solo mira los extremos.'],
    ['Desvío medio', 'Es lo que se alejan los datos de la media, en promedio.', 'Media 10. Distancias 6, 1, 0, 1 y 6:<br>{[14/5] = 2,8}', 'La suma de las distancias a la media dividida por la cantidad.', 'Las distancias van sin signo.'],
    ['Si cambian todos los datos', 'Al sumar lo mismo a todos, los datos se corren juntos y no se separan. Al multiplicar, se separan más.', 'Con 5 más en cada dato, sigue 2,8. Con el doble, {2 · 2,8 = 5,6}.', 'Sumar: no cambia.<br>Multiplicar por {k} positivo: se multiplica por {k}.', '']
  ],
  encuesta: [
    ['A quién se le pregunta', 'La población es el conjunto completo. La muestra es una parte, y conviene elegirla al azar.', '80 encuestados de 600 inscriptos.', '', 'La muestra tiene que parecerse a la población.'],
    ['De la frecuencia al ángulo', 'La frecuencia relativa es la parte del total. En el gráfico circular ocupa esa misma parte de la vuelta.', '28 de 80: {[28/80] = 0,35}. Es el 35 % y ocupa {0,35 · 360 = 126} grados.', 'frecuencia relativa = frecuencia ÷ total', 'Las frecuencias relativas suman 1 y los ángulos, 360°.']
  ]
};
CAPS[12].figs = { centro: 1, equilibrio: 0, histograma: 1, acumulada: 0, dispersion: 1, encuesta: 1 };
