// Capítulo 10
CAPS[10] = (() => {
const v4 = v => +v.toFixed(4), PI = 3.14, ap = `Usá ${m('π ≈ 3,14')}.`;
const kp = k => `${k === 1 ? '' : n(k)}π`;
const polar = (cx, cy, r, g) => [+(cx + r * Math.cos(g * Math.PI / 180)).toFixed(1), +(cy - r * Math.sin(g * Math.PI / 180)).toFixed(1)];
const sector = (cx, cy, r, g, c = 'g') => `<path class="${c}" d="M${cx} ${cy}L${polar(cx, cy, r, 0)}A${r} ${r} 0 ${g > 180 ? 1 : 0} 0 ${polar(cx, cy, r, g)}Z"/>`;
return {
  num: 10, titulo: 'Circunferencia, círculo y el número π', corto: 'circunferencia, círculo y π',
  mapa: [['longitud', 'puntos'], ['encerrar', 'area'], ['arcos'], ['angulos']],
  fuera: 'Quedan en el libro las cuentas con el polígono de 12 lados (sección 2, páginas 129 y 130), el paso de los polígonos al círculo (sección 3, página 133) y la prueba de que el centro es único (sección 5, páginas 136 y 137).',
  previo: 'Este capítulo usa la <a href="#9/semejantes">semejanza</a> (capítulo 9), Pitágoras (capítulo 4) y la mediatriz (Matemática 1, capítulo 10).',
  pregunta: 'una rueda de 70 cm de diámetro da 1.000 vueltas. ¿Hay un número que sirva para todas las ruedas?',

  temas: [
    {
      id: 'longitud', t: 'Longitud de la circunferencia', sec: 'Secciones 1 y 2.2', pag: '128, 129 y 131', antes: [],
      meta: 'Calcular cuánto mide una circunferencia y volver al diámetro.',
      esencial: [
        ['π es la longitud de la circunferencia dividida por su diámetro.', 'Es el mismo número en todas, porque una es la otra ampliada.'],
        ['La longitud es π por el diámetro.', m('L = πd')],
        ['Como el diámetro es el doble del radio:', m('L = 2πr')],
        ['Si el diámetro se triplica, la longitud también.', ''],
        ['Con 3,14 el resultado es aproximado.', 'Con π escrito, es exacto.']
      ],
      fig: () => svg(340, 118, C(76, 58, 24, 'nada gr') + L(52, 58, 100, 58) + T(76, 52, 'd', 'f') + L(140, 58, 290.8, 58, 'gr') + [0, 1, 2, 3].map(i => L(140 + 48 * i, 50, 140 + 48 * i, 66)).join('') + L(290.8, 50, 290.8, 66) + [0, 1, 2].map(i => T(164 + 48 * i, 46, 'd', 'f')).join('') + T(215, 92, 'el borde estirado'), 'Una circunferencia y su borde estirado, que mide un poco más de tres diámetros'),
      ejemplo: {
        t: 'Una rueda tiene 40 cm de diámetro. ¿Cuánto avanza en 50 vueltas?',
        pasos: [
          ['L = π · 40', 'En cada vuelta avanza lo que mide su borde.'],
          ['3,14 · 40 = 125,6', 'Son unos 125,6 cm por vuelta.'],
          ['125,6 · 50 = 6.280', 'En 50 vueltas, 6.280 cm.'],
          ['6.280 cm = 62,8 m', 'Pasamos a metros.']
        ]
      },
      cuidado: `Fijate si el dato es el radio o el diámetro. Con el radio, la cuenta es ${m('2 · π · r')}.`,
      videos: [['soga-en-la-tierra', 'La soga alrededor de la Tierra']],
      ej: [
        {
          tipo: 'num', ini: [15, 0], rnd: () => [azar(3, 40), azar(0, 1)],
          make: (a, t) => ({
            q: `¿Cuánto mide una circunferencia de ${a} cm de ${t ? 'radio' : 'diámetro'}? ${ap}`, r: v4(PI * a * (t ? 2 : 1)), u: 'cm',
            pistas: ['¿El dato es el radio o el diámetro?', m(t ? `2 · 3,14 · ${a}` : `3,14 · ${a}`)],
            err: [[v4(PI * a * (t ? 1 : 2)), t ? 'Falta multiplicar por 2: el dato es el radio.' : 'El dato ya es el diámetro: no hace falta multiplicar por 2.'], [v4(PI * a * a), 'Eso es para el área, y con el radio.']],
            por: `${m(`${t ? '2 · ' : ''}3,14 · ${a} = ${n(v4(PI * a * (t ? 2 : 1)))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [62.8], rnd: () => [v4(PI * 2 * azar(2, 30))],
          make: l => ({
            q: `El contorno de una mesa redonda mide ${n(l)} dm. ¿Cuánto mide su radio? ${ap}`, r: v4(l / PI / 2), u: 'dm',
            pistas: ['Primero encontrá el diámetro.', m(`${n(l)} ÷ 3,14 = ${n(v4(l / PI))}`)],
            err: [[v4(l / PI), 'Ese es el diámetro. El radio es la mitad.'], [v4(l * PI), 'Para volver al diámetro hay que dividir.']],
            por: `El diámetro mide ${n(v4(l / PI))} dm, y el radio, la mitad.`
          })
        },
        {
          tipo: 'num', ini: [30, 200], rnd: () => [azar(4, 14) * 5, azar(2, 12) * 50],
          make: (d, k) => ({
            q: `Una rueda de ${d} cm de diámetro da ${k} vueltas. ¿Cuántos metros avanza? ${ap}`, r: v4(PI * d * k / 100), u: 'm',
            pistas: ['¿Cuánto avanza en una vuelta?', `En una vuelta, ${m(`3,14 · ${d} = ${n(v4(PI * d))}`)} cm.`],
            err: [[v4(PI * d * k), 'Eso está en centímetros.'], [d * k / 100, 'En una vuelta avanza el borde, no el diámetro.']],
            por: `${m(`${n(v4(PI * d))} · ${k} = ${n(v4(PI * d * k))}`)} cm.`
          })
        },
        {
          tipo: 'num', ini: [60, 20, 45], rnd: () => { const c = azar(2, 6), d = azar(2, 6) * 10; return [d * c, d, azar(3, 20) * 5]; },
          make: (D, d, v) => ({
            q: `Dos ruedas recorren la misma distancia. La grande tiene ${D} cm de diámetro y da ${v} vueltas. La chica tiene ${d} cm de diámetro. ¿Cuántas vueltas da?`, r: v * D / d,
            pistas: ['¿Cuántas veces entra un diámetro en el otro?', 'La longitud es proporcional al diámetro: no hace falta usar π.'],
            err: [[v * d / D, 'La chica avanza menos en cada vuelta: necesita más.'], [v, 'Avanzan distinto en cada vuelta.']],
            por: `El borde de la grande es ${D / d} veces el de la chica: ${m(`${v} · ${D / d} = ${v * D / d}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Alguien dice: "en un círculo muy grande, la longitud dividida por el diámetro tiene que dar más". ¿Qué le respondés?',
          modelo: 'Da siempre lo mismo. Un círculo grande es uno chico ampliado: si el diámetro se multiplica por 100, el borde también. Al dividirlos, el 100 se simplifica y queda π.',
          mirar: ['Dice que los dos se multiplican por el mismo número.', 'Concluye que el cociente no cambia.']
        }
      ]
    },
    {
      id: 'puntos', t: 'Por tres puntos', sec: 'Sección 5', pag: '136 y 137', antes: [],
      meta: 'Encontrar el centro de la circunferencia que pasa por tres puntos.',
      esencial: [
        ['El centro está a la misma distancia de los tres puntos.', ''],
        ['Por eso está en la mediatriz de cada segmento.', 'La mediatriz de AB es perpendicular a AB y pasa por su punto medio.'],
        ['Con dos mediatrices alcanza.', 'El centro es el punto donde se cortan.'],
        ['Por tres puntos alineados no pasa ninguna circunferencia.', 'Las mediatrices son paralelas.']
      ],
      fig: () => { const o = [170, 86], r = 66, a = polar(...o, r, 205), b = polar(...o, r, 100), c = polar(...o, r, 10), w = (p, q) => { const M = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], u = [o[0] - M[0], o[1] - M[1]], l = Math.hypot(...u); return L(+(M[0] - u[0] / l * 34).toFixed(1), +(M[1] - u[1] / l * 34).toFixed(1), +(o[0] + u[0] / l * 26).toFixed(1), +(o[1] + u[1] / l * 26).toFixed(1), 'eje'); }; return svg(340, 160, C(...o, r, 'nada') + L(...a, ...b, 'gr') + L(...b, ...c, 'gr') + w(a, b) + w(b, c) + [a, b, c, o].map(q => C(...q, 4, 'n')).join('') + T(a[0] - 12, a[1] + 8, 'A', 'f') + T(b[0] - 4, b[1] - 8, 'B', 'f') + T(c[0] + 13, c[1] + 4, 'C', 'f') + T(166, 108, 'O', 'f'), 'Circunferencia que pasa por A, B y C. Las mediatrices de AB y BC se cortan en el centro O'); },
      ejemplo: {
        t: 'Encontrar el centro de la circunferencia que pasa por (0; 0), (8; 0) y (0; 6)',
        pasos: [
          [`${x} = 4`, 'La mediatriz del segmento horizontal: pasa por la mitad, en 4.'],
          ['<i>y</i> = 3', 'La mediatriz del segmento vertical.'],
          ['O = (4; 3)', 'Se cortan ahí.'],
          [`${raiz('4² + 3²')} = 5`, 'El radio es la distancia de O a (0; 0). A los otros dos también hay 5.']
        ]
      },
      cuidado: 'El centro no siempre queda adentro del triángulo.',
      videos: [['tres-puntos', 'Tres puntos y una circunferencia']],
      ej: [
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 2)],
          make: t => {
            const [q, ok, ops, err, por] = [
              ['¿Cuántas circunferencias pasan por tres puntos que no están alineados?', 0, ['Una', 'Ninguna', 'Infinitas'], [[1, 'Las mediatrices se cortan: hay un centro.'], [2, 'Eso pasa con dos puntos. Con tres, el centro es uno solo.']], 'Las mediatrices se cortan en un solo punto.'],
              ['¿Cuántas circunferencias pasan por tres puntos alineados?', 1, ['Una', 'Ninguna', 'Infinitas'], [[0, 'Las mediatrices son paralelas: no hay centro.'], [2, 'Ningún punto está a la misma distancia de los tres.']], 'Las mediatrices son paralelas y no se cortan.'],
              ['¿Cuántas circunferencias pasan por dos puntos?', 2, ['Una', 'Ninguna', 'Infinitas'], [[0, 'Hay muchas: el centro puede ser cualquier punto de la mediatriz.'], [1, 'Buscá un punto que esté a la misma distancia de los dos.']], 'El centro puede ser cualquier punto de la mediatriz.']][t];
            return { q, ok, ops, err, por, pistas: ['El centro está a la misma distancia de todos.', '¿Cómo son las mediatrices?'] };
          }
        },
        {
          tipo: 'num', ini: [10, 4], rnd: () => { let a, b; do { a = azar(1, 9) * 2; b = azar(1, 9) * 2; } while (a === b); return [a, b]; },
          make: (a, b) => ({
            q: `¿Cuáles son las coordenadas del centro de la circunferencia que pasa por ${m('(0; 0)')}, ${m(`(${a}; 0)`)} y ${m(`(0; ${b})`)}?`, r: [a / 2, b / 2], rot: ['Primera', 'Segunda'],
            pistas: ['La mediatriz de un segmento horizontal es vertical.', `Una mediatriz pasa por ${a / 2} en el eje horizontal.`],
            err: [[[a, b], 'Las mediatrices pasan por la mitad de cada segmento.'], [[b / 2, a / 2], 'Están cambiadas las coordenadas.']],
            por: `Las mediatrices son ${m(`${x} = ${a / 2}`)} e ${m(`<i>y</i> = ${b / 2}`)}.`
          })
        },
        {
          tipo: 'num', ini: [9, 12, 15], rnd: () => { const [a, b, c] = elegir([3, 4, 5], [5, 12, 13], [8, 15, 17]), k = azar(1, 4); return [a * k, b * k, c * k]; },
          make: (a, b, c) => ({
            q: `Un rectángulo mide ${a} cm por ${b} cm. ¿Cuál es el radio de la circunferencia que pasa por sus cuatro vértices?`, r: c / 2, u: 'cm',
            pistas: ['¿Qué punto está a la misma distancia de los cuatro vértices?', `Las diagonales se cortan por la mitad. Cada una mide ${c} cm.`],
            err: [[c, 'Esa es la diagonal: es el diámetro.'], [(a + b) / 2, 'Hace falta la diagonal, con Pitágoras.']],
            por: `El centro es el cruce de las diagonales. ${m(`${raiz(`${a}² + ${b}²`)} = ${c}`)}, y el radio es la mitad.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: 'Marcás tres puntos distintos. ¿Cuándo no hay ninguna circunferencia que pase por los tres?', ok: 2, ops: ['Cuando están muy lejos', 'Cuando dos están más cerca entre sí', 'Cuando están en línea recta'],
            pistas: ['¿Dónde estaría el centro?', '¿Cuándo no se cortan las mediatrices?'],
            err: [[0, 'Lejos o cerca, las mediatrices se cortan si no están alineadas.'], [1, 'Igual hay un punto a la misma distancia de las tres.']],
            por: 'Si están alineadas, las mediatrices son paralelas.'
          })
        },
        {
          tipo: 'txt', q: 'Encontraste el dibujo de una circunferencia sin el centro marcado. ¿Cómo lo encontrás? Explicá por qué funciona.',
          modelo: 'Marco tres puntos sobre la circunferencia y trazo las mediatrices de dos de los segmentos que forman. Donde se cortan está el centro, porque los puntos de una mediatriz están a la misma distancia de los dos extremos.',
          mirar: ['Usa dos mediatrices.', 'Explica que el centro está a igual distancia de los tres puntos.']
        }
      ]
    },
    {
      id: 'encerrar', t: 'Aproximación de π con polígonos', sec: 'Sección 2', pag: '129 y 130', antes: ['longitud'],
      meta: 'Acotar π con polígonos y usar esas cotas.',
      esencial: [
        ['Un polígono de adentro es más corto que la circunferencia. Uno de afuera, más largo.', ''],
        ['Con diámetro 1, la circunferencia mide π.', 'Los dos perímetros lo encierran.'],
        ['Con más lados, la cota mejora.', 'Con 12 lados, π está entre 3,105 y 3,216.'],
        ['π es irracional.', 'Su decimal no termina ni se repite. 3,14 es una aproximación.']
      ],
      fig: () => { const o = [90, 74], h = r => [0, 60, 120, 180, 240, 300].map(g => polar(...o, r, g)), g2 = [250, 74]; return svg(340, 150, C(...o, 58, 'nada') + P(h(58), 'g') + C(...g2, 58, 'nada') + P([30, 90, 150, 210, 270, 330].map(g => polar(...g2, 67, g)), 'nada gr'), 'A la izquierda, un hexágono adentro de la circunferencia. A la derecha, uno afuera'); },
      ejemplo: {
        t: 'Una circunferencia tiene 1 m de diámetro. ¿Por qué mide más de 3 m y menos de 4 m?',
        pasos: [
          ['radio = 0,5 m', 'Es la mitad del diámetro.'],
          ['6 · 0,5 = 3', 'El hexágono de adentro tiene 6 lados iguales al radio. Es más corto.'],
          ['4 · 1 = 4', 'El cuadrado de afuera tiene lados de 1 m. Es más largo.'],
          ['3 < π < 4', 'La circunferencia mide π metros y queda entre los dos.']
        ]
      },
      cuidado: 'Una cota de adentro es siempre menor que π. No es un valor de π.',
      videos: [['encerrar-a-pi', 'Encerrar a π']],
      ej: [
        {
          tipo: 'op', ini: [3.12], rnd: () => [elegir(3.05, 3.09, 3.12, 3.18, 3.2, 3.25, 3.3)],
          make: v => {
            const ok = v < 3.105 ? 0 : v > 3.216 ? 1 : 2; return {
              q: `Se sabe que ${m('3,105 < π < 3,216')}. Alguien dice que π vale ${n(v)}. Solo con esas cotas, ¿qué podés decir?`, ok, ops: ['No puede ser: es muy chico', 'No puede ser: es muy grande', 'Las cotas no alcanzan para descartarlo'],
              pistas: [`¿${n(v)} está entre las dos cotas?`, 'Compará con 3,105 y con 3,216.'],
              err: [[0, `${n(v)} es mayor que 3,105.`], [1, `${n(v)} es menor que 3,216.`], [2, 'Queda fuera del intervalo.']].filter(e => e[0] !== ok),
              por: ok === 2 ? 'Está adentro del intervalo. Para decidir hace falta una cota mejor.' : `π está entre 3,105 y 3,216, y ${n(v)} queda afuera.`
            };
          }
        },
        {
          tipo: 'num', ini: [20], rnd: () => [elegir(10, 20, 30, 40, 60, 80, 200)],
          make: d => ({
            q: `Usá ${m('3,105 < π < 3,216')}. ¿Entre qué valores está la longitud de una circunferencia de ${d} cm de diámetro?`, r: [v4(3.105 * d), v4(3.216 * d)], rot: ['Más de (cm)', 'Menos de (cm)'],
            pistas: ['La longitud es π por el diámetro.', `Multiplicá las dos cotas por ${d}.`],
            err: [[[v4(6.21 * d), v4(6.432 * d)], 'El dato ya es el diámetro.'], [[v4(3.105 * d / 2), v4(3.216 * d / 2)], 'Usá el diámetro, no el radio.']],
            por: `${m(`3,105 · ${d} = ${n(v4(3.105 * d))}`)} y ${m(`3,216 · ${d} = ${n(v4(3.216 * d))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [7], rnd: () => [azar(2, 25)],
          make: r => ({
            q: `Un hexágono regular está adentro de una circunferencia de ${r} cm de radio, con los vértices sobre ella. ¿Cuál es su perímetro?`, r: 6 * r, u: 'cm',
            pistas: ['¿Cuánto mide el lado de ese hexágono?', 'El lado es igual al radio.'],
            err: [[3 * r, 'Son 6 lados de un radio cada uno.'], [12 * r, 'El lado es igual al radio, no al diámetro.']],
            por: `${m(`6 · ${r} = ${6 * r}`)}. Son 3 diámetros, y la circunferencia mide un poco más.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: '¿Qué afirmación sobre π es verdadera?', ok: 1, ops: ['Vale exactamente 3,14', 'Su decimal no termina ni se repite', 'Cambia un poco de un círculo a otro'],
            pistas: ['¿3,14 es una fracción?', 'El libro admite que π es irracional.'],
            err: [[0, '3,14 es una aproximación.'], [2, 'Cambian las mediciones. π es siempre el mismo.']],
            por: 'π es irracional: 3,14159265…'
          })
        },
        {
          tipo: 'txt', q: 'Si en lugar de un polígono de 12 lados se usa uno de 24, adentro y afuera, ¿qué pasa con las cotas de π? ¿Por qué?',
          modelo: 'Se acercan. El polígono de adentro se pega más a la circunferencia y su perímetro crece, pero sigue siendo menor. El de afuera también se pega más y su perímetro baja. π queda en un intervalo más chico.',
          mirar: ['Dice que la cota de adentro sube y la de afuera baja.', 'Dice que π sigue quedando entre las dos.']
        }
      ]
    },
    {
      id: 'area', t: 'Área del círculo', sec: 'Sección 3', pag: '132 a 134', antes: ['longitud'],
      meta: 'Calcular el área de un círculo y de una corona.',
      esencial: [
        ['El área es π por el radio al cuadrado.', m('A = πr²')],
        ['Sale de cortar en triángulos desde el centro.', `Las bases juntan ${m('2πr')} y la altura se acerca al radio: ${m(`${fr('2πr · r', 2)} = πr²`)}.`],
        ['Si el radio se duplica, el área se multiplica por 4.', ''],
        ['El área de una corona es el círculo grande menos el chico.', '']
      ],
      fig: () => { const o = [92, 72], g = Array.from({ length: 12 }, (_, i) => polar(...o, 60, i * 30 + 15)); let s = P(g, 'b') + g.map(q => L(...o, ...q)).join('') + P([o, g[8], g[9]], 'g') + C(...o, 60, 'nada'); const w = 24; for (let i = 0; i < 6; i++) s += P([[180 + i * w, 104], [180 + (i + 1) * w, 104], [180 + (i + .5) * w, 44]], 'g') + (i < 5 ? P([[180 + (i + .5) * w, 44], [180 + (i + 1.5) * w, 44], [180 + (i + 1) * w, 104]], 'b') : ''); return svg(340, 146, s + T(252, 124, 'casi πr', 'f') + T(334, 78, 'r', 'f'), 'Un polígono de 12 lados cortado en triángulos, que acomodados alternados forman casi un rectángulo de base π r y altura r'); },
      ejemplo: {
        t: 'Una fuente redonda tiene 8 m de diámetro. ¿Qué superficie ocupa?',
        pasos: [
          ['r = 8 ÷ 2 = 4', 'La fórmula usa el radio.'],
          ['4² = 16', 'Primero, el cuadrado.'],
          ['A = 16π', 'Es el valor exacto.'],
          ['3,14 · 16 = 50,24', 'Son unos 50,24 m².']
        ]
      },
      cuidado: `${m('πr²')} es π por ${m('r · r')}. No es π por r, todo al cuadrado, ni π por el doble de r.`,
      videos: [['area-del-circulo', 'El área del círculo']],
      ej: [
        {
          tipo: 'num', ini: [7, 0], rnd: () => [azar(2, 12), azar(0, 1)],
          make: (r, t) => ({
            q: `¿Cuál es el área de un círculo de ${t ? 2 * r : r} cm de ${t ? 'diámetro' : 'radio'}? ${ap}`, r: v4(PI * r * r), u: 'cm²',
            pistas: ['¿Cuánto mide el radio?', m(`3,14 · ${r}²`)],
            err: [[v4(PI * 4 * r * r), 'Usaste el diámetro. La fórmula lleva el radio.'], [v4(PI * 2 * r), 'Eso es la longitud de la circunferencia.'], [v4(PI * PI * r * r), 'El cuadrado es solo del radio.']].filter(e => e[0] !== v4(PI * r * r)),
            por: `${m(`3,14 · ${r}² = 3,14 · ${r * r} = ${n(v4(PI * r * r))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [9, 5], rnd: () => { const a = azar(3, 10); return [a + azar(1, 4), a]; },
          make: (R0, r) => ({
            q: `Una corona circular tiene radios de ${R0} cm y ${r} cm. ¿Cuál es su área? ${ap}`, r: v4(PI * (R0 * R0 - r * r)), u: 'cm²',
            pistas: ['Es un círculo al que se le quita otro.', m(`3,14 · ${R0}² − 3,14 · ${r}²`)],
            err: [[v4(PI * (R0 - r) ** 2), 'Restaste los radios antes de elevar. Hay que restar las áreas.'], [v4(PI * (R0 * R0 + r * r)), 'El círculo chico se quita.']],
            por: `${m(`3,14 · (${R0 * R0} − ${r * r}) = ${n(v4(PI * (R0 * R0 - r * r)))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [81], rnd: () => [azar(2, 15) ** 2],
          make: a => ({
            q: `El área de un círculo es ${m(kp(a))} cm². ¿Cuánto mide su radio?`, r: Math.sqrt(a), u: 'cm',
            pistas: [`¿Qué número al cuadrado da ${a}?`, m(`r² = ${a}`)],
            err: [[a / 2, 'Hace falta la raíz cuadrada, no la mitad.'], [2 * Math.sqrt(a), 'Ese es el diámetro.']].filter(e => e[0] !== Math.sqrt(a)),
            por: `${m(`${raiz(a)} = ${Math.sqrt(a)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [3], rnd: () => [azar(3, 10)],
          make: k => ({
            q: `El radio de un círculo se multiplica por ${k}. ¿Por cuánto se multiplica su área?`, r: k * k,
            pistas: ['Probá con radio 1.', `Con radio 1 es π. ¿Y con radio ${k}?`],
            err: [[k, 'Eso pasa con la longitud. En el área, el radio está al cuadrado.'], [2 * k, `${k}² es ${k} · ${k}.`]],
            por: `${m(`${k}² = ${k * k}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Un cantero redondo de 2 m de radio lleva 3 bolsas de tierra. Para otro de 4 m de radio, igual de profundo, alguien compra 6 bolsas. ¿Le alcanzan?',
          modelo: 'No. El radio es el doble, así que el área es 4 veces la del primero. Hacen falta 12 bolsas.',
          mirar: ['Dice que el área se multiplica por 4.', 'Calcula cuántas bolsas hacen falta.']
        }
      ]
    },
    {
      id: 'arcos', t: 'Arcos y sectores', sec: 'Sección 4', pag: '134 a 136', antes: ['area'],
      meta: 'Calcular una parte de la circunferencia o del círculo.',
      esencial: [
        ['Un arco es un tramo de la circunferencia. Un sector, una porción del círculo.', ''],
        ['El ángulo dice qué parte es.', `Con 90° es ${m(`${fr(90, 360)} = ${fr(1, 4)}`)}.`],
        ['Arco: esa parte de la circunferencia.', m(`${fr('α', 360)} · 2πr`)],
        ['Sector: la misma parte del círculo.', m(`${fr('α', 360)} · πr²`)],
        ['Si conocés el arco, no hace falta el ángulo.', `El sector es ${m(fr('arco · r', 2))}.`]
      ],
      fig: () => svg(340, 140, C(110, 70, 60, 'nada') + sector(110, 70, 60, 120) + ang(110, 70, 0, 120, 16, '120°', 16) + T(140, 86, 'r = 6 cm') + T(178, 26, 'arco', 'izq') + T(230, 66, 'un tercio', 'f izq') + T(230, 84, 'del círculo', 'f izq'), 'Un sector de 120 grados, que es un tercio del círculo'),
      ejemplo: {
        t: 'Un sector tiene 120° y 6 cm de radio. ¿Cuánto miden su arco y su área?',
        pasos: [
          [`${fr(120, 360)} = ${fr(1, 3)}`, 'Es un tercio del círculo.'],
          [`${fr(1, 3)} · 2π · 6 = 4π`, 'El arco: unos 12,56 cm.'],
          [`${fr(1, 3)} · π · 6² = 12π`, 'El área: unos 37,68 cm².'],
          [`${fr('4π · 6', 2)} = 12π`, 'Comprobamos con el arco por el radio, dividido 2.']
        ]
      },
      cuidado: 'El arco es un largo y sale de la longitud. El sector es una superficie y sale del área.',
      videos: [['parte-de-la-vuelta', 'Una parte de la vuelta']],
      ej: [
        {
          tipo: 'num', ini: [60, 9], rnd: () => { const [g, k] = elegir([90, 2], [60, 3], [120, 3], [45, 4], [180, 1], [72, 5], [40, 9]); return [g, k * azar(1, 4)]; },
          make: (g, r) => ({
            q: `¿Cuánto mide el arco de un sector de ${g}° y ${n(r)} cm de radio? ${ap}`, r: v4(PI * 2 * r * g / 360), u: 'cm',
            pistas: ['¿Qué parte de la vuelta es el ángulo?', `${m(fr(g, 360))} de ${m(`2 · 3,14 · ${n(r)}`)}.`],
            err: [[v4(PI * r * r * g / 360), 'Eso es el área del sector.'], [v4(PI * r * g / 360), 'La circunferencia es 2πr: falta un factor 2.']].filter(e => Math.abs(e[0] - PI * 2 * r * g / 360) > 1e-6),
            por: `${m(`${simple(g, 360)} · 2 · 3,14 · ${n(r)} = ${n(v4(PI * 2 * r * g / 360))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [90, 8], rnd: () => { const [g, r] = elegir([90, 2], [90, 4], [90, 6], [90, 10], [60, 6], [60, 12], [120, 3], [120, 9], [180, 4], [180, 10], [45, 4], [45, 8], [72, 5], [72, 10], [40, 3], [40, 6], [40, 9]); return [g, r]; },
          make: (g, r) => ({
            q: `¿Cuál es el área de un sector de ${g}° y ${r} cm de radio? ${ap}`, r: v4(PI * r * r * g / 360), u: 'cm²',
            pistas: ['¿Qué parte del círculo es?', `${m(fr(g, 360))} de ${m(`3,14 · ${r}²`)}.`],
            err: [[v4(PI * 2 * r * g / 360), 'Eso es el arco.'], [v4(PI * r * r), 'Ese es el círculo entero.']].filter(e => Math.abs(e[0] - PI * r * r * g / 360) > 1e-6),
            por: `${m(`${simple(g, 360)} · 3,14 · ${r * r} = ${n(v4(PI * r * r * g / 360))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [14, 9], rnd: () => { const r = azar(4, 15); let a; do a = azar(5, 24); while (a >= 6 * r); return [a, r]; },
          make: (a, r) => ({
            q: `Un sector tiene un arco de ${a} cm y un radio de ${r} cm. ¿Cuál es su área?`, r: a * r / 2, u: 'cm²',
            pistas: ['No hace falta el ángulo.', 'Tiene la misma área que un triángulo con el arco de base y el radio de altura.'],
            err: [[a * r, 'Falta dividir por 2.'], [v4(PI * r * r), 'Ese es el círculo entero.']],
            por: `${m(`${fr(`${a} · ${r}`, 2)} = ${n(a * r / 2)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [5], rnd: () => [elegir(3, 4, 5, 6, 8, 9, 10, 12)],
          make: k => ({
            q: `Una torta redonda se corta en ${k} porciones iguales. ¿Cuántos grados tiene cada una?`, r: 360 / k, u: '°',
            pistas: ['¿Cuántos grados tiene la vuelta entera?', m(`360 ÷ ${k}`)],
            err: [[180 / k, 'La vuelta entera tiene 360°.']],
            por: `${m(`360 ÷ ${k} = ${360 / k}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'En un mismo círculo hay un sector de 40° y otro de 120°. ¿Cuántas veces más largo es el arco del segundo? ¿Y su área? Explicalo sin calcular.',
          modelo: 'Las dos cosas son 3 veces mayores. En el sector de 120° entran justo tres de 40°, y cada uno aporta el mismo arco y la misma área.',
          mirar: ['Dice que el arco y el área se triplican.', 'Usa que el radio es el mismo.']
        }
      ]
    },
    {
      id: 'angulos', t: 'Ángulo central e inscripto', sec: 'Sección 5.1', pag: '137 a 139', antes: ['arcos'],
      meta: 'Relacionar los ángulos que abarcan un mismo arco.',
      esencial: [
        ['El ángulo central tiene el vértice en el centro.', ''],
        ['El inscripto tiene el vértice en la circunferencia, y sus lados la cortan.', ''],
        ['Si abarcan el mismo arco, el central es el doble del inscripto.', 'Por eso todos los inscriptos de un mismo arco son iguales.'],
        ['Si el arco es media circunferencia, el inscripto es recto.', 'El central mide 180°.'],
        ['El semiinscripto tiene un lado tangente.', 'También es la mitad del central.']
      ],
      fig: () => { const o = [170, 92], r = 74, a = polar(...o, r, 220), b = polar(...o, r, 320), q = polar(...o, r, 140), dir = (u, v) => Math.atan2(u[1] - v[1], v[0] - u[0]) * 180 / Math.PI; return svg(340, 186, C(...o, r, 'nada') + L(...a, ...o, 'gr') + L(...q, ...b, 'gr') + L(...q, ...a, 'gr') + ang(...o, 220, 320, 17, '100°', 14) + ang(...q, dir(q, a) , dir(q, b), 22, '50°', 14) + [a, b, q, o].map(u => C(...u, 4, 'n')).join('') + T(a[0] - 12, a[1] + 14, 'A', 'f') + T(b[0] + 12, b[1] + 14, 'B', 'f') + T(q[0] - 12, q[1] - 4, 'P', 'f') + T(182, 84, 'O', 'f'), 'Circunferencia de centro O. PB es un diámetro. El ángulo central AOB mide 100° y el inscripto APB, 50°'); },
      ejemplo: {
        t: 'PB es un diámetro y el ángulo central AOB mide 100°. ¿Cuánto mide el inscripto APB?',
        pasos: [
          ['180° − 100° = 80°', 'Es el ángulo AOP, porque P, O y B están alineados.'],
          ['OA = OP', 'Son radios. Los ángulos de A y de P son iguales.'],
          [`${fr('180° − 80°', 2)} = 50°`, 'Los tres ángulos del triángulo AOP suman 180°.'],
          ['50° · 2 = 100°', 'El central es el doble del inscripto.']
        ]
      },
      cuidado: 'Antes de usar el doble o la mitad, fijate que los dos ángulos abarquen el mismo arco.',
      videos: [['la-mitad-del-central', 'La mitad del central']],
      ej: [
        {
          tipo: 'num', ini: [84], rnd: () => [azar(20, 85) * 2],
          make: c => ({
            q: `Un ángulo central mide ${c}°. ¿Cuánto mide un inscripto que abarca el mismo arco?`, r: c / 2, u: '°',
            pistas: ['¿Cuál de los dos es más grande?', 'El central es el doble del inscripto.'],
            err: [[2 * c, 'Es al revés: el central es el doble.'], [c, 'Los iguales son dos inscriptos. El central es más grande.'], [180 - c, 'No suman 180°: uno es la mitad del otro.']].filter(e => e[0] !== c / 2),
            por: `${m(`${c} ÷ 2 = ${n(c / 2)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [37], rnd: () => { let k; do k = azar(20, 88); while (k === 35); return [k]; },
          make: i => ({
            q: `Un ángulo inscripto mide ${i}°. ¿Cuánto mide el central que abarca el mismo arco?`, r: 2 * i, u: '°',
            pistas: ['¿Es más grande o más chico?', 'Es el doble.'],
            err: [[i / 2, 'Es al revés: el inscripto es la mitad.'], [i, 'El central es más grande.']],
            por: `${m(`2 · ${i} = ${2 * i}`)}.`
          })
        },
        {
          tipo: 'op', ini: [62], rnd: () => [elegir(azar(25, 59), azar(61, 85))],
          make: i => ({
            q: `A, B, P y Q están en una circunferencia. P y Q quedan del mismo lado de la cuerda AB. El ángulo APB mide ${i}°. ¿Cuánto mide AQB?`, ok: 2, ops: [`${180 - i}°`, `${2 * i}°`, `${i}°`],
            pistas: ['¿Qué arco abarca cada uno?', '¿Cuánto mide el central de ese arco?'],
            err: [[0, 'Eso pasa si P y Q quedan uno de cada lado de AB.'], [1, 'Ese es el central. Q está en la circunferencia.']],
            por: 'Los dos son la mitad del mismo central.'
          })
        },
        {
          tipo: 'num', ini: [41], rnd: () => { let k; do k = azar(15, 75); while (k === 28 || k === 45); return [k]; },
          make: a => ({
            q: `AB es un diámetro y P es otro punto de la circunferencia. El ángulo PAB mide ${a}°. ¿Cuánto mide PBA?`, r: 90 - a, u: '°',
            pistas: ['¿Cuánto mide el ángulo de vértice P?', `Abarca media circunferencia: es recto. Los tres suman 180°.`],
            err: [[180 - a, 'Falta restar el ángulo de P.'], [90, 'Ese es el de P.'], [a, 'Serían iguales solo si P estuviera en la mitad del arco.']],
            por: `${m(`180 − 90 − ${a} = ${90 - a}`)}.`
          })
        },
        {
          tipo: 'num', ini: [54], rnd: () => [azar(20, 85)],
          make: s => ({
            q: `Un ángulo semiinscripto mide ${s}°. ¿Cuánto mide el central que abarca el mismo arco?`, r: 2 * s, u: '°',
            pistas: ['El semiinscripto se comporta como un inscripto.', 'Es la mitad del central.'],
            err: [[s / 2, 'Es al revés: el central es el doble.'], [s, 'Un inscripto del mismo arco mide eso. El central, más.'], [90 - s, 'Ese ángulo está entre la cuerda y el radio.']],
            por: `${m(`2 · ${s} = ${2 * s}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'En el borde de una plaza redonda hay un mural curvo. Dos personas lo miran desde el borde, del lado de enfrente, en lugares distintos. ¿Quién lo ve con un ángulo más grande? ¿Y desde el centro de la plaza?',
          modelo: 'Las dos lo ven con el mismo ángulo: son inscriptos que abarcan el mismo arco, el del mural. Desde el centro, el ángulo es central y mide el doble.',
          mirar: ['Reconoce dos inscriptos del mismo arco.', 'Dice que el central es el doble.']
        }
      ]
    }
  ],

  diag: [
    { t: 'longitud', q: 'Una circunferencia tiene 5 cm de radio. ¿Cuánto mide?', ok: 1, ops: [m('5π cm'), m('10π cm'), m('25π cm')], err: { 0: 'Usaste el radio como si fuera el diámetro.', 2: 'Eso corresponde al área.' } },
    { t: 'longitud', q: 'Una rueda tiene el triple de diámetro que otra. ¿Cuánto más avanza en una vuelta?', ok: 0, ops: ['El triple', '9 veces más', 'Lo mismo'], err: { 1: 'Eso pasa con el área.', 2: 'La longitud es proporcional al diámetro.' } },
    { t: 'puntos', q: '¿Dónde está el centro de la circunferencia que pasa por A, B y C?', ok: 2, ops: ['En el punto medio de AB', 'Siempre adentro del triángulo', 'Donde se cortan las mediatrices'], err: { 0: 'Ese punto está a igual distancia de A y de B, pero falta C.', 1: 'Puede quedar afuera.' } },
    { t: 'puntos', q: '¿Pasa una circunferencia por tres puntos alineados?', ok: 1, ops: ['Sí, una muy grande', 'No', 'Sí, muchas'], err: { 0: 'Las mediatrices son paralelas: no hay centro.', 2: 'Ningún punto está a igual distancia de los tres.' } },
    { t: 'encerrar', q: 'Un polígono está adentro de una circunferencia de 1 m de diámetro. Su perímetro es 3,1 m. ¿Qué sabemos?', ok: 0, ops: ['π es mayor que 3,1', 'π es igual a 3,1', 'π es menor que 3,1'], err: { 1: 'El polígono es más corto que la circunferencia.', 2: 'El polígono está adentro: es más corto.' } },
    { t: 'encerrar', q: '¿Cuánto vale π?', ok: 2, ops: ['3,14 justo', fr(22, 7), 'Un decimal que no termina ni se repite'], err: { 0: 'Es una aproximación.', 1: 'Es una aproximación. π no es una fracción.' } },
    { t: 'area', q: 'Un círculo tiene 6 cm de radio. ¿Cuál es su área?', ok: 1, ops: [m('12π cm²'), m('36π cm²'), m('144π cm²')], err: { 0: 'Eso corresponde a la longitud. 6² es 6 · 6.', 2: 'Usaste el diámetro.' } },
    { t: 'area', q: 'Si el radio se duplica, ¿qué pasa con el área del círculo?', ok: 2, ops: ['Se duplica', 'Se multiplica por 3', 'Se multiplica por 4'], err: { 0: 'Eso pasa con la longitud.', 1: 'Probá: 1² es 1 y 2² es 4.' } },
    { t: 'arcos', q: '¿Qué parte del círculo es un sector de 60°?', ok: 0, ops: [fr(1, 6), fr(1, 3), fr(1, 60)], err: { 1: 'Se compara con 360°, no con 180°.', 2: 'Se divide 60 por 360.' } },
    { t: 'arcos', q: 'Un sector de 90° tiene 4 cm de radio. ¿Cuánto mide su arco?', ok: 1, ops: [m('4π cm'), m('2π cm'), m('8π cm')], err: { 0: 'Es el valor del área. Para el arco, un cuarto de 8π.', 2: 'Esa es la circunferencia entera.' } },
    { t: 'angulos', q: 'Un ángulo central mide 80°. ¿Cuánto mide un inscripto que abarca el mismo arco?', ok: 1, ops: ['160°', '40°', '80°'], err: { 0: 'Es al revés: el central es el doble.', 2: 'El vértice está más lejos del arco: el ángulo es más chico.' } },
    { t: 'angulos', q: 'AB es un diámetro y P es otro punto de la circunferencia. ¿Cuánto mide el ángulo APB?', ok: 0, ops: ['90°', '180°', 'Depende de P'], err: { 1: 'Ese es el central. El inscripto es la mitad.', 2: 'Todos los inscriptos que abarcan el mismo arco son iguales.' } }
  ],

  examen: [
    {
      temas: ['longitud'], q: [`Una rueda de bicicleta tiene 60 cm de diámetro. ${ap}`, ['¿Cuántos metros avanza en 300 vueltas?', '¿Cuántas vueltas da para avanzar 942 m?']],
      res: [`<b>a)</b> Por vuelta, ${m('3,14 · 60 = 188,4')} cm. En 300 vueltas, 56.520 cm: 565,2 m.`, `<b>b)</b> ${m('942 ÷ 1,884 = 500')} vueltas.`],
      si: 'Cuida las unidades.', no: 'Usar 60 cm como radio.'
    },
    {
      temas: ['puntos'], q: ['Una circunferencia pasa por (0; 0), (6; 0) y (0; 8).', ['Encontrá el centro.', 'Calculá el radio y comprobalo con dos de los puntos.']],
      res: [`<b>a)</b> Las mediatrices son ${m(`${x} = 3`)} e ${m('<i>y</i> = 4')}: el centro es (3; 4).`, `<b>b)</b> ${m(`${raiz('3² + 4²')} = 5`)}. Hasta (6; 0) también: avanza 3 y baja 4.`],
      si: 'Explica por qué usa las mediatrices.', no: 'Tomar como centro un vértice.'
    },
    {
      temas: ['encerrar'], q: [`Una tapa redonda tiene justo 20 cm de diámetro. Usá ${m('3,105 < π < 3,216')}.`, ['¿Entre qué valores está su contorno?', 'Alguien midió el contorno y anotó 65 cm. ¿Puede estar bien?', `Otra persona anotó 63,8 cm. ¿Qué podés decir? ¿Y si sabés que ${m('3,14 < π < 3,15')}?`]],
      res: ['<b>a)</b> Entre 62,1 cm y 64,32 cm.', '<b>b)</b> No: 65 es mayor que 64,32.', '<b>c)</b> Con las primeras cotas no se puede descartar. Con las otras sí: el contorno es menor que 63 cm.'],
      si: 'Compara cada medida con las cotas.', no: 'Usar 3,14 como valor exacto.'
    },
    {
      temas: ['area'], q: [`Una pileta redonda de 6 m de diámetro tiene alrededor un camino de 1 m de ancho. ${ap}`, ['¿Qué superficie ocupa la pileta?', '¿Y el camino?']],
      res: [`<b>a)</b> ${m('3,14 · 3² = 28,26')}: 28,26 m².`, `<b>b)</b> El radio de afuera es 4: ${m('3,14 · (16 − 9) = 21,98')} m².`],
      si: 'Resta áreas, no radios.', no: 'En b, calcular un círculo de radio 1.'
    },
    {
      temas: ['arcos'], q: ['Un limpiaparabrisas de 50 cm de largo gira 144°.', ['¿Qué parte del círculo barre?', 'Calculá el arco que recorre la punta y el área que limpia. Escribilos con π.']],
      res: [`<b>a)</b> ${m(`${fr(144, 360)} = ${fr(2, 5)}`)}.`, `<b>b)</b> Arco: ${m(`${fr(2, 5)} · 100π = 40π`)} cm. Área: ${m(`${fr(2, 5)} · 2.500π = 1.000π`)} cm². Coincide con ${m(`${fr('40π · 50', 2)}`)}.`],
      si: 'Usa la misma fracción en los dos.', no: 'Mezclar 2πr con πr².'
    },
    {
      temas: ['longitud', 'area'], q: ['Una foto circular se amplía de modo que su borde mida el triple.', ['¿Qué pasa con el radio?', '¿Qué pasa con el área?', 'El marco cuesta según el borde y el papel, según el área. ¿Qué aumenta más?']],
      res: ['<b>a)</b> Se multiplica por 3: la longitud es proporcional al radio.', '<b>b)</b> Se multiplica por 9.', '<b>c)</b> El papel: 9 veces contra 3.'],
      si: 'Distingue el factor del largo y el del área.', no: 'Contestar que los dos se triplican.'
    },
    {
      temas: ['angulos'], q: ['A, B y P están en una circunferencia de centro O. El ángulo central AOB mide 140° y P está en el arco más grande, a la misma distancia de A que de B.', ['¿Cuánto mide el ángulo APB?', '¿Y los otros dos ángulos del triángulo APB?', '¿Cambia el ángulo de P si el punto se mueve por ese arco?']],
      res: ['<b>a)</b> La mitad del central: 70°.', `<b>b)</b> Son iguales, porque PA = PB: ${m(`${fr('180 − 70', 2)} = 55`)}. Miden 55° cada uno.`, '<b>c)</b> No: sigue abarcando el mismo arco, así que mide siempre 70°. Los otros dos sí cambian.'],
      si: 'Dice qué arco abarca cada ángulo.', no: 'En c, decir que cambia porque el punto se mueve.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[10].resumen = {
  longitud: [
    ['Cuánto mide el borde', 'En todas las circunferencias, el borde mide un poco más de 3 diámetros. Ese número es π.', 'Con 40 cm de diámetro: {3,14 · 40 = 125,6} cm.', '{L = πd}<br>{L = 2πr}', '{d} es el diámetro y {r}, el radio.'],
    ['Al ampliar', 'Si el diámetro se triplica, el borde también se triplica.', 'Con 120 cm de diámetro: {3 · 125,6 = 376,8} cm.', '', 'No hace falta usar π para comparar.']
  ],
  puntos: [
    ['Circunferencia por tres puntos', 'El centro está a la misma distancia de los tres. Se encuentra cruzando dos mediatrices.', 'En el dibujo, O está a la misma distancia de A, B y C.', 'Tres puntos no alineados: una sola circunferencia.', 'Si están alineados, ninguna.']
  ],
  encerrar: [
    ['Encerrar a π', 'Un polígono adentro es más corto que la circunferencia y uno afuera, más largo. π queda en el medio.', 'Con 12 lados: {3,105 < 3,1416} y {3,1416 < 3,216}.', '', 'Con más lados, el intervalo se achica.'],
    ['Qué número es π', 'No es una fracción. Su decimal no termina ni se repite.', '3,14 es una aproximación.', '', 'Para dar un valor exacto, dejá π escrito.']
  ],
  area: [
    ['Área del círculo', 'Multiplicá el radio por sí mismo y después por π.', 'Radio 4 m: {3,14 · 4^{2} = 50,24} m².', '{A = πr^{2}}', 'Con el diámetro, primero dividí por 2.'],
    ['Área de una corona', 'Al círculo grande se le quita el chico.', 'Radios 9 y 5: {81π − 25π = 56π}.', '{A = πR^{2} − πr^{2}}', 'Se restan las áreas, no los radios.']
  ],
  arcos: [
    ['Arco y sector', 'Fijate qué parte de la vuelta es el ángulo. El arco y el sector son esa misma parte del borde y del círculo.', '120° es un tercio. Con radio 6:<br>arco {[1/3] · 12π = 4π}<br>sector {[1/3] · 36π = 12π}', 'arco = {[α/360] · 2πr}<br>sector = {[α/360] · πr^{2}}', ''],
    ['Sector con el arco', 'Es como un triángulo: el arco es la base y el radio, la altura.', '{[4π · 6/2] = 12π}', 'sector = {[arco · r/2]}', '']
  ],
  angulos: [
    ['Central e inscripto', 'El central tiene el vértice en el centro y el inscripto, en la circunferencia. Si abarcan el mismo arco, el central es el doble.', 'En el dibujo: 100° y 50°.', 'inscripto = {[central/2]}', 'El semiinscripto, que tiene un lado tangente, también es la mitad.'],
    ['Media circunferencia', 'Si los lados del inscripto pasan por los extremos de un diámetro, el ángulo es recto.', 'El central mide 180° y el inscripto, 90°.', '', 'No importa dónde esté el vértice.']
  ]
};
CAPS[10].figs = { longitud: 0, puntos: 0, encerrar: 0, area: 0, arcos: 0, angulos: 0 };
mover(10, 'angulos', 'inscripto', 'Mover el vértice');
