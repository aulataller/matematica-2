// Capítulo 8
CAPS[8] = (() => {
const raya = (a, b, k = 1) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, l = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / l, uy = (b[1] - a[1]) / l; let z = ''; for (let i = 0; i < k; i++) { const s = (i - (k - 1) / 2) * 5; z += L(+(mx + ux * s - uy * 6).toFixed(1), +(my + uy * s + ux * 6).toFixed(1), +(mx + ux * s + uy * 6).toFixed(1), +(my + uy * s - ux * 6).toFixed(1)); } return z; };
return {
  num: 8, titulo: 'Cuadriláteros: propiedades, construcción y áreas', corto: 'cuadriláteros y diagonales',
  mapa: [['reconocer', 'datos', 'deslizar'], ['diagonales', 'barrilete']],
  fuera: 'Quedan en el libro las pruebas de los criterios (secciones 1.1 a 1.3, páginas 97 a 99), la vuelta de deslizar un vértice (sección 4.1, página 106) y cómo transformar una figura en otra de igual área (sección 4.3, páginas 107 y 108).',
  previo: 'Este capítulo usa los ángulos entre paralelas, la congruencia y la mediatriz (Matemática 1, capítulo 10), las áreas (Matemática 1, capítulo 11) y Pitágoras (capítulo 4).',
  pregunta: 'cruzás dos varillas y unís sus puntas con un hilo. ¿Qué decide la forma del barrilete?',

  temas: [
    {
      id: 'reconocer', t: 'Reconocer un paralelogramo', sec: 'Sección 1', pag: '96 a 99', antes: [],
      meta: 'Decidir si un cuadrilátero es un paralelogramo con pocos datos.',
      esencial: [
        ['Un paralelogramo tiene sus dos pares de lados opuestos paralelos.', ''],
        ['Para reconocerlo alcanza con una de estas condiciones, si los lados no se cruzan:', ''],
        ['Los dos pares de lados opuestos son iguales.', ''],
        ['Las diagonales se cortan en su punto medio.', ''],
        ['Un par de lados opuestos es paralelo e igual.', 'Tiene que ser el mismo par.']
      ],
      fig: () => { const a = [60, 120], b = [220, 120], c = [280, 24], d = [120, 24], o = [170, 72]; return svg(340, 146, P([a, b, c, d]) + L(...a, ...c, 'gr') + L(...b, ...d, 'gr') + raya(a, o) + raya(o, c) + raya(b, o, 2) + raya(o, d, 2) + C(170, 72, 4, 'n') + T(170, 60, 'O', 'f') + T(48, 134, 'A', 'f') + T(232, 134, 'B', 'f') + T(292, 22, 'C', 'f') + T(108, 22, 'D', 'f'), 'Paralelogramo ABCD. Sus diagonales se cortan en O, el punto medio de las dos'); },
      ejemplo: {
        t: 'En ABCD, las diagonales se cortan en O. AO = 4 cm, OC = 4 cm, BO = 6 cm y OD = 6 cm. ¿Cómo son AB y CD?',
        pasos: [
          ['AO = OC', 'O es el punto medio de una diagonal.'],
          ['BO = OD', 'También es el punto medio de la otra.'],
          ['ABCD es un paralelogramo', 'Sus diagonales se cortan en su punto medio.'],
          ['AB y CD', 'Son paralelos e iguales, por ser lados opuestos.']
        ]
      },
      cuidado: 'Un par de lados paralelos y el otro par de lados iguales no alcanza: puede ser un trapecio isósceles.',
      videos: [['cuatro-tiras', 'Cuatro tiras que se mueven']],
      ej: [
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 2)],
          make: t => {
            const [q, o] = [['AB = 9 cm, CD = 9 cm, BC = 5 cm y DA = 5 cm', 'Los dos pares de lados opuestos son iguales'], ['AB es paralelo a CD, y los dos miden 9 cm', 'Un par de lados opuestos es paralelo e igual'], ['las diagonales se cortan en O, con AO = OC y BO = OD', 'Las diagonales se cortan en su punto medio']][t]; return {
              q: `En un cuadrilátero sin cruces, ${q}. ¿Es un paralelogramo?`, ok: 0, ops: [`Sí. ${o}`, 'No se puede saber sin medir los ángulos', 'No, porque los cuatro lados no son iguales'],
              pistas: ['Repasá las condiciones que alcanzan.', '¿Qué dicen los datos: lados o diagonales?'],
              err: [[1, 'No hace falta: esos datos alcanzan.'], [2, 'Eso se pide para el rombo, no para el paralelogramo.']],
              por: `${o}: es una de las condiciones que alcanzan.`
            };
          }
        },
        {
          tipo: 'num', ini: [18, 14], rnd: () => { let a, b; do { a = azar(5, 20); b = azar(5, 20); } while (a === b); return [2 * a, 2 * b]; },
          make: (a, b) => ({
            q: `En el paralelogramo ABCD, AC mide ${a} cm y BD mide ${b} cm. Se cortan en O. ¿Cuánto mide BO?`, r: b / 2, u: 'cm',
            pistas: ['¿Dónde se cortan las diagonales?', 'BO es una parte de BD.'],
            err: [[b, 'Esa es la diagonal entera.'], [a / 2, 'Esa es la mitad de la otra diagonal.']],
            por: `O es el punto medio de BD: ${m(`${b} ÷ 2 = ${b / 2}`)}.`
          })
        },
        {
          tipo: 'num', ini: [7, 31, 3], rnd: () => { const x0 = azar(3, 12), a = azar(2, 6), c = azar(1, 15); return [a, a * x0 + c, c]; },
          make: (a, l, c) => ({
            q: `ABCD es un paralelogramo. AB mide ${m(`${a}${x} + ${c}`)} y CD mide ${l}, en centímetros. ¿Cuánto vale ${x}?`, r: (l - c) / a,
            pistas: ['¿Cómo son los lados opuestos?', m(`${a}${x} + ${c} = ${l}`)],
            err: [[l - c, `Falta dividir por ${a}.`], [l, 'Ese es el largo del lado.']],
            por: `${m(`${a} · ${n((l - c) / a)} + ${c} = ${l}`)}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: '¿Qué dato NO alcanza para asegurar que es un paralelogramo?', ok: 1, ops: ['Las diagonales se cortan en su punto medio', 'Las diagonales miden lo mismo', 'Los dos pares de lados opuestos son paralelos'],
            pistas: ['Imaginá dos varillas iguales cruzadas lejos del medio.', '¿Qué condición no dice dónde se cruzan?'],
            err: [[0, 'Esa alcanza.'], [2, 'Esa es la definición.']],
            por: 'Dos diagonales iguales, cruzadas fuera del medio, pueden dar un trapecio.'
          })
        },
        {
          tipo: 'txt', q: 'Querés dibujar un paralelogramo y solo tenés una regla graduada. ¿Cómo lo harías? ¿Por qué sale siempre?',
          modelo: 'Trazo dos segmentos que se corten justo en el punto medio de los dos y uno las puntas. Sale siempre, porque un cuadrilátero con las diagonales cortadas por la mitad es un paralelogramo.',
          mirar: ['Usa una condición que alcanza.', 'Explica cómo la consigue con la regla.']
        }
      ]
    },
    {
      id: 'diagonales', t: 'Rectángulo, rombo y cuadrado', sec: 'Sección 2', pag: '100 a 103', antes: ['reconocer'],
      meta: 'Clasificar un cuadrilátero por cómo son y cómo se cortan sus diagonales.',
      esencial: [
        ['Primero mirá si las diagonales se cortan en su punto medio.', 'Si pasa eso, es un paralelogramo.'],
        ['Si además son iguales, es un rectángulo.', ''],
        ['Si además son perpendiculares, es un rombo.', ''],
        ['Si cumplen las dos cosas, es un cuadrado.', 'El cuadrado es rectángulo y rombo a la vez.'],
        ['Si una es la mediatriz de la otra, es un romboide.', 'Es la forma del barrilete común.']
      ],
      fig: () => { const f = (x0, pts, t) => P(pts.map(([a, b]) => [x0 + a, 56 + b])) + L(x0 + pts[0][0], 56 + pts[0][1], x0 + pts[2][0], 56 + pts[2][1], 'gr') + L(x0 + pts[1][0], 56 + pts[1][1], x0 + pts[3][0], 56 + pts[3][1], 'gr') + T(x0, 122, t, 'f'); return svg(340, 132, f(62, [[-46, -26], [46, -26], [46, 26], [-46, 26]], 'rectángulo') + f(170, [[0, -46], [30, 0], [0, 46], [-30, 0]], 'rombo') + f(278, [[0, -44], [44, 0], [0, 44], [-44, 0]], 'cuadrado'), 'Rectángulo con diagonales iguales, rombo con diagonales perpendiculares y cuadrado con diagonales iguales y perpendiculares'); },
      ejemplo: {
        t: 'Las diagonales se cortan en su punto medio, forman 90° y miden 10 cm y 7 cm. ¿Qué cuadrilátero es?',
        pasos: [
          ['Se cortan en el medio', 'Es un paralelogramo.'],
          ['Son perpendiculares', 'Es un rombo: sus cuatro lados son iguales.'],
          ['10 ≠ 7', 'No son iguales, así que no es un rectángulo.'],
          ['Rombo', 'Y no es un cuadrado.']
        ]
      },
      cuidado: 'Diagonales iguales no alcanzan para el rectángulo. Falta que se corten en su punto medio.',
      videos: [['dos-varillas', 'Dos varillas deciden la forma']],
      ej: [
        {
          tipo: 'op', ini: [0, 11, 11, 60], rnd: () => { const t = azar(0, 2), a = azar(6, 15); return t === 0 ? [0, a, a, azar(5, 8) * 10] : t === 1 ? [1, a, a + azar(2, 6), 90] : [2, a, a, 90]; },
          make: (t, a, b, g) => ({
            q: `Las diagonales de un cuadrilátero se cortan en su punto medio y forman ${g}°. Miden ${a} cm y ${b} cm. ¿Cuál es el nombre más preciso?`, ok: t, ops: ['Rectángulo', 'Rombo', 'Cuadrado'],
            pistas: ['¿Son iguales? ¿Son perpendiculares?', t === 2 ? 'Cumplen las dos cosas.' : t ? 'Son perpendiculares, pero no iguales.' : 'Son iguales, pero no perpendiculares.'],
            err: [[0, t === 1 ? 'Las diagonales no son iguales.' : 'También son perpendiculares: hay un nombre más preciso.'], [1, t ? 'También son iguales: hay un nombre más preciso.' : 'No forman 90°.'], [2, t ? 'Las diagonales no son iguales.' : 'No forman 90°.']].filter(e => e[0] !== t),
            por: ['Son iguales y se cortan por la mitad.', 'Son perpendiculares y se cortan por la mitad.', 'Son iguales, perpendiculares y se cortan por la mitad.'][t]
          })
        },
        {
          tipo: 'num', ini: [6, 8, 10], rnd: () => { const [a, b, c] = elegir([3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [9, 12, 15], [7, 24, 25]); return [a, b, c]; },
          make: (a, b, c) => ({
            q: `Las diagonales de un rombo miden ${2 * a} cm y ${2 * b} cm. ¿Cuánto mide cada lado?`, r: c, u: 'cm',
            pistas: ['Las diagonales forman cuatro triángulos rectángulos.', `Los catetos son las mitades: ${a} cm y ${b} cm.`],
            err: [[a + b, 'Sumaste los catetos. Hace falta Pitágoras.'], [2 * c, 'Usaste las diagonales enteras.'], [c * c, 'Falta la raíz cuadrada.']],
            por: `${m(`${pot(a, 2)} + ${pot(b, 2)} = ${n(c * c)}`)}, y ${m(`${raiz(c * c)} = ${c}`)}.`
          })
        },
        {
          tipo: 'num', ini: [13], rnd: () => [azar(5, 30)],
          make: a => ({
            q: `En el rectángulo ABCD, las diagonales se cortan en O y AO mide ${a} cm. ¿Cuánto mide BD?`, r: 2 * a, u: 'cm',
            pistas: ['¿Cuánto mide AC entera?', 'En un rectángulo, las dos diagonales son iguales.'],
            err: [[a, 'Eso es la mitad de una diagonal.']],
            por: `${m(`AC = 2 · ${a} = ${2 * a}`)}, y BD mide lo mismo.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 2)],
          make: t => {
            const [q, ok, o, e, por] = [
              ['Todo cuadrado es un rombo.', 0, 'Verdadero', 'El rombo es un cuadrilátero con cuatro lados iguales. ¿El cuadrado los tiene?', 'Tiene sus cuatro lados iguales: cumple la definición de rombo.'],
              ['Todo rectángulo es un cuadrado.', 1, 'Falso', 'Pensá en uno de 2 cm por 5 cm.', 'Uno de 2 por 5 tiene cuatro ángulos rectos, pero sus lados no son iguales.'],
              ['Si las diagonales son perpendiculares, es un rombo.', 1, 'Falso', 'Pensá en un barrilete. ¿Las diagonales se cortan siempre en el medio?', 'También tienen que cortarse en su punto medio. En un romboide puede no pasar.']][t];
            return { q: `"${q}" ¿Verdadero o falso?`, ok, ops: ['Verdadero', 'Falso'], pistas: ['Buscá la definición de cada figura.', e], err: [[1 - ok, e]], por };
          }
        },
        {
          tipo: 'txt', q: 'Describí un cuadrilátero que tenga las dos diagonales de 13 cm y no sea un rectángulo. ¿Qué le falta?',
          modelo: 'Un trapecio isósceles, por ejemplo: sus diagonales son iguales, pero no se cortan en el punto medio. Le falta eso para ser un paralelogramo, y entonces sí sería un rectángulo.',
          mirar: ['El ejemplo tiene las diagonales iguales.', 'Dice que no se cortan en su punto medio.']
        }
      ]
    },
    {
      id: 'datos', t: 'Qué datos fijan la figura', sec: 'Sección 3', pag: '103 a 105', antes: [],
      meta: 'Decidir si con ciertos datos se arma un cuadrilátero y si sale uno solo.',
      esencial: [
        ['Cuatro lados no fijan un cuadrilátero.', 'Un marco de cuatro listones se deforma y cambia de área.'],
        ['Con una diagonal adentro, queda firme.', 'Se forman dos triángulos con sus tres lados fijos.'],
        ['El marco cierra si cada lado es menor que la suma de los otros tres.', 'Alcanza con controlar el más largo.'],
        ['Algunas figuras piden menos datos.', 'Un cuadrado, un lado. Un rectángulo, dos. Un rombo, sus diagonales.']
      ],
      fig: () => svg(340, 118, R(24, 14, 74, 74) + P([[126, 88], [200, 88], [218, 16], [144, 16]]) + R(254, 14, 74, 74) + L(254, 88, 328, 14, 'gr') + T(61, 108, 'cuatro lados') + T(172, 108, 'se deforma') + T(290, 108, 'queda firme'), 'Un marco cuadrado, el mismo marco deformado y uno con una diagonal que no se deforma'),
      ejemplo: {
        t: '¿Se arma un cuadrilátero con listones de 5, 6, 8 y 20 cm? ¿Y si el más largo mide 17 cm?',
        pasos: [
          ['5 + 6 + 8 = 19', 'La suma de los otros tres.'],
          ['20 > 19', 'Con 20 cm no cierra: los otros tres no llegan de una punta a la otra.'],
          ['17 < 19', 'Con 17 cm cierra. Los otros lados cumplen porque son menores.'],
          ['No es único', 'Con esos cuatro lados salen muchos: el marco se deforma.']
        ]
      },
      cuidado: 'Que el marco cierre no quiere decir que haya uno solo.',
      videos: [['marco-firme', 'Un marco que no se deforma']],
      ej: [
        {
          tipo: 'op', ini: [4, 7, 9, 21], rnd: () => { const a = azar(3, 8), b = azar(4, 9), c = azar(5, 11), k = elegir(-3, -2, -1, 0, 1, 2); return [a, b, c, a + b + c + k]; },
          make: (a, b, c, d) => {
            const s = a + b + c, ok = d < s ? 0 : 1; return {
              q: `¿Se puede armar un cuadrilátero con lados de ${a}, ${b}, ${c} y ${d} cm?`, ok, ops: ['Sí', 'No'],
              pistas: ['Compará el más largo con la suma de los otros tres.', m(`${a} + ${b} + ${c} = ${s}`)],
              err: [[1 - ok, ok ? (d === s ? 'Con la suma justa, quedan todos sobre un segmento: no hay cuadrilátero.' : 'Los otros tres no llegan de una punta a la otra.') : 'El más largo es menor que la suma de los otros tres.']],
              por: `${m(ok ? (d === s ? `${d} = ${s}` : `${d} > ${s}`) : `${d} < ${s}`)}: ${ok ? 'no cierra' : 'cierra'}.`
            };
          }
        },
        {
          tipo: 'num', ini: [6, 7, 11], rnd: () => [azar(3, 9), azar(4, 10), azar(5, 12)],
          make: (a, b, c) => ({
            q: `Tres listones miden ${a}, ${b} y ${c} cm. El cuarto mide un número entero de centímetros. ¿Cuál es el mayor largo con el que se arma un cuadrilátero?`, r: a + b + c - 1, u: 'cm',
            pistas: ['Tiene que ser menor que la suma de los otros tres.', m(`${a} + ${b} + ${c} = ${a + b + c}`)],
            err: [[a + b + c, 'Con la suma justa, los listones quedan todos en línea.'], [a + b + c + 1, 'Es más largo que los otros tres juntos.']],
            por: `Tiene que ser menor que ${a + b + c}. El entero más grande es ${a + b + c - 1}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 2)],
          make: t => {
            const [f, ok, por] = [['un rombo', 1, 'Se cortan en el medio y en ángulo recto: quedan ubicados los cuatro vértices.'], ['un rectángulo', 0, 'Los lados opuestos son iguales y los ángulos, rectos.'], ['un paralelogramo', 2, 'Dos lados y el ángulo entre ellos fijan un triángulo, y las paralelas dan el cuarto vértice.']][t];
            return {
              q: `¿Qué datos alcanzan para que todos dibujen ${f} igual?`, ok, ops: t === 1 ? ['El largo y el ancho', 'Uno de sus lados', 'Los cuatro ángulos'] : t ? ['Los cuatro lados', 'Los cuatro ángulos', 'Dos lados seguidos y el ángulo entre ellos'] : ['Los cuatro lados', 'Las dos diagonales', 'Una de sus diagonales'],
              pistas: ['Probá si con esos datos podés dibujar dos distintos.', '¿Se puede deformar o cambiar de tamaño?'],
              err: t === 1 ? [[1, 'El otro lado puede medir cualquier cosa.'], [2, 'Los cuatro son rectos en todos. No dicen el tamaño.']] : t ? [[0, 'Con los lados fijos, el marco se deforma.'], [1, 'Los ángulos no dicen el tamaño.']] : [[0, 'El marco se puede aplastar.'], [2, 'La otra diagonal puede medir cualquier cosa.']],
              por
            };
          }
        },
        {
          tipo: 'op', ini: [6], rnd: () => [azar(4, 12)],
          make: a => ({
            q: `Un cuadrado y un rombo aplastado tienen lados de ${a} cm. ¿Qué tienen igual?`, ok: 2, ops: ['El área', 'El perímetro y el área', 'El perímetro'],
            pistas: ['¿Cuánto suman los lados de cada uno?', 'Imaginá el rombo casi cerrado. ¿Cuánto lugar ocupa?'],
            err: [[0, 'Al aplastarse, la altura baja y el área también.'], [1, 'El área no: al aplastarse, la altura baja.']],
            por: `Los dos tienen perímetro ${4 * a} cm. El rombo tiene menos altura y menos área.`
          })
        },
        {
          tipo: 'txt', q: 'Una estantería de cuatro tablas se inclina hacia un costado. ¿Por qué se arregla con un listón en diagonal?',
          modelo: 'Cuatro lados no fijan la forma: el marco se deforma sin que cambien los largos. La diagonal arma dos triángulos con sus tres lados fijos, y un triángulo con los tres lados fijos no se deforma.',
          mirar: ['Dice que cuatro lados no fijan la forma.', 'Usa que el triángulo queda fijo con sus tres lados.']
        }
      ]
    },
    {
      id: 'deslizar', t: 'Comparación de áreas', sec: 'Sección 4', pag: '105 a 107', antes: [],
      meta: 'Mover un vértice sin cambiar el área y explicar por qué.',
      esencial: [
        ['Si un vértice se mueve por una paralela a la base, el área no cambia.', ''],
        ['La razón: la base es la misma y la altura también.', 'Dos paralelas están siempre a la misma distancia.'],
        ['El perímetro sí puede cambiar.', ''],
        ['La altura se mide en perpendicular a la base.', 'Puede quedar fuera del triángulo.']
      ],
      fig: () => svg(340, 150, L(20, 24, 320, 24, 'eje') + P([[80, 120], [180, 120], [110, 24]], 'nada') + P([[80, 120], [180, 120], [180, 24]], 'nada') + P([[80, 120], [180, 120], [290, 24]], 'nada') + L(60, 120, 60, 24, 'eje') + recto(60, 120, 8) + T(48, 76, 'h', 'f') + L(80, 120, 180, 120, 'gr') + T(80, 138, 'A', 'f') + T(180, 138, 'B', 'f') + T(110, 16, 'P', 'f') + T(180, 16, 'Q', 'f') + T(290, 16, 'R', 'f'), 'Tres triángulos con la misma base AB y el tercer vértice sobre una paralela a AB'),
      ejemplo: {
        t: 'AB mide 7 cm. P y R están en una paralela a AB, a 4 cm. ¿Qué área tienen ABP y ABR?',
        pasos: [
          ['base 7 cm', 'Los dos triángulos comparten AB.'],
          ['altura 4 cm', 'Es la distancia entre las paralelas, aunque R esté muy corrido.'],
          [`${fr('7 · 4', 2)} = 14`, 'Los dos tienen 14 cm² de área.'],
          ['Perímetros distintos', 'El más inclinado tiene lados más largos.']
        ]
      },
      cuidado: 'Un triángulo más estirado no tiene más área. Fijate en la base y en la altura.',
      videos: [['deslizar-un-vertice', 'Deslizar un vértice']],
      ej: [
        {
          tipo: 'num', ini: [12, 5], rnd: () => [azar(2, 9) * 2, azar(3, 11)],
          make: (b, h) => ({
            q: `AB mide ${b} cm y el vértice P está en una paralela a AB que está a ${h} cm. P se corre 20 cm sobre esa paralela. ¿Cuál es el área del triángulo nuevo?`, r: b * h / 2, u: 'cm²',
            pistas: ['¿Cambió la base? ¿Cambió la altura?', m(fr(`${b} · ${h}`, 2))],
            err: [[b * h, 'Falta dividir por 2.'], [b * 20 / 2, 'Lo que se corrió no es la altura.'], [(b + 20) * h / 2, 'La base sigue siendo la misma.']],
            por: `La base y la altura no cambiaron: ${m(`${fr(`${b} · ${h}`, 2)} = ${b * h / 2}`)}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: 'Un vértice se desliza por una paralela a la base, alejándose. ¿Qué pasa con el área y el perímetro?', ok: 0, ops: ['El área no cambia y el perímetro aumenta', 'Los dos aumentan', 'No cambia ninguno'],
            pistas: ['¿Qué pasa con la altura?', '¿Qué pasa con los otros dos lados?'],
            err: [[1, 'La base y la altura son las mismas: el área no cambia.'], [2, 'Los otros dos lados se estiran.']],
            por: 'La base y la altura son las mismas, pero los otros lados se alargan.'
          })
        },
        {
          tipo: 'num', ini: [9, 27], rnd: () => { const b = azar(4, 14), h = azar(3, 12); return [b, b * h / 2]; },
          make: (b, a) => ({
            q: `Un triángulo tiene base ${b} cm y área ${n(a)} cm². ¿A qué distancia de la base está el tercer vértice?`, r: 2 * a / b, u: 'cm',
            pistas: ['La base por la altura, dividido 2, da el área.', `La base por la altura da ${n(2 * a)}.`],
            err: [[a / b, 'Falta tener en cuenta el 2.'], [2 * a, 'Falta dividir por la base.']].filter(e => Math.abs(e[0] * 1e4 - Math.round(e[0] * 1e4)) < 1e-6),
            por: `${m(`${fr(`${b} · ${n(2 * a / b)}`, 2)} = ${n(a)}`)}. Puede estar en cualquier punto de dos paralelas a la base, una de cada lado.`
          })
        },
        {
          tipo: 'num', ini: [46], rnd: () => [azar(8, 40) * 2],
          make: a => ({
            q: `En el triángulo ABC, M es el punto medio de BC. El área de ABC es ${a} cm². ¿Cuál es el área de ABM?`, r: a / 2, u: 'cm²',
            pistas: ['ABM y AMC tienen la misma altura desde A.', '¿Cómo son sus bases, BM y MC?'],
            err: [[a, 'Esa es el área del triángulo entero.'], [a / 4, 'Solo la base se partió por la mitad; la altura es la misma.']].filter(e => Math.abs(e[0] * 1e4 - Math.round(e[0] * 1e4)) < 1e-6),
            por: 'ABM y AMC tienen bases iguales y la misma altura: cada uno es la mitad.'
          })
        },
        {
          tipo: 'txt', q: 'Alguien dice: "este triángulo es mucho más largo que aquel, así que tiene más área". Los dos tienen base 5 cm y el tercer vértice en la misma paralela a la base. ¿Qué le respondés?',
          modelo: 'Tienen la misma área. La base es igual y la altura es la distancia entre las paralelas, que es siempre la misma. Lo que cambia es el perímetro, porque los otros lados son más largos.',
          mirar: ['Compara base y altura.', 'Separa el área del perímetro.']
        }
      ]
    },
    {
      id: 'barrilete', t: 'Área con las diagonales', sec: 'Sección 4.2', pag: '106 y 107', antes: ['deslizar'],
      meta: 'Calcular el área de un cuadrilátero de diagonales perpendiculares.',
      esencial: [
        ['Si las diagonales son perpendiculares, el área es la mitad de su producto.', ''],
        ['No importa dónde se crucen.', 'Una diagonal parte la figura en dos triángulos; las dos alturas juntas suman la otra diagonal.'],
        ['Vale para el rombo, el cuadrado y el romboide.', ''],
        ['Si no son perpendiculares, el área es menor.', '']
      ],
      fig: () => { const f = (x0, u, t) => P([[x0, 60], [x0 + 45, 60 - u], [x0 + 130, 60], [x0 + 45, 60 + 72 - u]], 'g') + L(x0, 60, x0 + 130, 60, 'gr') + L(x0 + 45, 60 - u, x0 + 45, 132 - u, 'gr') + recto(x0 + 45, 60, 8) + T(x0 + 72, 73, '12') + T(x0 + 65, 158, t); return svg(340, 166, f(20, 36, 'trozos de 3 y 3') + f(190, 12, 'trozos de 1 y 5'), 'Dos barriletes con diagonales perpendiculares de 12 y 6. Cambia el lugar del cruce, no el área'); },
      ejemplo: {
        t: 'Un barrilete tiene diagonales perpendiculares de 12 cm y 6 cm. Se cruzan a 1 cm de una punta de la corta. ¿Cuánto papel lleva?',
        pasos: [
          [`${fr('12 · 1', 2)} = 6`, 'Un triángulo: base 12 y altura 1.'],
          [`${fr('12 · 5', 2)} = 30`, 'El otro: la misma base y altura 5.'],
          ['6 + 30 = 36', 'El barrilete lleva 36 cm².'],
          [`${fr('12 · 6', 2)} = 36`, 'Es lo mismo que la mitad del producto de las diagonales.']
        ]
      },
      cuidado: 'Acordate de dividir por 2: el producto de las diagonales es el área del rectángulo que encierra la figura.',
      videos: [['barrilete', 'El barrilete del Conejo']],
      ej: [
        {
          tipo: 'num', ini: [16, 9], rnd: () => { let a, b; do { a = azar(4, 20); b = azar(3, 15); } while (a * b % 2 || a === b); return [a, b]; },
          make: (a, b) => ({
            q: `Las diagonales de un rombo miden ${a} cm y ${b} cm. ¿Cuál es su área?`, r: a * b / 2, u: 'cm²',
            pistas: ['¿Cuánto da el producto de las diagonales?', 'El rombo ocupa la mitad.'],
            err: [[a * b, 'Falta dividir por 2.'], [a + b, 'Sumaste. Hay que multiplicar y dividir por 2.'], [a * b / 4, 'Se divide por 2 una sola vez.']],
            por: `${m(`${fr(`${a} · ${b}`, 2)} = ${n(a * b / 2)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [15, 8, 3], rnd: () => { const d = azar(3, 6) * 2, D = azar(7, 20); return [D, d, azar(1, d - 1)]; },
          make: (D, d, k) => ({
            q: `Un barrilete tiene varillas perpendiculares de ${D} cm y ${d} cm. La larga corta a la corta a ${k} cm de una punta. ¿Cuánto papel lleva?`, r: D * d / 2, u: 'cm²',
            pistas: ['¿Importa dónde se cruzan?', `Las alturas son ${k} cm y ${d - k} cm. Juntas suman ${d} cm.`],
            err: [[D * k / 2, 'Contaste uno solo de los dos triángulos.'], [D * d, 'Falta dividir por 2.']],
            por: `${m(`${fr(`${D} · ${d}`, 2)} = ${n(D * d / 2)}`)}. El lugar del cruce no cambia el área.`
          })
        },
        {
          tipo: 'num', ini: [11, 44], rnd: () => { const a = azar(4, 15), b = azar(3, 14); return [a, a * b / 2]; },
          make: (a, s) => ({
            q: `Un romboide tiene ${n(s)} cm² de área y una diagonal de ${a} cm. ¿Cuánto mide la otra?`, r: 2 * s / a, u: 'cm',
            pistas: ['El producto de las diagonales es el doble del área.', m(`${a} · <i>d</i> = ${n(2 * s)}`)],
            err: [[s / a, 'Falta multiplicar el área por 2.'], [2 * s, 'Falta dividir por la diagonal que conocés.']].filter(e => Math.abs(e[0] * 1e4 - Math.round(e[0] * 1e4)) < 1e-6),
            por: `${m(`${fr(`${a} · ${n(2 * s / a)}`, 2)} = ${n(s)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [18, 10], rnd: () => { const b = azar(3, 8) * 2; return [b + azar(2, 9), b]; },
          make: (a, b) => ({
            q: `Un cuadrilátero tiene diagonales de ${a} cm y ${b} cm que forman un ángulo de 50°. ¿Qué podés decir de su área?`, ok: 1, ops: [`Es ${n(a * b / 2)} cm²`, `Es menor que ${n(a * b / 2)} cm²`, `Es mayor que ${n(a * b / 2)} cm²`],
            pistas: ['¿Las diagonales son perpendiculares?', 'Las alturas son más cortas que los trozos de diagonal.'],
            err: [[0, 'Eso vale si son perpendiculares.'], [2, 'Al inclinarse, las alturas se acortan.']],
            por: 'Si no son perpendiculares, las alturas son más cortas que los trozos de la diagonal.'
          })
        },
        {
          tipo: 'txt', q: '¿Por qué el área del barrilete no cambia si la varilla larga corta a la corta en otro lugar? Usá los dos triángulos.',
          modelo: 'La varilla larga es la base de los dos triángulos. Las alturas son los dos trozos de la corta. Si uno se achica, el otro crece lo mismo: la suma es siempre la varilla corta, y el área total no cambia.',
          mirar: ['Usa la misma base en los dos triángulos.', 'Dice que las alturas suman siempre lo mismo.']
        }
      ]
    }
  ],

  diag: [
    { t: 'reconocer', q: 'En un cuadrilátero sin cruces, AB = CD y BC = DA. ¿Qué es?', ok: 0, ops: ['Un paralelogramo', 'Un rectángulo, seguro', 'No se puede saber nada'], err: { 1: 'Los ángulos pueden no ser rectos.', 2: 'Los dos pares de lados opuestos iguales alcanzan para el paralelogramo.' } },
    { t: 'reconocer', q: 'En un paralelogramo, ¿cómo se cortan las diagonales?', ok: 2, ops: ['Siempre en ángulo recto', 'En dos partes cualesquiera', 'En el punto medio de las dos'], err: { 0: 'Eso pasa en el rombo.', 1: 'Cada una queda partida por la mitad.' } },
    { t: 'datos', q: '¿Se arma un cuadrilátero con lados de 3, 4, 5 y 14 cm?', ok: 1, ops: ['Sí', 'No', 'Sí, pero uno solo'], err: { 0: 'Los otros tres suman 12: no llegan de una punta a la otra.', 2: 'Los otros tres suman 12: no cierra.' } },
    { t: 'datos', q: 'Dos compañeros dibujan un cuadrilátero con lados de 5, 5, 5 y 5 cm. ¿Les sale igual?', ok: 2, ops: ['Sí, un cuadrado', 'Sí, porque tienen los mismos lados', 'Puede ser que no'], err: { 0: 'También puede ser un rombo inclinado.', 1: 'Eso vale para los triángulos. El cuadrilátero se deforma.' } },
    { t: 'deslizar', q: 'Dos triángulos tienen la misma base y el tercer vértice en la misma paralela a la base. ¿Qué tienen igual?', ok: 0, ops: ['El área', 'El perímetro', 'Los ángulos'], err: { 1: 'Los otros lados pueden medir distinto.', 2: 'Cambian al mover el vértice.' } },
    { t: 'deslizar', q: 'Un triángulo tiene base 8 cm y altura 5 cm. ¿Cuál es su área?', ok: 1, ops: ['40 cm²', '20 cm²', '13 cm²'], err: { 0: 'Falta dividir por 2.', 2: 'Sumaste. Hay que multiplicar y dividir por 2.' } },
    { t: 'diagonales', q: 'Las diagonales se cortan en su punto medio y son iguales. ¿Qué cuadrilátero es?', ok: 1, ops: ['Un rombo', 'Un rectángulo', 'Un romboide'], err: { 0: 'Para eso tienen que ser perpendiculares.', 2: 'Para eso una tiene que ser la mediatriz de la otra.' } },
    { t: 'diagonales', q: '¿Un cuadrado es un rombo?', ok: 0, ops: ['Sí, porque tiene los cuatro lados iguales', 'No, porque tiene ángulos rectos', 'No, porque no está inclinado'], err: { 1: 'La definición de rombo no prohíbe los ángulos rectos.', 2: 'La posición del dibujo no cambia la figura.' } },
    { t: 'barrilete', q: 'Un rombo tiene diagonales de 10 cm y 4 cm. ¿Cuál es su área?', ok: 2, ops: ['40 cm²', '14 cm²', '20 cm²'], err: { 0: 'Falta dividir por 2.', 1: 'Sumaste las diagonales.' } },
    { t: 'barrilete', q: 'En un barrilete de diagonales perpendiculares, corrés el lugar donde se cruzan. ¿Qué pasa con el área?', ok: 0, ops: ['No cambia', 'Es mayor si se cruzan en el medio', 'Es mayor si se cruzan cerca de una punta'], err: { 1: 'Un triángulo crece lo mismo que se achica el otro.', 2: 'Un triángulo crece lo mismo que se achica el otro.' } }
  ],

  examen: [
    {
      temas: ['reconocer'], q: ['En ABCD, sin cruces, AB es paralelo a CD.', ['¿Qué dato sobre AB y CD alcanza para asegurar que es un paralelogramo?', 'Alguien agrega que BC = DA. ¿Alcanza? Justificá con un dibujo.']],
      res: ['<b>a)</b> Que AB = CD: un par de lados opuestos paralelo e igual.', '<b>b)</b> No: un trapecio isósceles tiene un par de lados paralelos y los otros dos iguales.'],
      si: 'Da un contraejemplo.', no: 'Decir que alcanza porque "se ve" paralelogramo.'
    },
    {
      temas: ['diagonales'], q: ['¿Qué cuadrilátero se forma en cada caso? Dá el nombre más preciso.', ['Diagonales de 11 cm y 11 cm, que se cortan en su punto medio a 40°.', 'Diagonales de 9 cm y 5 cm, que se cortan en su punto medio a 90°.', 'Diagonales de 9 cm y 5 cm, perpendiculares, y solo la de 5 cm queda partida por la mitad.']],
      res: ['<b>a)</b> Rectángulo: son iguales y se cortan por la mitad.', '<b>b)</b> Rombo: son perpendiculares y se cortan por la mitad.', '<b>c)</b> Romboide: la de 9 cm es la mediatriz de la otra.'],
      si: 'Nombra qué condición usa cada vez.', no: 'Olvidar en a que tienen que cortarse por la mitad.'
    },
    {
      temas: ['diagonales', 'barrilete'], q: ['Un rombo tiene lados de 13 cm y una diagonal de 24 cm.', ['¿Cuánto mide la otra diagonal?', '¿Cuál es su área?']],
      res: [`<b>a)</b> La mitad de la diagonal es 12. ${m(`${pot(13, 2)} − ${pot(12, 2)} = 25`)}: la otra mitad es 5, y la diagonal, 10 cm.`, `<b>b)</b> ${m(`${fr('24 · 10', 2)} = 120`)}: 120 cm².`],
      si: 'Usa Pitágoras con las mitades.', no: 'En a, contestar 5 cm.'
    },
    {
      temas: ['datos'], q: ['Hay tres listones de 6, 9 y 10 cm.', ['¿Cierra un marco con un cuarto de 26 cm? ¿Y con uno de 24 cm?', 'Una vez armado, ¿queda firme? ¿Qué agregarías?']],
      res: [`<b>a)</b> ${m('6 + 9 + 10 = 25')}. Con 26 no; con 24, sí.`, '<b>b)</b> No: se deforma. Con un listón en diagonal quedan dos triángulos de lados fijos.'],
      si: 'Compara con la suma de los otros tres.', no: 'Creer que cuatro lados fijan la figura.'
    },
    {
      temas: ['deslizar'], q: ['Un triángulo ABP tiene base AB de 11 cm y altura de 6 cm.', ['P se mueve 8 cm por una paralela a AB. ¿Cuál es el área nueva?', 'P se aleja 2 cm de AB, en perpendicular. ¿Cuál es ahora?']],
      res: [`<b>a)</b> Sigue siendo ${m(`${fr('11 · 6', 2)} = 33`)} cm²: la altura no cambia.`, `<b>b)</b> La altura es 8: ${m(`${fr('11 · 8', 2)} = 44`)} cm².`],
      si: 'Explica qué cambia y qué no en cada caso.', no: 'Cambiar el área en a.'
    },
    {
      temas: ['barrilete'], q: ['Un barrilete tiene dos varillas perpendiculares de 50 cm y 36 cm.', ['¿Cuánto papel lleva?', 'Otro lleva 700 cm² con varillas de los mismos largos. ¿Cómo están cruzadas?']],
      res: [`<b>a)</b> ${m(`${fr('50 · 36', 2)} = 900`)}: 900 cm².`, '<b>b)</b> No son perpendiculares: el área es menor que 900.'],
      si: 'Relaciona el área menor con el ángulo.', no: 'En b, decir que se cruzan en otro lugar.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[8].resumen = {
  reconocer: [
    ['Reconocer un paralelogramo', 'Mirá los lados opuestos o las diagonales. Con una sola de las condiciones alcanza.', 'En el dibujo, {AO = OC} y {BO = OD}: es un paralelogramo.', 'Lados opuestos paralelos.<br>Lados opuestos iguales.<br>Diagonales que se cortan en el medio.<br>Un par de lados opuestos paralelo e igual.', 'Los lados no se tienen que cruzar.']
  ],
  diagonales: [
    ['Las diagonales deciden', 'Si se cortan en el medio, es un paralelogramo. Después fijate si son iguales y si forman ángulo recto.', 'De 9 y 9 cm: rectángulo. De 9 y 5 cm, perpendiculares: rombo.', 'Iguales: rectángulo.<br>Perpendiculares: rombo.<br>Las dos cosas: cuadrado.', 'Siempre que se corten en el medio.'],
    ['El cuadrado está en las dos familias', 'Tiene los ángulos rectos, como todo rectángulo, y los lados iguales, como todo rombo.', 'Uno de 5 cm de lado es rectángulo y también rombo.', '', 'No vale al revés: un rectángulo de 2 por 5 no es un cuadrado.']
  ],
  datos: [
    ['Cuándo cierra el marco', 'Entre los otros tres lados tienen que llegar de una punta a la otra del más largo, y sobrar.', 'Con 5, 6, 8 y 17: {17 < 5 + 6 + 8}. Cierra.', 'Cada lado es menor que la suma de los otros tres.', ''],
    ['Cuándo queda firme', 'Cuatro lados se deforman. Con una diagonal quedan dos triángulos, y no se mueve más.', 'Una tranquera lleva un listón en diagonal.', '', '']
  ],
  deslizar: [
    ['Deslizar un vértice', 'Si el vértice se mueve por una paralela a la base, la altura no cambia. El área tampoco.', 'Base 7 y altura 4: siempre {[7 · 4/2] = 14}.', 'Misma base y misma altura: misma área.', 'El perímetro sí cambia.']
  ],
  barrilete: [
    ['Área con las diagonales', 'Si las diagonales forman ángulo recto, multiplicalas y dividí por 2. No importa dónde se cruzan.', 'De 12 y 6 cm: {[12 · 6/2] = 36}.', '{A = [D · d/2]}', 'Si no son perpendiculares, el área es menor.']
  ]
};
CAPS[8].figs = { reconocer: 0, diagonales: 0, datos: 1, deslizar: 0, barrilete: 0 };
mover(8, 'diagonales', 'paralelogramo', 'Mover el paralelogramo');
