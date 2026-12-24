// Capítulo 11
CAPS[11] = (() => {
const v4 = v => +v.toFixed(4), ap = `Usá ${m('π ≈ 3,14')}.`, kp = k => `${k === 1 ? '' : n(k)}π`;
const el = (cx, cy, rx, ry, c = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" class="${c}"/>`;
const cil = (cx, y, r, h, e = r * .28) => el(cx, y + h, r, e, 'g') + `<path class="nada" d="M${cx - r} ${y}V${y + h}M${cx + r} ${y}V${y + h}"/>` + el(cx, y, r, e, 'nada');
const cono = (cx, y, r, h, e = r * .28) => el(cx, y + h, r, e, 'g') + L(cx - r, y + h, cx, y) + L(cx + r, y + h, cx, y);
return {
  num: 11, titulo: 'Cuerpos geométricos: volumen, rectas y planos', corto: 'pirámides y cuerpos redondos',
  mapa: [['cilindro', 'espacio'], ['piramide', 'cortes'], ['cono', 'esfera']],
  fuera: 'Quedan en el libro las pruebas de los volúmenes (secciones 2.1 a 2.3 y 4, páginas 145 a 147, 149 y 150), la recta perpendicular a un plano (sección 5.1, páginas 152 y 153) y los cuerpos con más de un tipo de caras (sección 6, páginas 156 y 157), con el video "Cómo nace una pelota".',
  previo: 'Este capítulo usa el <a href="#10/area">área del círculo</a> y los <a href="#10/arcos">sectores</a> (capítulo 10), el volumen del prisma (Matemática 1, capítulo 11) y Pitágoras (capítulo 4).',
  pregunta: 'un cucurucho y un vaso cilíndrico tienen la misma boca y la misma altura. ¿Cuántos cucuruchos llenan el vaso?',

  temas: [
    {
      id: 'cilindro', t: 'Pilas y cilindros', sec: 'Sección 1', pag: '142 a 144', antes: [],
      meta: 'Calcular el volumen de un cilindro y la superficie de su costado.',
      esencial: [
        ['Inclinar una pila no cambia su volumen.', 'Tiene las mismas capas. La altura se mide en vertical.'],
        ['El volumen del cilindro es el área de la base por la altura.', m('V = πr²h')],
        ['El costado se desenrolla en un rectángulo.', `Mide ${m('2πr')} de largo y ${m('h')} de alto.`],
        ['Si dos cuerpos tienen la misma altura y cortes de igual área a cada altura, ocupan lo mismo.', 'Se llama principio de Cavalieri.']
      ],
      fig: () => { let s = ''; for (let i = 0; i < 7; i++) s += el(80, 108 - i * 13, 34, 9, 'g') + el(196 + i * 9, 108 - i * 13, 34, 9, 'g'); return svg(340, 142, s + L(300, 117, 300, 21, 'eje') + T(312, 74, 'h', 'f') + T(80, 138, 'recta') + T(222, 138, 'inclinada'), 'Dos pilas con las mismas monedas, una recta y otra inclinada. Tienen la misma altura vertical'); },
      ejemplo: {
        t: 'Una lata tiene 5 cm de radio y 10 cm de altura. ¿Cuánto entra? ¿Cuánto papel lleva la etiqueta del costado?',
        pasos: [
          ['π · 5² = 25π', 'El área de la base.'],
          ['25π · 10 = 250π', 'Por la altura.'],
          ['3,14 · 250 = 785', 'Entran unos 785 cm³.'],
          ['2π · 5 · 10 = 100π', 'La etiqueta es un rectángulo: unos 314 cm².']
        ]
      },
      cuidado: 'En un cilindro inclinado, la altura no es el largo del costado. Se mide en vertical.',
      videos: [['inclinar-una-pila', 'Inclinar una pila']],
      ej: [
        {
          tipo: 'num', ini: [3, 8], rnd: () => [azar(2, 10), azar(3, 15)],
          make: (r, h) => ({
            q: `¿Cuál es el volumen de un cilindro de ${r} cm de radio y ${h} cm de altura? ${ap}`, r: v4(3.14 * r * r * h), u: 'cm³',
            pistas: ['Empezá por el área de la base.', m(`3,14 · ${r}² · ${h}`)],
            err: [[v4(3.14 * 2 * r * h), 'Eso es la superficie del costado.'], [v4(3.14 * 4 * r * r * h), 'Usaste el diámetro.']].filter(e => e[0] !== v4(3.14 * r * r * h)),
            por: `${m(`3,14 · ${r * r} · ${h} = ${n(v4(3.14 * r * r * h))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [12, 9], rnd: () => [azar(2, 12) * 2, azar(5, 25)],
          make: (d, h) => ({
            q: `Un tubo de cartón tiene ${d} cm de diámetro y ${h} cm de largo. ¿Cuánto cartón lleva el costado? ${ap}`, r: v4(3.14 * d * h), u: 'cm²',
            pistas: ['Imaginá que lo cortás a lo largo y lo desenrollás.', `Un lado mide ${h} cm. El otro, la circunferencia: ${m(`3,14 · ${d}`)}.`],
            err: [[v4(3.14 * 2 * d * h), 'El dato ya es el diámetro.'], [v4(3.14 * d * d / 4 * h), 'Eso es el volumen.']].filter(e => e[0] !== v4(3.14 * d * h)),
            por: `${m(`3,14 · ${d} · ${h} = ${n(v4(3.14 * d * h))}`)}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: 'Una pila de 20 fichas iguales se inclina sin caerse. ¿Qué cambia?', ok: 1, ops: ['El volumen aumenta, porque el costado es más largo', 'No cambian ni el volumen ni la altura vertical', 'El volumen no cambia, pero la altura vertical sí'],
            pistas: ['¿Cambió alguna ficha?', '¿Cuántas fichas hay una encima de otra?'],
            err: [[0, 'El costado se alarga, pero las fichas son las mismas.'], [2, 'Sigue habiendo 20 fichas una sobre otra.']],
            por: 'Son las mismas fichas, una encima de la otra.'
          })
        },
        {
          tipo: 'op', ini: [4, 10], rnd: () => { let a, b; do { a = azar(2, 9); b = azar(3, 12); } while (a === b); return [a, b]; },
          make: (a, b) => {
            const V = a * a * b, W = b * b * a, ok = V > W ? 0 : 1; return {
              q: `Vaso 1: radio ${a} cm y altura ${b} cm. Vaso 2: radio ${b} cm y altura ${a} cm. ¿En cuál entra más?`, ok, ops: ['En el 1', 'En el 2', 'En los dos lo mismo'],
              pistas: ['El radio va al cuadrado y la altura no.', `El primero mide ${m(kp(V))} cm³.`],
              err: [[1 - ok, `Miden ${m(kp(V))} y ${m(kp(W))} cm³.`], [2, 'No es lo mismo: el radio va al cuadrado.']],
              por: `${m(`${kp(V)} ${V > W ? '>' : '<'} ${kp(W)}`)}. El radio pesa más que la altura.`
            };
          }
        },
        {
          tipo: 'txt', q: 'Dos cuerpos tienen la misma altura y la misma base, pero uno se va afinando hacia arriba. ¿Se puede asegurar que ocupan lo mismo?',
          modelo: 'No. Para asegurarlo, los cortes tienen que tener la misma área a cada altura, no solo en la base. En el que se afina, los cortes de arriba son más chicos.',
          mirar: ['Pide cortes iguales a cada altura.', 'Dice que los cortes de arriba son distintos.']
        }
      ]
    },
    {
      id: 'espacio', t: 'Rectas en el espacio', sec: 'Secciones 5 y 5.1', pag: '151 a 153', antes: [],
      meta: 'Decidir si dos rectas se cortan, son paralelas o son alabeadas.',
      esencial: [
        ['En el espacio, dos rectas distintas se cortan, son paralelas o son alabeadas.', ''],
        ['Alabeadas: no se cortan ni son paralelas.', 'Ningún plano contiene a las dos.'],
        ['Tres puntos no alineados fijan un plano.', 'Por eso una mesa de tres patas no se mueve.'],
        ['Una recta es perpendicular a un plano si lo es a dos rectas del plano que pasan por su pie.', '']
      ],
      fig: () => svg(340, 176, R(70, 58, 130, 90, 'nada') + L(70, 58, 120, 22) + L(200, 58, 250, 22) + L(120, 22, 250, 22) + L(200, 148, 250, 112) + L(250, 22, 250, 112) + `<path class="eje" d="M70 148L120 112H250M120 112V22"/>` + [['A', 58, 156], ['B', 206, 164], ['C', 262, 118], ['D', 110, 106], ['E', 58, 58], ['F', 192, 74], ['G', 262, 22], ['H', 112, 16]].map(([t, a, b]) => T(a, b, t, 'f')).join(''), 'Caja con base ABCD y tapa EFGH. E está arriba de A, F de B, G de C y H de D'),
      ejemplo: {
        t: 'En la caja del dibujo, ¿cómo son AE y BC? ¿Y AE y CG?',
        pasos: [
          ['AE y BC no se cortan', 'Una es vertical a la izquierda; la otra está en el piso, a la derecha.'],
          ['No son paralelas', 'Tienen distinta dirección.'],
          ['Son alabeadas', 'Ningún plano contiene a las dos.'],
          ['AE y CG son paralelas', 'Las dos son verticales. El plano que las contiene corta la caja en diagonal.']
        ]
      },
      cuidado: 'Que dos rectas no se corten no alcanza para decir que son paralelas.',
      videos: [['cruce-que-no-es', '¿Se cortan o no?']],
      ej: [
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 8)],
          make: t => {
            const [a, b, ok] = [['AB', 'CG', 2], ['EF', 'DC', 1], ['AD', 'DH', 0], ['BC', 'EF', 2], ['AD', 'FG', 1], ['EH', 'BF', 2], ['FG', 'CG', 0], ['DH', 'BF', 1], ['HG', 'AE', 2]][t], ex = ['Tienen un vértice en común.', 'Tienen la misma dirección.', 'No tienen puntos en común y sus direcciones son distintas.'][ok];
            return {
              q: `Una caja tiene base ABCD y tapa EFGH, con E arriba de A, F de B, G de C y H de D. ¿Cómo son las rectas ${a} y ${b}?`, ok, ops: ['Se cortan', 'Son paralelas', 'Son alabeadas'],
              pistas: ['Dibujá la caja y marcá las dos aristas.', '¿Comparten un punto? ¿Tienen la misma dirección?'],
              err: [0, 1, 2].filter(i => i !== ok).map(i => [i, ex]), por: ex
            };
          }
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: '¿Por qué una mesa de tres patas nunca se mueve, aunque el piso esté torcido?', ok: 0, ops: ['Por tres puntos no alineados pasa un plano', 'Porque pesa menos', 'Porque sus patas son paralelas'],
            pistas: ['Pensá en las puntas de las patas.', '¿Qué fijan tres puntos no alineados?'],
            err: [[1, 'El peso no decide si apoyan las tres puntas.'], [2, 'Las de una mesa de cuatro patas también lo son.']],
            por: 'Las tres puntas están siempre en un mismo plano. Con cuatro, una puede quedar afuera.'
          })
        },
        {
          tipo: 'num', ini: [0], rnd: null,
          make: () => ({
            q: 'En una caja, ¿cuántas aristas son paralelas a una dada, sin contarla?', r: 3,
            pistas: ['Elegí una arista vertical.', '¿Cuántas aristas verticales hay en total?'],
            err: [[4, 'No cuentes la que elegiste.'], [1, 'Hay más: buscá en todas las caras.']],
            por: 'Las aristas van de a 4 en cada dirección. Quedan 3.'
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: 'Querés poner un mástil perpendicular al piso. ¿Qué alcanza con controlar?', ok: 1, ops: ['Que sea perpendicular a una línea del piso', 'Que sea perpendicular a dos líneas del piso que pasan por su pie', 'Que toque el piso en un punto'],
            pistas: ['Con una sola línea, ¿puede quedar inclinado hacia un costado?', '¿Cuántas direcciones hay que controlar?'],
            err: [[0, 'Puede quedar inclinado en la otra dirección.'], [2, 'Un mástil torcido también lo toca en un punto.']],
            por: 'Con dos rectas del plano que pasan por el pie alcanza.'
          })
        },
        {
          tipo: 'txt', q: 'Buscá en el lugar donde estás dos rectas alabeadas. Explicá cómo sabés que lo son.',
          modelo: 'Por ejemplo, el borde de arriba de una pared y el borde vertical de una puerta en la pared de enfrente. No se cortan, aunque las prolongue, y no tienen la misma dirección: una es horizontal y la otra, vertical.',
          mirar: ['Dice que no se cortan.', 'Dice que tienen distinta dirección.']
        }
      ]
    },
    {
      id: 'piramide', t: 'Volumen de la pirámide', sec: 'Sección 2', pag: '144 a 147', antes: ['cilindro'],
      meta: 'Calcular el volumen de una pirámide y explicar de dónde sale el tercio.',
      esencial: [
        ['Un cubo se parte en tres pirámides iguales.', 'Cada una es un tercio.'],
        ['Toda pirámide ocupa un tercio del prisma de igual base y altura.', m(`V = ${fr('Área de la base · h', 3)}`)],
        ['La altura va del vértice al plano de la base, en perpendicular.', 'No es una arista inclinada.'],
        ['Mover el vértice sin cambiar la altura no cambia el volumen.', '']
      ],
      fig: () => { const c = (X, Y, k) => R(X, Y + k * .4, k, k, 'nada') + P([[X, Y + k * .4], [X + k * .5, Y], [X + k * 1.5, Y], [X + k, Y + k * .4]], 'nada') + P([[X + k, Y + k * .4], [X + k * 1.5, Y], [X + k * 1.5, Y + k], [X + k, Y + k * 1.4]], 'nada'); const b = [[196, 116], [262, 116], [298, 88], [232, 88]], v = [247, 20]; return svg(340, 146, c(28, 20, 68) + `<path class="eje" d="M28 115.2L62 88H130M62 88V20"/>` + P(b, 'g') + b.map((q, i) => L(...q, ...v, i === 3 ? 'eje' : '')).join('') + L(247, 20, 247, 102, 'eje') + T(240, 101, 'h', 'f') + T(74, 138, 'prisma') + T(247, 138, 'un tercio'), 'Un prisma y una pirámide de igual base y altura. La pirámide ocupa un tercio'); },
      ejemplo: {
        t: 'Una pirámide tiene base cuadrada de 9 cm de lado y 7 cm de altura. ¿Cuál es su volumen?',
        pasos: [
          ['9 · 9 = 81', 'El área de la base.'],
          ['81 · 7 = 567', 'El prisma de igual base y altura.'],
          ['567 ÷ 3 = 189', 'La pirámide es un tercio: 189 cm³.']
        ]
      },
      cuidado: 'Se divide por 3, no por 2. El 2 es para el triángulo, que es una figura plana.',
      videos: [['cubo-en-piramides', 'Un cubo en tres pirámides']],
      ej: [
        {
          tipo: 'num', ini: [8, 5, 9], rnd: () => { let a, b, h; do { a = azar(3, 12); b = azar(3, 12); h = azar(4, 15); } while (a * b * h % 3); return [a, b, h]; },
          make: (a, b, h) => ({
            q: `Una pirámide tiene base rectangular de ${a} cm por ${b} cm y ${h} cm de altura. ¿Cuál es su volumen?`, r: a * b * h / 3, u: 'cm³',
            pistas: ['¿Cuánto ocupa la caja de igual base y altura?', `Un tercio de ${a * b * h}.`],
            err: [[a * b * h, 'Ese es el prisma. La pirámide es un tercio.'], [a * b * h / 2, 'Se divide por 3.']],
            por: `${m(`${fr(`${a} · ${b} · ${h}`, 3)} = ${a * b * h / 3}`)}.`
          })
        },
        {
          tipo: 'num', ini: [57], rnd: () => [azar(6, 60)],
          make: v => ({
            q: `Una pirámide y un prisma tienen la misma base y la misma altura. La pirámide ocupa ${v} cm³. ¿Y el prisma?`, r: 3 * v, u: 'cm³',
            pistas: ['¿Qué parte del prisma es la pirámide?', '¿Cuántas pirámides así llenan el prisma?'],
            err: [[v / 3, 'Es al revés: la pirámide es la más chica.'], [2 * v, 'Hacen falta tres pirámides, no dos.']].filter(e => Math.abs(e[0] * 1e4 - Math.round(e[0] * 1e4)) < 1e-6),
            por: `${m(`3 · ${v} = ${3 * v}`)}.`
          })
        },
        {
          tipo: 'num', ini: [30, 120], rnd: () => { const b = azar(4, 20) * 3, h = azar(4, 15); return [b, b * h / 3]; },
          make: (b, v) => ({
            q: `Una pirámide tiene ${b} cm² de base y ${v} cm³ de volumen. ¿Cuál es su altura?`, r: 3 * v / b, u: 'cm',
            pistas: ['El triple del volumen es base por altura.', m(`${b} · h = ${3 * v}`)],
            err: [[v / b, 'Falta multiplicar el volumen por 3.']].filter(e => Math.abs(e[0] * 1e4 - Math.round(e[0] * 1e4)) < 1e-6),
            por: `${m(`${fr(`${b} · ${3 * v / b}`, 3)} = ${v}`)}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: 'El vértice de una pirámide se corre hacia un costado, a la misma altura. ¿Qué pasa con el volumen?', ok: 2, ops: ['Aumenta, porque las aristas son más largas', 'Baja, porque queda torcida', 'No cambia'],
            pistas: ['¿Cambió la base? ¿Cambió la altura?', 'Los cortes a cada altura tienen la misma área.'],
            err: [[0, 'Algunas aristas se alargan, pero la altura es la misma.'], [1, 'Tiene la misma base y la misma altura.']],
            por: 'La base y la altura son las mismas.'
          })
        },
        {
          tipo: 'txt', q: 'Alguien dice que la pirámide es la mitad del prisma, "como el triángulo es la mitad del rectángulo". ¿Cómo le mostrás que no?',
          modelo: 'Un cubo se parte en tres pirámides iguales, con el vértice en una misma esquina y una cara del cubo como base cada una. Las tres llenan el cubo, así que cada una es un tercio, no la mitad.',
          mirar: ['Usa el cubo partido en tres.', 'Dice que las tres son iguales.']
        }
      ]
    },
    {
      id: 'cono', t: 'Volumen y área del cono', sec: 'Sección 3', pag: '147 y 148', antes: ['piramide'],
      meta: 'Calcular el volumen de un cono, su generatriz y su costado.',
      esencial: [
        ['El cono ocupa un tercio del cilindro de igual base y altura.', m(`V = ${fr('πr²h', 3)}`)],
        ['La generatriz va del vértice al borde de la base.', `Con Pitágoras: ${m(`g = ${raiz('r² + h²')}`)}.`],
        ['El costado se abre en un sector de radio g.', 'Su arco es la circunferencia de la base.'],
        ['El área del costado es π por el radio por la generatriz.', m('πrg')]
      ],
      fig: () => svg(340, 150, cono(80, 14, 48, 104) + L(80, 14, 80, 118, 'eje') + L(80, 118, 128, 118) + T(70, 76, 'h', 'f') + T(102, 112, 'r', 'f') + T(116, 62, 'g', 'f') + `<path class="g" d="M250 24L171.6 99.6A109 109 0 0 0 328.4 99.6Z"/>` + T(200, 58, 'g', 'f') + T(250, 148, 'arco = 2πr'), 'Un cono con su radio, su altura y su generatriz, y el costado abierto en un sector'),
      ejemplo: {
        t: 'Un cono tiene 5 cm de radio y 12 cm de altura. Calculamos el volumen, la generatriz y el costado.',
        pasos: [
          [`${fr('π · 5² · 12', 3)} = 100π`, 'El volumen: unos 314 cm³.'],
          ['5² + 12² = 169', 'El radio, la altura y la generatriz forman un triángulo rectángulo.'],
          [`g = ${raiz(169)} = 13`, 'La generatriz mide 13 cm.'],
          ['π · 5 · 13 = 65π', 'El costado: unos 204,1 cm².']
        ]
      },
      cuidado: 'En el volumen va la altura. En el costado va la generatriz. No son iguales.',
      videos: [['sector-y-cono', 'Del sector al cono']],
      ej: [
        {
          tipo: 'num', ini: [3, 10], rnd: () => { let r, h; do { r = azar(2, 9); h = azar(3, 15); } while (r * r * h % 3); return [r, h]; },
          make: (r, h) => ({
            q: `¿Cuál es el volumen de un cono de ${r} cm de radio y ${h} cm de altura? ${ap}`, r: v4(3.14 * r * r * h / 3), u: 'cm³',
            pistas: ['¿Cuánto ocupa el cilindro de igual base y altura?', `Un tercio de ${m(`3,14 · ${r}² · ${h}`)}.`],
            err: [[v4(3.14 * r * r * h), 'Ese es el cilindro. El cono es un tercio.'], [v4(3.14 * r * r * h / 2), 'Se divide por 3.']],
            por: `${m(`${fr(`3,14 · ${r * r} · ${h}`, 3)} = ${n(v4(3.14 * r * r * h / 3))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [8, 15, 17], rnd: () => { const [a, b, c] = elegir([3, 4, 5], [4, 3, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [12, 5, 13], [15, 8, 17]), k = azar(1, 3); return [a * k, b * k, c * k]; },
          make: (r, h, g) => ({
            q: `Un cono tiene ${r} cm de radio y ${h} cm de altura. ¿Cuánto mide su generatriz?`, r: g, u: 'cm',
            pistas: ['Buscá un triángulo rectángulo adentro del cono.', m(`${r}² + ${h}² = ${n(g * g)}`)],
            err: [[r + h, 'Sumaste los catetos. Hace falta Pitágoras.'], [g * g, 'Falta la raíz cuadrada.']],
            por: `${m(`${raiz(g * g)} = ${g}`)}.`
          })
        },
        {
          tipo: 'num', ini: [4, 11], rnd: () => { const r = azar(2, 10); return [r, r + azar(2, 12)]; },
          make: (r, g) => ({
            q: `Un gorro de cono tiene ${r} cm de radio y ${g} cm de generatriz. ¿Cuánto cartón lleva, sin contar pegado? ${ap}`, r: v4(3.14 * r * g), u: 'cm²',
            pistas: ['El gorro no tiene base: es solo el costado.', m(`3,14 · ${r} · ${g}`)],
            err: [[v4(3.14 * r * g + 3.14 * r * r), 'El gorro no lleva tapa.'], [v4(3.14 * 2 * r * g), 'No va el 2: el sector es arco por radio, dividido 2.']],
            por: `${m(`3,14 · ${r} · ${g} = ${n(v4(3.14 * r * g))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [90, 16], rnd: () => { const [g, k] = elegir([90, 4], [60, 6], [180, 2], [72, 5], [45, 8], [120, 3]); return [g, k * azar(2, 5)]; },
          make: (a, g) => ({
            q: `Con un sector de ${a}° y ${g} cm de radio se arma un cono. ¿Cuánto mide el radio de su boca?`, r: g * a / 360, u: 'cm',
            pistas: [`¿Qué parte de la vuelta es ${a}°?`, 'El arco se enrolla sobre la circunferencia de la boca.'],
            err: [[g, 'Ese es el radio del sector: es la generatriz del cono.'], [g * a / 180, 'La vuelta entera tiene 360°.']].filter(e => e[0] !== g * a / 360),
            por: `${m(`${simple(a, 360)} · ${g} = ${n(g * a / 360)}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Un cono y un cilindro tienen la misma base y ocupan el mismo volumen. ¿Qué relación hay entre sus alturas? ¿Por qué?',
          modelo: 'La altura del cono es el triple. Con la misma altura, el cono ocuparía un tercio. Para llegar al mismo volumen tiene que ser tres veces más alto.',
          mirar: ['Dice que la del cono es el triple.', 'Lo relaciona con el tercio.']
        }
      ]
    },
    {
      id: 'esfera', t: 'Volumen y superficie de la esfera', sec: 'Sección 4', pag: '149 a 151', antes: ['piramide'],
      meta: 'Calcular el volumen y la superficie de una esfera.',
      esencial: [
        ['Media esfera ocupa dos tercios del cilindro de igual radio y altura r.', 'Es el cilindro menos un cono.'],
        ['La esfera entera es el doble.', m(`V = ${fr(4, 3)}πr³`)],
        ['Su superficie es cuatro veces el círculo del mismo radio.', m('S = 4πr²')],
        ['Una pelota ocupa dos tercios de la lata donde entra justa.', '']
      ],
      fig: () => svg(340, 158, cil(90, 22, 50, 100, 13) + C(90, 72, 50, 'g') + el(90, 72, 50, 13, 'eje') + L(90, 72, 140, 72) + T(116, 66, 'r', 'f') + L(156, 22, 156, 122, 'eje') + T(174, 76, '2r', 'f') + T(258, 62, 'La pelota ocupa') + T(258, 80, 'dos tercios', 'f') + T(258, 98, 'de la lata'), 'Una pelota adentro de una lata cilíndrica del mismo radio y altura 2r'),
      ejemplo: {
        t: 'Una bola tiene 6 cm de radio. ¿Cuánto ocupa? ¿Cuánta pintura hace falta para cubrirla?',
        pasos: [
          ['6³ = 216', 'El radio al cubo.'],
          [`${fr(4, 3)} · 216 = 288`, 'Por 4 y dividido 3.'],
          ['V = 288π', 'Unos 904,32 cm³.'],
          ['S = 4π · 36 = 144π', 'La superficie: unos 452,16 cm².']
        ]
      },
      cuidado: `En el volumen, el radio va al cubo: ${m('6³ = 6 · 6 · 6')}. En la superficie, al cuadrado.`,
      videos: [['esfera-por-cortes', 'La esfera, corte por corte']],
      ej: [
        {
          tipo: 'num', ini: [3], rnd: () => [elegir(3, 6, 9, 12, 15)],
          make: r => ({
            q: `¿Cuál es el volumen de una esfera de ${r} cm de radio? ${ap}`, r: v4(3.14 * 4 * r ** 3 / 3), u: 'cm³',
            pistas: [`Calculá primero ${m(`${r}³`)}.`, m(`${fr(4, 3)} · 3,14 · ${n(r ** 3)}`)],
            err: [[v4(3.14 * 4 * r * r), 'Eso es la superficie.'], [v4(3.14 * 2 * r ** 3 / 3), 'Eso es media esfera.'], [v4(3.14 * 4 * r ** 3), 'Falta dividir por 3.']].filter(e => e[0] !== v4(3.14 * 4 * r ** 3 / 3)),
            por: `${m(`${fr(4, 3)} · ${n(r ** 3)} = ${n(4 * r ** 3 / 3)}`)}, y ${m(`3,14 · ${n(4 * r ** 3 / 3)} = ${n(v4(3.14 * 4 * r ** 3 / 3))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [5], rnd: () => [azar(2, 15)],
          make: r => ({
            q: `¿Cuál es la superficie de una pelota de ${r} cm de radio? ${ap}`, r: v4(3.14 * 4 * r * r), u: 'cm²',
            pistas: ['Son cuatro círculos del mismo radio.', m(`4 · 3,14 · ${r}²`)],
            err: [[v4(3.14 * r * r), 'Eso es un solo círculo. Son cuatro.'], [v4(3.14 * 4 * r * 2), `${r}² es ${r} · ${r}.`]].filter(e => e[0] !== v4(3.14 * 4 * r * r)),
            por: `${m(`4 · 3,14 · ${r * r} = ${n(v4(3.14 * 4 * r * r))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [450], rnd: () => [azar(10, 90) * 6],
          make: v => ({
            q: `Una pelota entra justa en una lata de ${v} cm³. ¿Cuánto ocupa la pelota?`, r: 2 * v / 3, u: 'cm³',
            pistas: ['¿Qué parte de la lata ocupa?', `Dos tercios de ${v}.`],
            err: [[v / 3, 'Eso es lo que queda libre.'], [v / 2, 'No es la mitad: son dos tercios.']],
            por: `${m(`${fr(2, 3)} · ${v} = ${2 * v / 3}`)}.`
          })
        },
        {
          tipo: 'num', ini: [3], rnd: () => [azar(3, 10)],
          make: k => ({
            q: `El radio de una esfera se multiplica por ${k}. ¿Por cuánto se multiplican su superficie y su volumen?`, r: [k * k, k ** 3], rot: ['Superficie', 'Volumen'],
            pistas: ['¿A qué potencia está el radio en cada fórmula?', `Son ${m(`${k}²`)} y ${m(`${k}³`)}.`],
            err: [[[k, k], 'Eso pasa con los largos.'], [[k ** 3, k * k], 'Están al revés.'], [[k * k, k * k], 'En el volumen, el radio va al cubo.']],
            por: `${m(`${k}² = ${k * k}`)} y ${m(`${k}³ = ${n(k ** 3)}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Con una bola de plastilina se hacen 8 bolitas iguales. ¿Cómo es el radio de cada una? ¿Hace falta más papel para envolver la bola grande o las 8 bolitas, una por una?',
          modelo: 'El radio es la mitad: así el volumen de cada una es un octavo. La superficie de cada bolita es un cuarto de la grande. Las 8 juntas suman el doble, así que llevan más papel.',
          mirar: ['Dice que el radio es la mitad.', 'Compara las superficies: un cuarto cada una, ocho veces.']
        }
      ]
    },
    {
      id: 'cortes', t: 'Cortar un cuerpo con un plano', sec: 'Sección 5.2', pag: '153 a 155', antes: ['espacio'],
      meta: 'Anticipar qué figura aparece en un corte y calcular la diagonal de una caja.',
      esencial: [
        ['El corte de un cubo es un polígono.', 'Tiene tantos lados como caras atraviesa el plano: entre 3 y 6.'],
        ['Cilindro: paralelo a la base, un círculo; si contiene al eje, un rectángulo.', ''],
        ['Cono: paralelo a la base, un círculo más chico; si contiene al eje, un triángulo isósceles.', ''],
        ['Si el plano está inclinado y corta todo el costado, el borde es una elipse.', 'Vale para los dos, sin tocar las bases.'],
        ['El corte de una esfera es siempre un círculo.', 'El más grande pasa por el centro.']
      ],
      fig: () => svg(340, 176, P([[70, 148], [250, 112], [250, 22], [70, 58]], 'g') + R(70, 58, 130, 90, 'nada') + L(70, 58, 120, 22) + L(200, 58, 250, 22) + L(120, 22, 250, 22) + L(200, 148, 250, 112) + `<path class="eje" d="M70 148L120 112H250M120 112V22M70 148L250 112"/>` + L(70, 148, 250, 22, 'gr') + T(135, 166, '6', 'f') + T(236, 142, '2', 'f') + T(262, 72, '9', 'f') + T(150, 84, 'd', 'f'), 'Caja de 6 por 2 por 9. El plano que contiene dos aristas verticales opuestas la corta en un rectángulo, y su diagonal es la de la caja'),
      ejemplo: {
        t: '¿Cuánto mide la diagonal de una caja de 6 cm por 2 cm por 9 cm?',
        pasos: [
          ['Un rectángulo', 'Es el corte que contiene dos aristas verticales opuestas. Su diagonal es la de la caja.'],
          ['6² + 2² = 40', 'El cuadrado de la diagonal de la base, con Pitágoras.'],
          ['<i>d</i>² = 40 + 9² = 121', 'Pitágoras otra vez: la altura es perpendicular a la diagonal de la base.'],
          ['<i>d</i> = 11', 'La diagonal mide 11 cm.']
        ]
      },
      cuidado: 'Un plano corta a cada cara, a lo sumo, en un segmento. Por eso el corte de un cubo no puede tener más de 6 lados.',
      videos: [['cortar-un-cubo', 'Cortar un cubo']],
      ej: [
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 5)],
          make: t => {
            const [q, ok, ops, por] = [
              ['Un plano contiene al eje de un cono recto. ¿Qué figura es el corte?', 1, ['Un círculo', 'Un triángulo isósceles', 'Un rectángulo'], 'Pasa por el vértice y por un diámetro de la base. Los dos bordes inclinados son iguales.'],
              ['Un plano corta un cilindro recto, paralelo a la base. ¿Qué figura es el corte?', 0, ['Un círculo igual a la base', 'Un círculo más chico', 'Un rectángulo'], 'A cualquier altura, el cilindro tiene el mismo ancho.'],
              ['Un plano contiene al eje de un cilindro recto. ¿Qué figura es el corte?', 2, ['Un círculo', 'Un triángulo isósceles', 'Un rectángulo'], 'Dos lados son diámetros de las bases y los otros dos, la altura.'],
              ['Un plano corta un cono recto entre la base y el vértice, paralelo a la base. ¿Qué figura es el corte?', 1, ['Un círculo igual a la base', 'Un círculo más chico', 'Un triángulo'], 'El cono se achica hacia el vértice.'],
              ['Un plano corta una esfera sin pasar por el centro. ¿Qué figura es el corte?', 0, ['Un círculo', 'Una figura limitada por una elipse', 'Depende de la inclinación'], 'La esfera es igual desde todos lados: cualquier corte es un círculo.'],
              ['Un plano inclinado corta un cilindro recto sin tocar las bases. ¿Qué borde tiene el corte?', 2, ['Una circunferencia', 'Un rectángulo', 'Una elipse'], 'Es más largo en la dirección en que se inclina.']][t];
            return { q, ok, ops, pistas: ['Imaginá que lo cortás con un cuchillo.', '¿El plano toca las bases? ¿Pasa por el eje?'], err: [0, 1, 2].filter(i => i !== ok).map(i => [i, por]), por };
          }
        },
        {
          tipo: 'num', ini: [5], rnd: () => [elegir(4, 5, 6)],
          make: k => ({
            q: `Un plano corta un cubo y el corte tiene ${k} lados. ¿Cuántas caras del cubo no atraviesa?`, r: 6 - k,
            pistas: ['¿De dónde sale cada lado del corte?', `Hay un lado por cada cara atravesada. El cubo tiene 6 caras.`],
            err: [[k, 'Esas son las que atraviesa.'], [12 - k, 'El cubo tiene 12 aristas, pero 6 caras.']],
            por: `Atraviesa ${k} de las 6 caras.`
          })
        },
        {
          tipo: 'num', ini: [2, 3, 6, 7], rnd: () => { const [a, b, c, d] = elegir([1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [6, 6, 7, 11], [2, 5, 14, 15], [2, 10, 11, 15], [2, 4, 4, 6]), k = d < 8 ? azar(1, 3) : 1; return [a * k, b * k, c * k, d * k]; },
          make: (a, b, c, d) => ({
            q: `Una caja mide ${a} cm por ${b} cm por ${c} cm. ¿Cuánto mide su diagonal?`, r: d, u: 'cm',
            pistas: ['Primero mirá la diagonal de la base.', m(`${a}² + ${b}² + ${c}²`)],
            err: [[a + b + c, 'Sumaste las aristas. Se suman sus cuadrados.'], [d * d, 'Ese es el cuadrado de la diagonal. Falta la raíz.']],
            por: `${m(`${a * a} + ${b * b} + ${c * c} = ${d * d}`)}, y su raíz es ${d}.`
          })
        },
        {
          tipo: 'num', ini: [13, 5, 12], rnd: () => { const [h, r, R] = elegir([5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [9, 12, 15], [12, 9, 15]); return [R, h, r]; },
          make: (R, h, r) => ({
            q: `Una esfera tiene ${R} cm de radio. Un plano la corta a ${h} cm del centro. ¿Qué radio tiene el círculo del corte?`, r, u: 'cm',
            pistas: ['Uní el centro con el borde del corte. ¿Cuánto mide?', `Es un triángulo rectángulo: la hipotenusa es ${R} y un cateto, ${h}.`],
            err: [[R - h, 'Restaste los lados. Se restan los cuadrados.'], [r * r, 'Falta la raíz.'], [R, 'Ese es el del corte que pasa por el centro.']].filter(e => e[0] !== r),
            por: `${m(`${R * R} − ${h * h} = ${r * r}`)}, y su raíz es ${r}.`
          })
        },
        {
          tipo: 'txt', q: 'Una vela tiene forma de cilindro. ¿Cómo la cortarías de una sola vez para que aparezca un círculo, un rectángulo o una elipse?',
          modelo: 'Para el círculo, paralelo a la base. Para el rectángulo, de arriba hacia abajo, siguiendo la mecha, que es el eje. Para la elipse, inclinado, sin llegar a las bases.',
          mirar: ['Describe la posición de cada corte.', 'Usa la base y el eje como referencia.']
        }
      ]
    }
  ],

  diag: [
    { t: 'cilindro', q: 'Un cilindro tiene 2 cm de radio y 5 cm de altura. ¿Cuál es su volumen?', ok: 2, ops: [m('10π cm³'), m('50π cm³'), m('20π cm³')], err: { 0: 'El radio va al cuadrado.', 1: 'Elevaste al cuadrado la altura, no el radio.' } },
    { t: 'cilindro', q: 'Una pila de monedas se inclina. ¿Qué pasa con su volumen?', ok: 0, ops: ['No cambia', 'Aumenta', 'Baja'], err: { 1: 'El costado se alarga, pero las monedas son las mismas.', 2: 'Son las mismas monedas.' } },
    { t: 'espacio', q: 'Dos rectas del espacio no se cortan. ¿Son paralelas?', ok: 1, ops: ['Sí, siempre', 'Puede ser que no', 'No, nunca'], err: { 0: 'También pueden ser alabeadas, con distinta dirección.', 2: 'Si están en un mismo plano, son paralelas.' } },
    { t: 'espacio', q: '¿Cuántos puntos no alineados hacen falta para fijar un plano?', ok: 2, ops: ['Dos', 'Cuatro', 'Tres'], err: { 0: 'Por dos puntos pasan muchos planos.', 1: 'Con tres ya queda fijo. El cuarto puede quedar afuera.' } },
    { t: 'piramide', q: 'Una pirámide tiene 10 cm² de base y 6 cm de altura. ¿Cuál es su volumen?', ok: 1, ops: ['60 cm³', '20 cm³', '30 cm³'], err: { 0: 'Ese es el prisma. Falta dividir por 3.', 2: 'Se divide por 3, no por 2.' } },
    { t: 'piramide', q: '¿Cuántas pirámides llenan un prisma de igual base y altura?', ok: 0, ops: ['Tres', 'Dos', 'Cuatro'], err: { 1: 'Dos triángulos arman un paralelogramo, pero acá hacen falta tres.', 2: 'Cada pirámide es un tercio.' } },
    { t: 'cono', q: 'Un vaso cilíndrico tiene 270 cm³. ¿Cuánto entra en un cono de igual boca y altura?', ok: 2, ops: ['135 cm³', '270 cm³', '90 cm³'], err: { 0: 'El cono es un tercio, no la mitad.', 1: 'El cono se va afinando: entra menos.' } },
    { t: 'cono', q: 'Un cono tiene 3 cm de radio y 4 cm de altura. ¿Cuánto mide la generatriz?', ok: 1, ops: ['7 cm', '5 cm', '4 cm'], err: { 0: 'No se suman: es Pitágoras.', 2: 'Esa es la altura. La generatriz es el borde inclinado.' } },
    { t: 'esfera', q: 'Una esfera tiene 3 cm de radio. ¿Cuál es su volumen?', ok: 0, ops: [m('36π cm³'), m('12π cm³'), m('108π cm³')], err: { 1: 'El radio va al cubo: 27, no 9.', 2: 'Falta dividir por 3.' } },
    { t: 'esfera', q: '¿Cuántos círculos del mismo radio suman la superficie de una esfera?', ok: 2, ops: ['2', '3', '4'], err: { 0: 'Dos cubrirían menos que las dos mitades.', 1: 'La superficie es 4πr².' } },
    { t: 'cortes', q: 'Un plano contiene al eje de un cono recto. ¿Qué figura es el corte?', ok: 1, ops: ['Un círculo', 'Un triángulo', 'Un rectángulo'], err: { 0: 'Eso pasa cuando es paralelo a la base.', 2: 'Eso pasa con un cilindro.' } },
    { t: 'cortes', q: 'Una caja mide 1 cm por 2 cm por 2 cm. ¿Cuánto mide su diagonal?', ok: 2, ops: ['5 cm', '9 cm', '3 cm'], err: { 0: 'Sumaste las aristas. Se suman sus cuadrados.', 1: 'Ese es el cuadrado. Falta la raíz.' } }
  ],

  examen: [
    {
      temas: ['cilindro'], q: [`Un tacho cilíndrico tiene 40 cm de diámetro y 50 cm de altura. ${ap}`, ['¿Cuántos litros entran?', '¿Cuánta chapa lleva el costado?']],
      res: [`<b>a)</b> ${m('3,14 · 20² · 50 = 62.800')} cm³: 62,8 litros.`, `<b>b)</b> ${m('3,14 · 40 · 50 = 6.280')} cm².`],
      si: 'Pasa de cm³ a litros dividiendo por 1.000.', no: 'Usar el diámetro como radio.'
    },
    {
      temas: ['piramide'], q: ['Una pirámide tiene base rectangular de 8 cm por 15 cm y 11 cm de altura.', ['Calculá su volumen.', 'El vértice se corre 5 cm hacia un lado, a la misma altura. ¿Cambia el volumen?', '¿Qué altura tendría un prisma con la misma base y el mismo volumen?']],
      res: [`<b>a)</b> ${m(`${fr('8 · 15 · 11', 3)} = 440`)} cm³.`, '<b>b)</b> No: tiene la misma base y la misma altura.', `<b>c)</b> Un tercio: ${m(fr(11, 3))} cm.`],
      si: 'Justifica b y c sin calcular todo otra vez.', no: 'Dividir por 2.'
    },
    {
      temas: ['cono'], q: ['Un cono tiene 9 cm de radio y 12 cm de altura.', ['Calculá su volumen con π.', 'Calculá la generatriz y el área del costado.', '¿Qué ángulo tiene el sector que forma el costado?']],
      res: [`<b>a)</b> ${m(`${fr('π · 81 · 12', 3)} = 324π`)} cm³.`, `<b>b)</b> ${m(`g = ${raiz('81 + 144')} = 15`)} cm. Costado: ${m('π · 9 · 15 = 135π')} cm².`, `<b>c)</b> ${m(`${fr(9, 15)} · 360° = 216°`)}.`],
      si: 'Usa la altura en a y la generatriz en b.', no: 'Usar 12 en el costado.'
    },
    {
      temas: ['esfera'], q: ['Una pelota de 12 cm de radio entra justa en una caja cilíndrica.', ['Calculá el volumen de la pelota con π.', '¿Qué parte de la caja queda vacía?', 'Compará la superficie de la pelota con la del costado de la caja.']],
      res: [`<b>a)</b> ${m(`${fr(4, 3)}π · 1.728 = 2.304π`)} cm³.`, `<b>b)</b> Un tercio. La caja mide ${m('144π · 24 = 3.456π')} y quedan ${m('1.152π')} cm³.`, `<b>c)</b> Son iguales: ${m('4π · 144 = 576π')} y ${m('24π · 24 = 576π')} cm².`],
      si: 'Da la altura de la caja como el doble del radio.', no: 'Elevar 12 al cuadrado en el volumen.'
    },
    {
      temas: ['espacio'], q: ['En una caja ABCDEFGH, con E arriba de A, F de B, G de C y H de D:', ['Decí cómo son AB y HG, CD y CG, AD y BF.', '¿Hay un plano que contenga a AD y a BF? ¿Por qué?']],
      res: ['<b>a)</b> Paralelas; se cortan en C; alabeadas.', '<b>b)</b> No. No se cortan ni tienen la misma dirección: son alabeadas.'],
      si: 'Justifica con puntos en común y dirección.', no: 'Decir que AD y BF son paralelas porque no se cortan.'
    },
    {
      temas: ['esfera', 'cono'], q: ['Una bola maciza de cera de 6 cm de radio se derrite en un molde con forma de cono, también de 6 cm de radio.', ['¿Qué altura tiene que tener el molde para que entre justo?', '¿Y si la bola y el molde tuvieran radio r?']],
      res: [`<b>a)</b> La bola mide ${m('288π')} cm³. El cono, ${m(`${fr('36π · h', 3)} = 12π · h`)}. Tiene que tener 24 cm.`, `<b>b)</b> De ${m(`${fr('πr²h', 3)} = ${fr(4, 3)}πr³`)} sale ${m('h = 4r')}.`],
      si: 'Iguala los dos volúmenes.', no: 'Comparar solo los radios.'
    },
    {
      temas: ['cortes'], q: ['', ['¿Qué figuras aparecen si se corta un cono recto paralelo a la base y si el plano contiene al eje?', 'Calculá la diagonal de una caja de 4 cm por 5 cm por 20 cm.', 'Una esfera de 10 cm de radio se corta a 6 cm del centro. ¿Qué área tiene el corte? Escribila con π.']],
      res: ['<b>a)</b> Un círculo más chico que la base y un triángulo isósceles.', `<b>b)</b> ${m(`${raiz('16 + 25 + 400')} = 21`)} cm.`, `<b>c)</b> El radio del corte es ${m(`${raiz('100 − 36')} = 8`)} cm. El área, 64π cm².`],
      si: 'Dibuja el triángulo rectángulo en b y en c.', no: 'En c, usar 4 como radio.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[11].resumen = {
  cilindro: [
    ['Volumen del cilindro', 'Calculá el círculo de la base y multiplicá por la altura.', 'Radio 5 y altura 10: {25π · 10 = 250π}.', '{V = πr^{2}h}', 'Si está inclinado, la altura se mide en vertical.'],
    ['El costado del cilindro', 'Desenrollado es un rectángulo: un lado es la altura y el otro, el borde de la base.', 'Radio 5 y altura 10: {10π · 10 = 100π}.', '{A = 2πrh}', 'Para el total, sumá las dos tapas.'],
    ['Cortes iguales, volumen igual', 'Si dos cuerpos tienen la misma altura y cortes de igual área en cada altura, ocupan lo mismo.', 'Una pila recta y la misma pila inclinada.', '', 'Se llama principio de Cavalieri.']
  ],
  espacio: [
    ['Tres posiciones para dos rectas', 'Si tienen un punto en común, se cortan. Si tienen la misma dirección, son paralelas. Si no pasa nada de eso, son alabeadas.', 'En la caja: AB y BC se cortan, AB y HG son paralelas, AE y BC son alabeadas.', '', 'Que no se corten no alcanza para decir que son paralelas.'],
    ['Qué fija un plano', 'Tres puntos que no estén alineados.', 'Las puntas de las patas de una mesa de tres patas.', '', '']
  ],
  piramide: [
    ['Volumen de la pirámide', 'Es la tercera parte del prisma que tiene la misma base y la misma altura.', 'Base de 81 cm² y altura 7 cm: {[81 · 7/3] = 189}.', '{V = [B · h/3]}', '{B} es el área de la base. La altura es perpendicular a la base.']
  ],
  cono: [
    ['Volumen del cono', 'Es la tercera parte del cilindro que tiene la misma base y la misma altura.', 'Radio 5 y altura 12: {[25π · 12/3] = 100π}.', '{V = [πr^{2}h/3]}', ''],
    ['La generatriz', 'Es el borde inclinado. Con el radio y la altura forma un triángulo rectángulo.', '{√(5^{2} + 12^{2}) = 13}', '{g = √(r^{2} + h^{2})}', ''],
    ['El costado del cono', 'Abierto es un sector. Su radio es la generatriz y su arco, el borde de la base.', 'Radio 5 y generatriz 13: {π · 5 · 13 = 65π}.', '{A = πrg}', 'Usa la generatriz, no la altura.']
  ],
  esfera: [
    ['Volumen de la esfera', 'Ocupa dos tercios de la lata donde entra justa.', 'Radio 6: {[4/3] · 216π = 288π}.', '{V = [4/3]πr^{3}}', 'El radio va al cubo.'],
    ['Superficie de la esfera', 'Es la de cuatro círculos del mismo radio.', 'Radio 6: {4 · 36π = 144π}.', '{S = 4πr^{2}}', 'El radio va al cuadrado.']
  ],
  cortes: [
    ['Cortar un cubo', 'El corte es un polígono con un lado por cada cara que atraviesa el plano.', 'Si atraviesa 5 caras, es un pentágono.', '', 'Puede tener de 3 a 6 lados.'],
    ['Cortar un cuerpo redondo', 'Paralelo a la base da un círculo. Si contiene al eje, el cilindro da un rectángulo y el cono, un triángulo.', 'Una esfera da siempre un círculo.', '', 'Si el plano se inclina y corta todo el costado, el borde es una elipse.'],
    ['Diagonal de una caja', 'Pitágoras dos veces: primero en la base y después con la altura.', 'En el dibujo: {√(36 + 4 + 81) = 11}.', '{d = √(a^{2} + b^{2} + c^{2})}', '']
  ]
};
CAPS[11].figs = { cilindro: 2, espacio: 0, piramide: 0, cono: 1, esfera: 0, cortes: 2 };
mover(11, 'cortes', 'cortes', 'Mover el plano');
