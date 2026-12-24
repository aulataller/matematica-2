// Capítulo 3
CAPS[3] = (() => {
const per = s => `${s}…`;                                                    // decimal que sigue: 0,2727…
const irr = (a1, a2, bs) => { let a, b; do { a = azar(a1, a2); b = elegir(...bs); } while (mcd(a, b) > 1 || a >= b); return [a, b]; };
const factores = k => { const l = []; for (let d = 2; k > 1; d++) while (k % d === 0) { l.push(d); k /= d; } return l; };
const comp = k => { const l = factores(k); return [...new Set(l)].map(d => { const c = l.filter(z => z === d).length; return c > 1 ? pot(d, c) : d; }).join(' × '); };
const otros = b => factores(b).find(d => d !== 2 && d !== 5);
const dos = k => String(k).padStart(2, '0');
return {
  num: 3, titulo: 'Primos y decimales: períodos, densidad y redondeo', corto: 'decimales periódicos y error',
  mapa: [['primos', 'error'], ['exacto'], ['fraccion'], ['nueves']],
  fuera: 'Queda en el libro la prueba de que un denominador con otros primos no da decimal exacto (sección 2, páginas 30 y 31).',
  previo: 'Este capítulo usa la <a href="#1/orden">recta de los racionales</a> (capítulo 1), y los primos y las fracciones de Matemática 1 (capítulos 2, 3 y 5).',
  pregunta: '¿todo decimal que se repite es una fracción? ¿Y 0,999…, qué número es?',

  temas: [
    {
      id: 'primos', t: 'Primos y fracciones irreducibles', sec: 'Sección 1', pag: '29 y 30', antes: [],
      meta: 'Descomponer un número en primos y simplificar una fracción hasta el final.',
      esencial: [
        ['Todo número mayor que 1 es un producto de primos.', m(`90 = 2 × ${pot(3, 2)} × 5`)],
        ['Se parte hasta que no se pueda más.', 'Empieces por donde empieces, llegás a los mismos primos.'],
        ['Dos números son coprimos si no comparten ningún primo.', '9 y 10 son coprimos, aunque ninguno es primo.'],
        ['Una fracción es irreducible si arriba y abajo hay coprimos.', 'Ya no se puede simplificar.']
      ],
      fig: () => svg(340, 170, T(170, 18, '90', 'f') + L(160, 24, 110, 50) + L(180, 24, 230, 50) + T(105, 66, '9') + T(236, 66, '10') + L(98, 72, 72, 98) + L(110, 72, 136, 98) + L(228, 72, 204, 98) + L(242, 72, 268, 98) + [[68, 3], [140, 3], [200, 2], [272, 5]].map(([a, b]) => C(a, 112, 15, 'cl') + T(a, 117, b, 'f')).join('') + T(170, 158, '90 = 2 × 3 × 3 × 5'), 'Árbol de factores de 90: 9 por 10, y después 3, 3, 2 y 5'),
      ejemplo: {
        t: `Escribir ${fr(84, 90)} en forma irreducible`,
        pasos: [
          [`84 = ${comp(84)}`, 'Descomponemos el numerador.'],
          [`90 = ${comp(90)}`, 'Y el denominador.'],
          ['2 × 3 = 6', 'Comparten un 2 y un 3.'],
          [`${fr(84, 90)} = ${fr(14, 15)}`, 'Dividimos arriba y abajo por 6. 14 y 15 no comparten primos: terminamos.']
        ]
      },
      cuidado: 'Coprimos no quiere decir que los dos sean primos. Quiere decir que no comparten ninguno.',
      videos: [['arboles-de-factores', 'Dos árboles, los mismos primos']],
      ej: [
        {
          tipo: 'op', ini: [60], rnd: () => [elegir(60, 72, 126, 140, 150, 108, 132, 180, 200)],
          make: k => {
            const l = factores(k), g = l[0] === l[1] ? 4 : l[0] * l[1]; const mal = `${g} × ${comp(k / g)}`, otro = comp(k * 5 / (k % 2 ? 1 : 2)); return {
              q: `¿Cuál es la descomposición en primos de ${k}?`, ok: 1, ops: [m(mal), m(comp(k)), m(otro)],
              pistas: ['Todos los factores tienen que ser primos.', 'Multiplicá para controlar.'],
              err: [[0, `El producto da ${k}, pero ${g} no es primo.`], [2, `Son todos primos, pero el producto da ${k * 5 / 2}.`]],
              por: `${m(`${comp(k)} = ${k}`)} y todos son primos.`
            };
          }
        },
        {
          tipo: 'num', ini: [42, 70], rnd: () => { const g = azar(4, 15); let a, b; do { a = azar(2, 9); b = azar(3, 11); } while (mcd(a, b) > 1 || a >= b); return [a * g, b * g]; },
          make: (a, b) => {
            const g = mcd(a, b); return {
              q: `Escribí ${fr(a, b)} en forma irreducible.`, r: F(a / g, b / g, true),
              pistas: ['¿Qué primos comparten?', `Podés dividir por ${factores(g)[0]} y volver a mirar.`],
              err: [[F(b / g, a / g), 'Diste vuelta la fracción.']],
              por: `Se divide arriba y abajo por ${g}: ${m(`${fr(a, b)} = ${fr(a / g, b / g)}`)}.`
            };
          }
        },
        {
          tipo: 'op', ini: [25, 28], rnd: () => { let a, b; do { a = azar(8, 45); b = azar(8, 45); } while (a === b || primo(a) || primo(b)); return [a, b]; },
          make: (a, b) => {
            const g = mcd(a, b), ok = g === 1 ? 0 : 1; return {
              q: `¿${a} y ${b} son coprimos?`, ok, ops: ['Sí', 'No', 'No, porque ninguno es primo'],
              pistas: ['Descomponé los dos.', `${m(`${a} = ${comp(a)}`)} y ${m(`${b} = ${comp(b)}`)}.`],
              err: [[1 - ok, ok ? `Los dos se pueden dividir por ${factores(g)[0]}.` : 'Fijate si hay algún primo en las dos descomposiciones.'], [2, 'No hace falta que sean primos. Importa si comparten alguno.']],
              por: ok ? `Comparten el ${factores(g)[0]}.` : 'No comparten ningún primo.'
            };
          }
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: `Un número es ${m(`${pot(2, 3)} × 5 × ${pot(11, 2)}`)}. Sin calcularlo, ¿cuál de estos lo divide?`, ok: 2, ops: ['3', '25', '22'],
            pistas: ['Los divisores se arman con sus mismos primos.', `${m('22 = 2 × 11')} y ${m('25 = 5 × 5')}.`],
            err: [[0, 'El 3 no está en su descomposición.'], [1, 'Haría falta que el 5 aparezca dos veces, y está una.']],
            por: 'El 2 y el 11 están los dos en la descomposición.'
          })
        },
        {
          tipo: 'txt', q: 'Alguien empieza a partir 96 por 4 × 24 y otra persona, por 8 × 12. ¿Van a llegar a los mismos primos? ¿Cuándo tienen que parar?',
          modelo: `Sí: la descomposición en primos es una sola. Paran cuando todos los factores son primos. Los dos llegan a ${m(`${pot(2, 5)} × 3`)}.`,
          mirar: ['Dice que se para cuando todos son primos.', 'Afirma que hay una sola descomposición, sin contar el orden.']
        }
      ]
    },
    {
      id: 'error', t: 'Redondear y acotar', sec: 'Sección 6', pag: '36 y 37', antes: [],
      meta: 'Decir entre qué valores está una medida redondeada, y una cuenta hecha con ella.',
      esencial: [
        ['Un redondeo esconde una franja.', `"5,3 redondeado a décimas" quiere decir ${m(`5,25 ≤ ${A} < 5,35`)}.`],
        ['El error es, como mucho, medio paso.', 'Con décimas, el paso es 0,1 y el error llega a 0,05.'],
        ['Truncar es cortar las cifras.', `"5,3 truncado" quiere decir ${m(`5,3 ≤ ${A} < 5,4`)}.`],
        ['Para acotar una suma, sumá los extremos.', ''],
        ['Para acotar un área, multiplicá los extremos.', 'Vale con medidas positivas.']
      ],
      fig: () => graduada({ a: 5.2, b: 5.4, paso: .05, marcas: [[5.2, '5,2'], [5.25, '5,25'], [5.3, '5,3'], [5.35, '5,35'], [5.4, '5,4']], puntos: [[5.25, 'desde'], [5.35, 'hasta']], rot: 'Las medidas que se redondean a 5,3 van de 5,25 a 5,35' }),
      ejemplo: {
        t: 'Una mesa mide 1,2 m por 0,8 m, redondeado a décimas. ¿Entre qué valores está su área?',
        pasos: [
          [`1,15 ≤ ${A} < 1,25`, 'Medio paso para cada lado: 0,05 m.'],
          [`0,75 ≤ ${B} < 0,85`, 'Lo mismo con el otro lado.'],
          ['1,15 × 0,75 = 0,8625', 'Los dos lados más cortos: el área más chica.'],
          ['1,25 × 0,85 = 1,0625', 'Los dos más largos: el área queda por debajo de este valor.']
        ],
        fin: `${m('1,2 × 0,8')} da 0,96, pero el área real puede ser cualquiera entre 0,8625 y 1,0625 m².`
      },
      cuidado: 'Que la calculadora muestre muchas cifras no hace más exacta la medida.',
      videos: [['placa-y-franja', '¿Cuánto mide de verdad la placa?']],
      ej: [
        {
          tipo: 'num', ini: [8.6], rnd: () => { let k; do k = azar(11, 99); while (k % 10 === 0); return [k / 10]; },
          make: a => ({
            q: `Una varilla mide ${n(a)} cm, redondeado a décimas. ¿Entre qué valores está su longitud real?`, r: [+(a - .05).toFixed(2), +(a + .05).toFixed(2)], rot: ['Desde', 'hasta'], u: 'cm',
            pistas: ['¿Cuáles son las marcas de décimos vecinas?', 'El cambio de marca está a mitad de camino: 0,05 para cada lado.'],
            err: [[[a, +(a + .1).toFixed(1)], 'Eso es si se cortaron las cifras. Al redondear, la franja va para los dos lados.'], [[+(a - .1).toFixed(1), +(a + .1).toFixed(1)], 'Esas son las marcas vecinas. El cambio está a mitad de camino.']],
            por: `Medio paso para cada lado: ${m(`${n(+(a - .05).toFixed(2))} ≤ ${A} < ${n(+(a + .05).toFixed(2))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [3.476], rnd: () => { let k; do k = azar(1111, 9879); while (k % 10 === 0 || k % 100 < 50); return [k / 1000]; },
          make: a => ({
            q: `Redondeá y truncá ${n(a)} a décimas.`, r: [+(Math.round(a * 10 + 1e-9) / 10).toFixed(1), +(Math.floor(a * 10 + 1e-9) / 10).toFixed(1)], rot: ['Redondeado', 'Truncado'],
            pistas: ['Truncar es cortar después de la primera cifra decimal.', '¿De qué marca de décimos está más cerca?'],
            err: [[[+(Math.floor(a * 10 + 1e-9) / 10).toFixed(1), +(Math.round(a * 10 + 1e-9) / 10).toFixed(1)], 'Están cambiados.'], [[+(Math.floor(a * 10 + 1e-9) / 10).toFixed(1), +(Math.floor(a * 10 + 1e-9) / 10).toFixed(1)], 'Al redondear, elegí la marca más cercana.']],
            por: 'Pasa la mitad del décimo, así que se redondea a la marca mayor. Al truncar, se cortan las cifras.'
          })
        },
        {
          tipo: 'num', ini: [6, 4], rnd: () => { const a = azar(3, 12); return [a, azar(2, a)]; },
          make: (a, b) => ({
            q: `Un patio mide ${a} m por ${b} m, redondeado al metro. ¿Cuál es el área más chica que puede tener?`, r: (a - .5) * (b - .5), u: 'm²',
            pistas: ['¿Cuánto mide cada lado, como mínimo?', `Al menos ${n(a - .5)} m y ${n(b - .5)} m.`],
            err: [[a * b, 'Esa es el área con las medidas informadas.'], [a * b - .5, 'El medio metro se resta de cada lado, no del área.'], [(a - 1) * (b - 1), 'El error es medio metro, no uno entero.']],
            por: `${m(`${n(a - .5)} × ${n(b - .5)} = ${n((a - .5) * (b - .5))}`)} m².`
          })
        },
        {
          tipo: 'num', ini: [3.7, 5.2], rnd: () => [azar(11, 89) / 10, azar(11, 89) / 10],
          make: (a, b) => ({
            q: `Se pegan dos tiras de ${n(a)} m y ${n(b)} m, medidas redondeadas a décimas. El largo total es menor que…`, r: +(a + b + .1).toFixed(1), u: 'm',
            pistas: ['¿Hasta dónde puede llegar cada tira?', 'Cada una se puede pasar 0,05 m. ¿Y las dos juntas?'],
            err: [[+(a + b).toFixed(1), 'Eso es la suma de las medidas informadas. Cada una puede ser un poco más larga.'], [+(a + b + .05).toFixed(2), 'Contaste el error de una sola.']],
            por: `${m(`${n(+(a + .05).toFixed(2))} + ${n(+(b + .05).toFixed(2))} = ${n(+(a + b + .1).toFixed(1))}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Una puerta mide 0,8 m y un ropero, 0,8 m, los dos redondeados a décimas. ¿Podés asegurar que el ropero pasa? Explicá.',
          modelo: 'No. Cada medida puede estar entre 0,75 m y 0,85 m. Si la puerta mide 0,76 y el ropero 0,84, no pasa. Hay que medir con más precisión.',
          mirar: ['Dice entre qué valores está cada medida.', 'Da un caso en el que no pasa.']
        }
      ]
    },
    {
      id: 'exacto', t: '¿Exacto o periódico?', sec: 'Sección 2', pag: '30 y 31', antes: ['primos'],
      meta: 'Saber cómo es el decimal de una fracción sin hacer la división.',
      esencial: [
        ['Toda fracción da un decimal exacto o periódico.', `${m(`${fr(3, 8)} = 0,375`)} termina. ${m(`${fr(2, 3)} = ${per('0,666')}`)} se repite.`],
        ['Primero, simplificá.', ''],
        ['Si abajo solo quedan los primos 2 y 5, es exacto.', 'Se puede escribir con denominador 10, 100, 1.000…'],
        ['Si queda otro primo, es periódico.', '']
      ],
      ejemplo: {
        t: `¿Cómo es el decimal de ${fr(6, 48)} y el de ${fr(5, 48)}?`,
        pasos: [
          [`${fr(6, 48)} = ${fr(1, 8)}`, 'Primero simplificamos.'],
          [`8 = ${pot(2, 3)}`, 'Solo tiene el primo 2: es exacto. Da 0,125.'],
          [fr(5, 48), 'Ya es irreducible.'],
          [`48 = ${pot(2, 4)} × 3`, 'Hay un 3: es periódico.']
        ]
      },
      cuidado: `No alcanza con mirar el denominador: ${fr(6, 48)} tiene un 3 abajo, pero se simplifica.`,
      videos: [['primos-de-abajo', '¿Exacto o periódico?']],
      ej: [
        {
          tipo: 'op', ini: [3, 80], rnd: () => irr(1, 60, [16, 25, 32, 40, 50, 80, 125, 9, 12, 15, 22, 24, 35, 36, 45, 54]),
          make: (a, b) => {
            const o = otros(b), ok = o ? 1 : 0; return {
              q: `Sin dividir: ¿cómo es el decimal de ${fr(a, b)}?`, ok, ops: ['Exacto', 'Periódico', 'Ni exacto ni periódico'],
              pistas: ['Fijate que ya es irreducible. ¿Qué primos tiene el denominador?', m(`${b} = ${comp(b)}`)],
              err: [[1 - ok, o ? `En el denominador hay un ${o}.` : 'El denominador solo tiene los primos 2 y 5.'], [2, 'Una fracción siempre da un decimal exacto o periódico.']],
              por: `${m(`${b} = ${comp(b)}`)}: ${o ? `aparece el ${o}, que no es 2 ni 5` : 'solo hay 2 y 5'}.`
            };
          }
        },
        {
          tipo: 'op', ini: [9, 24], rnd: () => { const [a, b] = irr(1, 9, [4, 5, 8, 10, 16, 20]); const k = elegir(3, 7, 6, 9); return [a * k, b * k]; },
          make: (a, b) => {
            const g = mcd(a, b); return {
              q: `¿Cómo es el decimal de ${fr(a, b)}?`, ok: 0, ops: ['Exacto', 'Periódico', 'Depende de cuántas cifras se calculen'],
              pistas: ['¿Es irreducible?', `Dividí arriba y abajo por ${g}.`],
              err: [[1, 'Simplificá primero: el primo que molesta también está arriba.'], [2, 'El decimal de una fracción no depende de la calculadora.']],
              por: `${m(`${fr(a, b)} = ${fr(a / g, b / g)}`)}, y ${m(`${b / g} = ${comp(b / g)}`)}: solo hay 2 y 5.`
            };
          }
        },
        {
          tipo: 'num', ini: [7, 25], rnd: () => irr(1, 24, [4, 5, 8, 20, 25, 50]),
          make: (a, b) => ({
            q: `Escribí ${fr(a, b)} como decimal.`, r: a / b,
            pistas: [`Buscá una fracción igual con denominador ${b === 8 ? '1.000' : '100'}.`, `${m(`${b} × ${(b === 8 ? 1000 : 100) / b} = ${b === 8 ? '1.000' : 100}`)}. Multiplicá también arriba.`],
            err: [[b / a, 'Dividiste al revés.'], [a / (b === 8 ? 1000 : 100), 'Falta multiplicar también el numerador.']],
            por: `${m(`${fr(a, b)} = ${fr(a * (b === 8 ? 1000 : 100) / b, b === 8 ? 1000 : 100)} = ${n(a / b)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: `¿Qué numerador hace que ${fr('?', 35)} tenga decimal exacto?`, ok: 2, ops: ['10', '18', '21'],
            pistas: [m('35 = 5 × 7'), '¿Con cuál se simplifica el 7?'],
            err: [[0, `Queda ${fr(2, 7)}: el 7 sigue abajo.`], [1, 'No se simplifica: el 7 sigue abajo.']],
            por: `${m(`${fr(21, 35)} = ${fr(3, 5)} = 0,6`)}.`
          })
        },
        {
          tipo: 'txt', q: `Una calculadora muestra 0,2307692308 para ${fr(3, 13)}. ¿El decimal es exacto? ¿Qué está mostrando?`,
          modelo: `No es exacto: ${fr(3, 13)} es irreducible y 13 es un primo distinto de 2 y de 5. El decimal es periódico. La calculadora muestra las cifras que entran en la pantalla, con la última redondeada.`,
          mirar: ['Usa los primos del denominador.', 'Distingue el número de lo que entra en la pantalla.']
        }
      ]
    },
    {
      id: 'fraccion', t: 'De decimal periódico a fracción', sec: 'Sección 3', pag: '32 y 33', antes: ['exacto'],
      meta: 'Encontrar la fracción de un decimal que se repite.',
      esencial: [
        ['La idea: buscar dos múltiplos con la misma cola.', 'Al restarlos, la cola se va.'],
        ['Si se repite una cifra, multiplicá por 10. Si son dos, por 100.', ''],
        [`Después restá ${x}.`, `De ${m(`100 × ${x}`)} quedan ${m(`99 × ${x}`)}.`],
        ['Si el período empieza más tarde, hacen falta dos múltiplos.', `Con ${per('0,4777')} usamos ${m(`100 × ${x}`)} y ${m(`10 × ${x}`)}.`],
        ['Los racionales son los números con decimal exacto o periódico.', '']
      ],
      ejemplo: {
        t: `Escribir ${per('0,3636')} como fracción`,
        pasos: [
          [`${x} = ${per('0,3636')}`, 'Le ponemos nombre.'],
          [`100 × ${x} = ${per('36,3636')}`, 'Se repiten dos cifras: multiplicamos por 100. La cola es la misma.'],
          [`99 × ${x} = 36`, 'Restamos: las colas se van.'],
          [`${x} = ${fr(36, 99)} = ${fr(4, 11)}`, 'Dividimos por 99 y simplificamos.']
        ]
      },
      cuidado: `${per('0,3636')} no es ${fr(36, 100)}. Esa fracción es 0,36 y termina ahí.`,
      videos: [['periodico-a-fraccion', 'De un decimal periódico a una fracción']],
      ej: [
        {
          tipo: 'num', ini: [4], rnd: () => [azar(1, 8)],
          make: k => ({
            q: `Escribí ${m(per(`0,${k}${k}${k}`))} como fracción.`, r: F(k, 9),
            pistas: [`Se repite una cifra: ¿cuánto es ${m(`10 × ${x}`)}?`, `${m(`10 × ${x} − ${x} = ${k}`)}.`],
            err: [[F(k, 10), `Eso es 0,${k}, que termina ahí.`], [F(k, 99), 'Se repite una sola cifra: el denominador es 9.']],
            por: `${m(`9 × ${x} = ${k}`)}${mcd(k, 9) > 1 ? `. Simplificada, ${simple(k, 9)}` : ''}.`
          })
        },
        {
          tipo: 'num', ini: [54], rnd: () => { let k; do k = azar(2, 97); while (k % 11 === 0 || k === 27 || k === 45 || k === 36); return [k]; },
          make: k => ({
            q: `Escribí ${m(per(`0,${dos(k)}${dos(k)}`))} como fracción.`, r: F(k, 99),
            pistas: ['Se repiten dos cifras. ¿Por cuánto conviene multiplicar?', `${m(`100 × ${x} − ${x} = ${k}`)}.`],
            err: [[F(k, 100), 'Esa fracción tiene decimal exacto.'], [F(k, 9), 'Se repiten dos cifras: el denominador es 99.']],
            por: `${m(`99 × ${x} = ${k}`)}${mcd(k, 99) > 1 ? `. Simplificada, ${simple(k, 99)}` : ''}.`
          })
        },
        {
          tipo: 'op', ini: [2, 5], rnd: () => { const a = azar(1, 8); let b; do b = azar(1, 8); while (b === a); return [a, b]; },
          make: (a, b) => ({
            q: `${m(`${x} = ${per(`0,${a}${b}${b}${b}`)}`)} ¿Qué dos múltiplos tienen la misma cola?`, ok: 2, ops: [m(`10 × ${x} y ${x}`), m(`100 × ${x} y ${x}`), m(`100 × ${x} y 10 × ${x}`)],
            pistas: ['Escribí los tres números y mirá qué hay después de la coma.', `${m(`10 × ${x} = ${per(`${a},${b}${b}${b}`)}`)}`],
            err: [[0, `La cola de ${m(`10 × ${x}`)} es ${per(`${b}${b}${b}`)} y la de ${x} empieza con ${a}.`], [1, `La cola de ${x} empieza con ${a}.`]],
            por: `Después de la coma, los dos tienen ${per(`${b}${b}${b}`)}.`
          })
        },
        {
          tipo: 'num', ini: [4, 7], rnd: () => { const a = azar(1, 8); let b; do b = azar(1, 8); while (b === a || a * 10 + b === 16); return [a, b]; },
          make: (a, b) => ({
            q: `Escribí ${m(per(`0,${a}${b}${b}${b}`))} como fracción.`, r: F(10 * a + b - a, 90),
            pistas: [`Restá ${m(`10 × ${x}`)} de ${m(`100 × ${x}`)}.`, `Queda ${m(`90 × ${x} = ${10 * a + b} − ${a}`)}.`],
            err: [[F(10 * a + b, 90), `Falta restar ${a}: es la parte entera de ${m(`10 × ${x}`)}.`], [F(10 * a + b, 99), `Eso sería ${per(`0,${a}${b}${a}${b}`)}. Acá se repite solo el ${b}.`]],
            por: `${m(`90 × ${x} = ${10 * a + b - a}`)}${mcd(10 * a + b - a, 90) > 1 ? `. Simplificada, ${simple(10 * a + b - a, 90)}` : ''}.`
          })
        },
        {
          tipo: 'txt', q: `¿Por qué, para pasar ${per('0,8181')} a fracción, conviene multiplicar por 100 y no por 10?`,
          modelo: `Multiplicando por 100 la coma se corre un período entero, y después de la coma vuelve a quedar ${per('8181')}: al restar, las colas se van. Con 10 queda ${per('8,1818')}, que tiene otra cola.`,
          mirar: ['Dice que las colas tienen que ser iguales.', 'Lo relaciona con la cantidad de cifras que se repiten.']
        }
      ]
    },
    {
      id: 'nueves', t: '0,999… y densidad de los racionales', sec: 'Secciones 4 y 5', pag: '33 a 36', antes: ['fraccion'],
      meta: 'Explicar por qué 0,999… es 1 y por qué un racional no tiene siguiente.',
      esencial: [
        [`${m(`${per('0,999')} = 1`)}`, 'Son dos escrituras del mismo número.'],
        ['No hay ningún hueco entre los dos.', 'A cualquier hueco que propongas le gana un corte con más nueves.'],
        ['Entre dos racionales distintos siempre hay otro.', 'Por ejemplo, su punto medio.'],
        ['Entonces hay infinitos, y ningún racional tiene un siguiente.', 'En los enteros sí: después del 7 viene el 8.']
      ],
      fig: () => graduada({ a: 0, b: 1, paso: .1, marcas: [[0, '0,6'], [.5, '0,65'], [1, '0,7']], puntos: [[0, ''], [.25, '0,625'], [.5, ''], [1, '']], rot: 'Entre 0,6 y 0,7 está 0,65; entre 0,6 y 0,65 está 0,625' }),
      ejemplo: {
        t: 'Alguien dice que el siguiente de 0,6 es 0,61. ¿Tiene razón?',
        pasos: [
          ['0,605', 'Es el punto medio entre 0,6 y 0,61.'],
          ['0,6 < 0,605 < 0,61', 'Está entre los dos: 0,61 no es el siguiente.'],
          ['0,6025', 'Es el punto medio entre 0,6 y 0,605. Se puede seguir siempre.']
        ]
      },
      cuidado: `${per('0,999')} no es "un número que se va acercando". Es un número fijo: 1. Los que se acercan son sus cortes, 0,9, 0,99, 0,999.`,
      videos: [['cero-coma-nueve', '0,999… es igual a 1']],
      ej: [
        {
          tipo: 'num', ini: [4.8, 4.9], rnd: () => { const a = azar(1, 98) / 10; return [a, +(a + .1).toFixed(1)]; },
          make: (a, b) => ({
            q: `¿Qué número está justo en el medio entre ${n(a)} y ${n(b)}?`, r: +((a + b) / 2).toFixed(2),
            pistas: ['Agregale una cifra a cada uno.', `Es el medio entre ${n(a)}${Number.isInteger(a) ? ',00' : '0'} y ${n(b)}${Number.isInteger(b) ? ',00' : '0'}.`],
            err: [[+(a + b).toFixed(1), 'Falta dividir la suma por 2.']],
            por: `${m(`(${n(a)} + ${n(b)}) ÷ 2 = ${n(+((a + b) / 2).toFixed(2))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [5], rnd: () => [azar(3, 40)],
          make: k => ({
            q: `¿Qué número entero es ${m(per(`${k},999`))}?`, r: k + 1,
            pistas: [`${per('0,999')} es 1.`, `${m(`${k} + 1`)}`],
            err: [[k, 'La parte de los nueves no es 0: vale 1.']],
            por: `${m(`${k} + ${per('0,999')} = ${k + 1}`)}.`
          })
        },
        {
          tipo: 'num', ini: [2, 7], rnd: () => { const k = azar(1, 8); return [k, azar(1, 12)]; },
          make: (k, e) => ({
            q: `¿Cómo se escribe ${m(per(`${e},${k}999`))} sin período?`, r: +(e + (k + 1) / 10).toFixed(1),
            pistas: ['Los nueves empiezan en los centésimos.', `Todos esos nueves juntos valen 1 décimo.`],
            err: [[e + 1, 'Los nueves no llegan a completar la unidad: completan un décimo.'], [+(e + k / 10).toFixed(1), 'Los nueves suman un décimo más.']],
            por: `Los nueves completan un décimo: ${n(e + k / 10)} pasa a ${n(+(e + (k + 1) / 10).toFixed(1))}.`
          })
        },
        {
          tipo: 'op', ini: [8, 9], rnd: () => { const a = azar(2, 40); return [a, a + 1]; },
          make: (a, b) => ({
            q: `¿Cuántos racionales hay entre ${a} y ${b}?`, ok: 1, ops: ['Ninguno', 'Infinitos', 'Nueve'],
            pistas: [`¿${n(a + .5)} está entre los dos?`, `¿Y entre ${a} y ${n(a + .5)}?`],
            err: [[0, `Eso pasa con los enteros. ${n(a + .5)} es racional y está entre los dos.`], [2, 'Contaste los que tienen un solo decimal. También hay con dos, con tres…']],
            por: 'Siempre se puede encontrar otro punto medio.'
          })
        },
        {
          tipo: 'txt', q: `Alguien dice: "${per('0,999')} es un poquito menor que 1". Pedile que diga cuánto menor. ¿Cómo le mostrás que cualquier respuesta falla?`,
          modelo: `Si dice, por ejemplo, 0,00001, tomo un corte con más nueves: 0,999999 ya está a 0,000001 de 1, que es menos. ${per('0,999')} no es menor que ese corte, así que le falta menos todavía. Con cualquier diferencia se puede hacer lo mismo: la diferencia es 0.`,
          mirar: ['Busca un corte con más nueves que la diferencia propuesta.', 'Dice que se puede con cualquier diferencia.']
        }
      ]
    }
  ],

  diag: [
    { t: 'primos', q: '¿Cuál es la descomposición en primos de 54?', ok: 2, ops: [m('6 × 9'), m(`${pot(2, 3)} × 3`), m(`2 × ${pot(3, 3)}`)], err: { 0: 'Da 54, pero 6 y 9 no son primos.', 1: 'Eso da 24. Están cambiados los exponentes.' } },
    { t: 'primos', q: '¿Cuál es irreducible?', ok: 0, ops: [fr(15, 16), fr(15, 18), fr(15, 20)], err: { 1: 'Se puede dividir por 3.', 2: 'Se puede dividir por 5.' } },
    { t: 'error', q: 'Un largo es 6,1 m, redondeado a décimas. ¿Cuánto puede medir?', ok: 1, ops: ['Exactamente 6,1 m', 'Desde 6,05 m y menos de 6,15 m', 'Desde 6 m y menos de 6,2 m'], err: { 0: 'Al redondear se pierde información: hay una franja de medidas posibles.', 2: 'El error es de medio décimo, no de uno entero.' } },
    { t: 'error', q: '¿Cuánto da 7,86 truncado a décimas?', ok: 0, ops: ['7,8', '7,9', '8'], err: { 1: 'Eso es redondear. Truncar es cortar las cifras.', 2: 'Eso es redondear a la unidad.' } },
    { t: 'exacto', q: '¿Cuál tiene decimal exacto?', ok: 1, ops: [fr(4, 15), fr(9, 20), fr(1, 6)], err: { 0: 'En 15 hay un 3 que no se simplifica.', 2: 'En 6 hay un 3.' } },
    { t: 'exacto', q: `¿Cómo es el decimal de ${fr(33, 60)}?`, ok: 2, ops: ['Periódico, porque 60 tiene un 3', 'No se puede saber sin dividir', 'Exacto'], err: { 0: `Se simplifica: es ${fr(11, 20)}.`, 1: 'Se puede: simplificá y mirá los primos del denominador.' } },
    { t: 'fraccion', q: '¿Qué fracción es 0,555…?', ok: 0, ops: [fr(5, 9), fr(5, 10), fr(55, 100)], err: { 1: 'Esa es 0,5, que termina.', 2: 'Esa es 0,55, que termina.' } },
    { t: 'fraccion', q: 'Para pasar 0,7272… a fracción, ¿por cuánto conviene multiplicar?', ok: 1, ops: ['Por 10', 'Por 100', 'Por 72'], err: { 0: 'Se repiten dos cifras: con 10 las colas no coinciden.', 2: 'Se busca correr la coma un período entero.' } },
    { t: 'nueves', q: '¿Qué relación hay entre 0,999… y 1?', ok: 2, ops: ['0,999… es un poco menor', '0,999… se acerca, pero no llega', 'Son iguales'], err: { 0: 'No hay ninguna diferencia positiva entre los dos.', 1: '0,999… es un número fijo. Los que se acercan son sus cortes.' } },
    { t: 'nueves', q: '¿Cuál es el racional que sigue a 0,3?', ok: 0, ops: ['No hay', '0,31', '0,4'], err: { 1: '0,305 está entre los dos.', 2: '0,35 está entre los dos.' } }
  ],

  examen: [
    {
      temas: ['primos'], q: ['', ['Descomponé en primos 156 y 260.', `Escribí ${fr(156, 260)} en forma irreducible. ¿Cómo sabés que no se puede simplificar más?`]],
      res: [`<b>a)</b> ${m(`156 = ${pot(2, 2)} × 3 × 13`)} y ${m(`260 = ${pot(2, 2)} × 5 × 13`)}.`, `<b>b)</b> Comparten ${m(`${pot(2, 2)} × 13 = 52`)}: queda ${fr(3, 5)}. 3 y 5 no comparten ningún primo.`],
      si: 'Llega a la irreducible, aunque simplifique de a poco.', no: `Parar en ${fr(39, 65)}.`
    },
    {
      temas: ['exacto'], q: ['Sin dividir, decidí si el decimal es exacto o periódico. Justificá.', [fr(11, 32), fr(14, 45), fr(27, 72)]],
      res: [`<b>a)</b> Exacto: ${m(`32 = ${pot(2, 5)}`)}.`, `<b>b)</b> Periódico: es irreducible y 45 tiene un 3.`, `<b>c)</b> Exacto: ${m(`${fr(27, 72)} = ${fr(3, 8)}`)}, y 8 solo tiene el 2.`],
      si: 'Simplifica c antes de decidir.', no: 'Decir que c es periódico porque 72 tiene un 3.'
    },
    {
      temas: ['fraccion'], q: ['Escribí como fracción irreducible. Mostrá qué restás.', ['0,1515…', '0,8333…']],
      res: [`<b>a)</b> ${m(`99 × ${x} = 15`)}: da ${m(`${fr(15, 99)} = ${fr(5, 33)}`)}.`, `<b>b)</b> ${m(`100 × ${x} − 10 × ${x} = 83 − 8`)}: ${m(`90 × ${x} = 75`)}, y da ${fr(5, 6)}.`],
      si: 'Elige dos múltiplos con la misma cola.', no: `Contestar ${fr(83, 99)} en b.`
    },
    {
      temas: ['nueves'], q: ['Decidí si es verdadero o falso y explicá.', ['Entre 0,45 y 0,46 no hay ningún número.', '6,999… es igual a 7.']],
      res: ['<b>a)</b> Falso: 0,455 está entre los dos, y entre 0,45 y 0,455 hay otro. Hay infinitos.', '<b>b)</b> Verdadero: 0,999… es 1, porque no hay ninguna diferencia positiva entre los dos. Entonces 6,999… es 6 + 1.'],
      si: 'En a da un número y dice que hay infinitos.', no: 'En b, decir "se acerca a 7".'
    },
    {
      temas: ['error'], q: ['Un vidrio mide 1,5 m por 0,6 m, medidas redondeadas a décimas.', ['¿Entre qué valores está cada lado?', '¿Entre qué valores está el área?', '¿Podés asegurar que el área es mayor que 0,85 m²?']],
      res: [`<b>a)</b> ${m(`1,45 ≤ ${A} < 1,55`)} y ${m(`0,55 ≤ ${B} < 0,65`)}.`, `<b>b)</b> Desde ${m('1,45 × 0,55 = 0,7975')} y menos de ${m('1,55 × 0,65 = 1,0075')} m².`, '<b>c)</b> No: podría ser 0,80 m², por ejemplo.'],
      si: 'Multiplica los dos extremos chicos y los dos grandes.', no: 'En c, contestar que sí porque 1,5 × 0,6 da 0,9.'
    },
    {
      temas: ['exacto', 'fraccion', 'error'], q: [`Una receta pide ${fr(2, 3)} de litro. Alguien mide 0,67 L.`, ['¿0,67 es igual a la fracción? ¿Por qué?', '¿Se redondeó o se truncó?', '¿Cuánto da 0,67 menos la fracción? Escribilo como fracción.']],
      res: [`<b>a)</b> No: ${fr(2, 3)} es 0,666…, un decimal periódico, y 0,67 termina.`, '<b>b)</b> Se redondeó a centésimos. Truncado daría 0,66.', `<b>c)</b> ${m(`${fr(67, 100)} − ${fr(2, 3)} = ${fr(201, 300)} − ${fr(200, 300)} = ${fr(1, 300)}`)} de litro.`],
      si: 'Distingue el valor exacto del aproximado.', no: 'En c, contestar que no hay diferencia.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[3].resumen = {
  primos: [
    ['Descomponer en primos', 'Partí el número en factores, y cada factor en otros, hasta que todos sean primos.', '{90 = 9 × 10 = 3 × 3 × 2 × 5}', '', 'La descomposición es una sola, aunque empieces de otra manera.'],
    ['Coprimos', 'Dos números son coprimos si no comparten ningún primo. Su mayor divisor común es 1.', '{9 = 3 × 3} y {10 = 2 × 5}: son coprimos.', '', 'No hace falta que sean primos.'],
    ['Fracción irreducible', 'Es la que ya no se puede simplificar: arriba y abajo hay coprimos.', '{[84/90] = [14/15]}', '', '']
  ],
  error: [
    ['Qué esconde un redondeo', 'La medida real puede estar medio paso antes o medio paso después.', '5,3 redondeado a décimas va desde 5,25 hasta casi 5,35.', '', 'Si está truncado, va desde 5,3 hasta casi 5,4.'],
    ['Acotar una suma', 'Sumá los valores más chicos y sumá los más grandes.', '5,3 cm y 2,1 cm: la suma va de {5,25 + 2,05 = 7,3} a {5,35 + 2,15 = 7,5}.', 'Si {a < b} y {c < d}: {a + c < b + d}.', ''],
    ['Acotar un área', 'Multiplicá los dos lados más cortos y los dos más largos.', 'Una mesa de 1,2 m por 0,8 m:<br>desde {1,15 × 0,75 = 0,8625}<br>hasta {1,25 × 0,85 = 1,0625}', 'Si {0 ≤ a < b} y {0 ≤ c < d}: {a × c < b × d}.', 'Vale con números que no sean negativos.']
  ],
  exacto: [
    ['Decimal exacto', 'Simplificá la fracción y mirá los primos de abajo. Si solo hay 2 y 5, el decimal termina.', '{[3/8] = 0,375}, porque {8 = 2 × 2 × 2}.', '', ''],
    ['Decimal periódico', 'Si abajo queda algún otro primo, las cifras se repiten para siempre.', '{[2/3] = 0,666…}', '', 'Simplificá siempre antes de mirar: {[6/48] = [1/8]} es exacto.']
  ],
  fraccion: [
    ['Pasar a fracción', 'Multiplicá para que la coma se corra un período entero. Al restar el número original, la cola se va.', '{x = 0,3636…}<br>{100 × x = 36,3636…}<br>{99 × x = 36}<br>{x = [36/99] = [4/11]}', 'Una cifra que se repite: se divide por 9. Dos cifras: por 99.', ''],
    ['Si el período empieza más tarde', 'Usá dos múltiplos que tengan la misma cola.', '{x = 0,4777…}<br>{100 × x = 47,777…}<br>{10 × x = 4,777…}<br>{90 × x = 43}<br>{x = [43/90]}', '', ''],
    ['Racionales y decimales', 'Los números racionales son los que tienen decimal exacto o periódico.', '0,35 y 0,2727… son racionales.', '', 'Los que no terminan ni se repiten no son fracciones.']
  ],
  nueves: [
    ['0,999… es 1', 'Son dos maneras de escribir el mismo número. No hay nada en el medio.', '{[1/3] = 0,333…}. Tres veces eso es 0,999…, y también es 1.', '', 'También {4,999… = 5}.'],
    ['Siempre hay otro en el medio', 'Entre dos racionales distintos está su punto medio, y se puede repetir sin fin.', 'Entre 0,6 y 0,7 está 0,65. Entre 0,6 y 0,65 está 0,625.', 'Si {a < b}: {a < [a + b/2] < b}.', ''],
    ['No hay siguiente', 'Ningún racional tiene un vecino pegado. En los enteros sí: después del 7 viene el 8.', '0,61 no es el siguiente de 0,6: antes está 0,605.', '', '']
  ]
};
CAPS[3].figs = { primos: 0, error: 0, nueves: 1 };
