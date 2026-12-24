// Capítulo 4
CAPS[4] = (() => {
const raizf = s => `<span class="rz" style="display:inline-flex;align-items:center;vertical-align:middle"><span style="border:0;padding:0;font-size:1.75em;line-height:1">√</span><span style="padding:2px 3px 0 2px;margin-left:-1px">${s}</span></span>`;   // raíz de una fracción
const q = a => pot(a, 2), cu = a => pot(a, 3);
const med = fr(1, 2), ter = fr(1, 3), el = (a, k) => `${typeof a === 'number' ? p(a) : a}<sup>${k}</sup>`;
const nocuad = (a, b) => { let k; do k = azar(a, b); while (Number.isInteger(Math.sqrt(k))); return k; };
const fraq = () => { let a, b; do { a = azar(1, 9); b = azar(2, 9); } while (mcd(a, b) > 1); return [a, b]; };
const y = '<i>y</i>', par = (a, b) => `(${n(a)}; ${n(b)})`;
const ec = (a, b, r2) => m(`${q(`(${x}${mas(-a)})`)} + ${q(`(${y}${mas(-b)})`)} = ${n(r2)}`);   // circunferencia de centro (a; b)
return {
  num: 4, titulo: 'Raíces, irracionales y teorema de Pitágoras', corto: 'raíces e irracionales', neg: true,
  mapa: [['raices'], ['irracionales', 'propiedades'], ['recta', 'medio'], ['distancia']],
  fuera: `Quedan en el libro las pruebas de que ${m(raiz(2))} y las demás raíces no son fracciones (secciones 3 y 4, páginas 43 y 44) y el exponente ${fr(3, 2)} (sección 6, página 49).`,
  previo: 'Este capítulo usa los <a href="#3/primos">primos</a> y los <a href="#3/fraccion">decimales periódicos</a> (capítulo 3), y el teorema de Pitágoras de Matemática 1 (capítulo 12).',
  pregunta: 'hay cuadrados de área 1, 2, 3, y así hasta 20. ¿Para cuáles el lado es una fracción?',

  temas: [
    {
      id: 'raices', t: 'Raíz cuadrada y raíz cúbica', sec: 'Sección 1', pag: '39 y 40', antes: [],
      meta: 'Calcular raíces y saber cuántas soluciones tiene una ecuación con un cuadrado o un cubo.',
      esencial: [
        [`${m(raiz(A))} es el número que no es negativo y cuyo cuadrado es ${A}.`, `${m(`${raiz(36)} = 6`)}, aunque ${m(`${q(-6)} = 36`)} también.`],
        [`La ecuación ${m(`${q(x)} = 36`)} tiene dos soluciones.`, 'Son 6 y −6.'],
        ['Un negativo no tiene raíz cuadrada.', 'Ningún número al cuadrado da negativo.'],
        ['La raíz cúbica no necesita elegir.', `${m(`${cu(-4)} = −64`)}, así que la raíz cúbica de −64 es −4. Es la única.`]
      ],
      fig: () => { const f = (X, t, l) => T(X + 62, 16, t, 'f') + l.map(([a, b, y, z]) => T(X + 14, y + 5, a) + `<line x1="${X + 32}" y1="${y}" x2="${X + 92}" y2="${z}" ${PUNTA}/>` + T(X + 112, z + 5, b, 'f')).join(''); return svg(340, 132, f(10, 'al cuadrado', [['3', '9', 44, 66], ['−3', '', 90, 70]]) + f(190, 'al cubo', [['3', '27', 44, 44], ['−3', '−27', 90, 90]]), 'Al cuadrado, 3 y −3 van a 9. Al cubo, 3 va a 27 y −3 va a −27'); },
      ejemplo: {
        t: `Resolver ${m(`${q(x)} = 81`)} y ${m(`${cu(x)} = −1.000`)}`,
        pasos: [
          [`${q(9)} = 81`, `Una solución es ${m(`${raiz(81)} = 9`)}.`],
          [`${q(-9)} = 81`, 'El opuesto tiene el mismo cuadrado: −9 también es solución.'],
          [`${cu(-10)} = −1.000`, 'El cubo conserva el signo: la única solución es −10.']
        ]
      },
      cuidado: `${m(raiz(81))} es 9, no 9 y −9. Las dos respuestas son de la ecuación, no de la raíz.`,
      videos: [['lado-y-arista', 'El cuadrado junta, el cubo no']],
      ej: [
        {
          tipo: 'num', ini: [4, 11], rnd: fraq,
          make: (a, b) => ({
            q: `¿Cuánto es ${m(raizf(fr(a * a, b * b)))}?`, r: F(a, b),
            pistas: ['Buscá una fracción que multiplicada por sí misma dé esa.', `¿Qué número al cuadrado da ${a * a}? ¿Y ${b * b}?`],
            err: [[F(a * a, b * b), 'Ese es el número de adentro.'], [F(-a, b), 'El cuadrado está bien, pero la raíz cuadrada es la que no es negativa.']],
            por: `${m(`(${fr(a, b)})<sup>2</sup> = ${fr(a * a, b * b)}`)} y es positiva.`
          })
        },
        {
          tipo: 'num', ini: [-6], rnd: () => [elegir(-1, -1, 1) * azar(2, 9)],
          make: a => ({
            q: `¿Qué número es solución de ${m(`${cu(x)} = ${n(a ** 3)}`)}?`, r: a,
            pistas: ['Buscá un número que multiplicado tres veces por sí mismo dé eso.', `¿Qué signo tiene que tener?`],
            err: [[-a, `Su cubo da ${n(-(a ** 3))}: el cubo conserva el signo.`]],
            por: `${m(`${cu(a)} = ${n(a ** 3)}`)}, y no hay otro.`
          })
        },
        {
          tipo: 'op', ini: [12], rnd: () => [azar(4, 15)],
          make: a => ({
            q: `¿Cuáles son las soluciones de ${m(`${q(x)} = ${a * a}`)}?`, ok: 2, ops: [`Solo ${a}`, `${n(a * a / 2)} y ${n(-a * a / 2)}`, `${a} y ${n(-a)}`],
            pistas: [`¿Qué números al cuadrado dan ${a * a}?`, `¿Cuánto es ${m(q(-a))}?`],
            err: [[0, `Falta una: ${m(`${q(-a)} = ${a * a}`)}.`], [1, 'Dividiste por 2. Elevar al cuadrado no es multiplicar por 2.']],
            por: 'Un número y su opuesto tienen el mismo cuadrado.'
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: '¿Cuál de estas ecuaciones no tiene solución?', ok: 0, ops: [m(`${q(x)} = −25`), m(`${cu(x)} = −27`), m(`${q(x)} = 0`)],
            pistas: ['¿Qué signo puede tener un cuadrado?', '¿Y un cubo?'],
            err: [[1, 'Tiene: −3.'], [2, 'Tiene una: 0.']],
            por: 'Un cuadrado nunca es negativo.'
          })
        },
        {
          tipo: 'txt', q: `Pensás un número, lo elevás al cuadrado y le sacás la raíz cuadrada. ¿Volvés siempre al número que pensaste? Probá con 7 y con −7.`,
          modelo: `Con 7 sí: 49 y después 7. Con −7 no: también da 49, y la raíz de 49 es 7. Se vuelve al mismo número solo si no era negativo. Si era negativo, sale su opuesto.`,
          mirar: ['Prueba con un positivo y con un negativo.', 'Dice para qué números vuelve al mismo.']
        }
      ]
    },
    {
      id: 'propiedades', t: 'Propiedades de la raíz', sec: 'Sección 2', pag: '41 y 42', antes: ['raices'],
      meta: 'Saber cuándo se puede repartir una raíz y usarlo para simplificar.',
      esencial: [
        ['La raíz se reparte en un producto.', m(`${raiz('4 × 49')} = ${raiz(4)} × ${raiz(49)} = 14`)],
        ['También en un cociente.', m(`${raizf(fr(49, 4))} = ${fr(7, 2)}`)],
        ['En una suma o una resta, no.', `${m(`${raiz('9 + 16')} = 5`)}, y ${m('3 + 4 = 7')}.`],
        ['Sirve para sacar un factor afuera.', m(`${raiz(18)} = ${raiz('9 × 2')} = 3 × ${raiz(2)}`)]
      ],
      ejemplo: {
        t: `Simplificar ${m(raiz(75))}`,
        pasos: [
          ['75 = 25 × 3', 'Buscamos un factor que sea un cuadrado.'],
          [`${raiz('25 × 3')} = ${raiz(25)} × ${raiz(3)}`, 'La raíz se reparte en el producto.'],
          [`5 × ${raiz(3)}`, 'La raíz de 25 es 5.'],
          [`25 × 3 = 75`, `Controlamos: el cuadrado de ${m(`5 × ${raiz(3)}`)} es 75.`]
        ]
      },
      cuidado: `${m(raiz('25 + 144'))} no es ${m('5 + 12')}. Primero se suma: ${m(`${raiz(169)} = 13`)}.`,
      videos: [['raiz-de-una-suma', 'La raíz de una suma']],
      ej: [
        {
          tipo: 'num', ini: [5, 20], rnd: () => { const [a, b, c] = elegir([2, 32], [3, 12], [2, 50], [5, 45], [6, 24], [7, 28], [2, 72], [3, 48], [8, 18]); return [a, b]; },
          make: (a, b) => ({
            q: `¿Cuánto es ${m(`${raiz(a)} × ${raiz(b)}`)}?`, r: Math.round(Math.sqrt(a * b)),
            pistas: ['Juntá los dos números en una sola raíz.', m(raiz(a * b))],
            err: [[a * b, 'Ese es el número que queda adentro. Falta la raíz.'], [a + b, 'Se multiplican, no se suman.']],
            por: `${m(`${raiz(`${a} × ${b}`)} = ${raiz(a * b)} = ${Math.sqrt(a * b)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [3, 7], rnd: () => [azar(2, 7), elegir(2, 3, 5, 6, 7)],
          make: (k, b) => ({
            q: `¿Qué número falta? ${m(`${raiz(k * k * b)} = ? × ${raiz(b)}`)}`, r: k,
            pistas: [`¿Cuánto es ${m(`${k * k * b} ÷ ${b}`)}?`, `${m(`${k * k * b} = ${k * k} × ${b}`)}. ¿Cuál es la raíz de ${k * k}?`],
            err: [[k * k, `Ese es el factor de adentro. Al salir de la raíz queda su raíz.`]],
            por: `${m(`${raiz(`${k * k} × ${b}`)} = ${k} × ${raiz(b)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [6, 8, 10], rnd: () => elegir([5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25]),
          make: (a, b, c) => ({
            q: `¿Cuánto es ${m(raiz(`${a * a} + ${b * b}`))}?`, r: c,
            pistas: ['¿Se puede repartir la raíz en una suma?', `Primero sumá: ${a * a + b * b}.`],
            err: [[a + b, 'Repartiste la raíz en la suma, y eso no vale.'], [c * c, 'Falta sacar la raíz.']],
            por: `${m(`${raiz(c * c)} = ${c}`)}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: '¿Qué igualdad es verdadera?', ok: 1, ops: [m(`${raiz('49 − 9')} = 7 − 3`), m(`${raiz('49 × 9')} = 7 × 3`), m(`${raiz('49 + 9')} = 7 + 3`)],
            pistas: ['Calculá los dos lados de cada una.', '¿Sobre qué operaciones se reparte la raíz?'],
            err: [[0, `La raíz de 40 es más que 6, y ${m('7 − 3 = 4')}.`], [2, `La raíz de 58 es menos que 8, y ${m('7 + 3 = 10')}.`]],
            por: `${m('49 × 9 = 441')} y ${m('21 × 21 = 441')}.`
          })
        },
        {
          tipo: 'txt', q: 'Un cuadrado de 4 m² y otro de 9 m² no arman, juntos, un cuadrado de lado 5 m. ¿Por qué? ¿Cuánta área falta?',
          modelo: 'El cuadrado de lado 5 m tiene 25 m², y los dos juntos tienen 13 m². Faltan 12 m²: son dos rectángulos de 2 m por 3 m. Por eso la raíz de una suma no es la suma de las raíces.',
          mirar: ['Compara 25 con 13.', 'Encuentra los dos rectángulos que faltan.']
        }
      ]
    },
    {
      id: 'irracionales', t: '¿Fracción o irracional?', sec: 'Secciones 3, 4 y 5', pag: '42 a 47', antes: ['raices'],
      meta: 'Reconocer números irracionales por su raíz o por su decimal.',
      esencial: [
        ['Un irracional es un número de la recta que no es una fracción.', ''],
        ['La raíz de un natural es entera o irracional.', `${m(`${raiz(64)} = 8`)} es entera. ${m(raiz(65))} es irracional.`],
        ['Su decimal no termina y no se repite.', `${m(`${raiz(2)} = 1,41421…`)}`],
        ['Tener un patrón no es ser periódico.', 'En 0,3033033303333…, cada bloque tiene un 3 más. Ningún grupo de cifras se repite siempre igual.']
      ],
      ejemplo: {
        t: `¿Cuáles son irracionales: ${m(raiz(40))}, ${m(raizf(fr(9, 16)))} y 0,4242…?`,
        pasos: [
          [raiz(40), `40 no es un cuadrado, porque ${m(`${q(6)} = 36`)} y ${m(`${q(7)} = 49`)}. Es irracional.`],
          [`${raizf(fr(9, 16))} = ${fr(3, 4)}`, 'Es una fracción: racional.'],
          [`0,4242… = ${fr('42', 99)}`, 'Es periódico: racional.']
        ]
      },
      cuidado: 'Que haya una raíz escrita no alcanza para decir que es irracional. Fijate si se puede calcular justo.',
      videos: [['raiz-de-tres', 'Un 3 sin pareja']],
      ej: [
        {
          tipo: 'op', ini: [90], rnd: () => [Math.random() < .4 ? azar(5, 14) ** 2 : nocuad(20, 200)],
          make: k => {
            const e = Math.floor(Math.sqrt(k)), ok = e * e === k ? 0 : 1; return {
              q: `¿Qué es ${m(raiz(k))}?`, ok, ops: ['Un número natural', 'Un irracional', 'Una fracción que no es entera'],
              pistas: [`¿${k} es el cuadrado de un natural?`, `${m(`${q(e)} = ${e * e}`)} y ${m(`${q(e + 1)} = ${(e + 1) ** 2}`)}.`],
              err: [[1 - ok, ok ? `Ningún natural al cuadrado da ${k}.` : `Fijate: ${m(`${q(e)} = ${k}`)}.`], [2, 'La raíz de un natural nunca es una fracción que no sea entera.']],
              por: ok ? `${k} está entre ${e * e} y ${(e + 1) ** 2}: no es un cuadrado.` : `${m(`${q(e)} = ${k}`)}.`
            };
          }
        },
        {
          tipo: 'num', ini: [30], rnd: () => { const a = azar(20, 60); return [a]; },
          make: a => {
            const b = a + 20; let c = 0; for (let k = a; k <= b; k++) if (Number.isInteger(Math.sqrt(k))) c++; const l = []; for (let k = a; k <= b; k++) if (Number.isInteger(Math.sqrt(k))) l.push(k); return {
              q: `De las raíces cuadradas de todos los naturales desde ${a} hasta ${b}, ¿cuántas son números naturales?`, r: c,
              pistas: ['¿Qué cuadrados hay entre esos números?', `Los cuadrados son ${m('16, 25, 36, 49, 64, 81')}…`],
              err: [[21 - c, 'Esas son las irracionales.']],
              por: `Los cuadrados son ${l.join(' y ')}.`
            };
          }
        },
        {
          tipo: 'op', ini: [2, 5], rnd: () => { const a = azar(1, 9); let b; do b = azar(1, 9); while (b === a); return [a, b]; },
          make: (a, b) => ({
            q: '¿Cuál de estos números es irracional?', ok: 0, ops: [`0,${a}${b}${a}${b}${b}${a}${b}${b}${b}…, con un ${b} más en cada bloque`, `0,${a}${b}${a}${b}${a}${b}…`, `0,${a}${b}${a}${b}`],
            pistas: ['¿Cuál no termina y tampoco se repite?', `Buscá un grupo de cifras que se repita siempre igual.`],
            err: [[1, `Es periódico: se repite ${a}${b}.`], [2, 'Termina: es un decimal exacto.']],
            por: `Los bloques son cada vez más largos: ningún grupo se repite siempre igual.`
          })
        },
        {
          tipo: 'op', ini: [3, 5], rnd: () => [azar(2, 9), azar(2, 9)],
          make: (a, b) => ({
            q: `¿${m(`${raiz(a * a)} + ${b}`)} es racional o irracional?`, ok: 1, ops: ['Irracional, porque tiene una raíz', 'Racional', 'No se puede saber'],
            pistas: ['¿La raíz se puede calcular justo?', `${m(`${raiz(a * a)} = ${a}`)}.`],
            err: [[0, 'Tener una raíz escrita no alcanza: esta da un entero.'], [2, 'Se puede: calculá la raíz.']],
            por: `Es ${a + b}.`
          })
        },
        {
          tipo: 'txt', q: `La calculadora muestra 2,6457513 para ${m(raiz(7))}. ¿Eso muestra que es un decimal exacto? Explicá.`,
          modelo: `No. Muestra las cifras que entran en la pantalla. 7 no es el cuadrado de un natural, así que su raíz es irracional: el decimal sigue sin terminar y sin repetirse.`,
          mirar: ['Distingue la pantalla del número.', 'Usa que 7 no es un cuadrado.']
        }
      ]
    },
    {
      id: 'recta', t: 'Raíces en la recta', sec: 'Sección 5', pag: '44 a 47', antes: ['irracionales'],
      meta: 'Construir una raíz con Pitágoras y encerrarla entre decimales.',
      esencial: [
        ['En un triángulo rectángulo, los cuadrados de los catetos suman el de la hipotenusa.', m(`${q('<i>c</i>')} = ${q(A)} + ${q(B)}`)],
        ['Eligiendo los catetos se construye una raíz.', `Con catetos 2 y 3, la hipotenusa mide ${m(raiz(13))}.`],
        ['El compás la lleva a la recta.', 'Con centro en el 0 y abertura igual a la hipotenusa.'],
        ['Para ubicarla con números, se encierra.', `${m(`${q('3,6')} = 12,96`)} y ${m(`${q('3,7')} = 13,69`)}: está entre 3,6 y 3,7.`]
      ],
      fig: () => { const k = 66, x0 = 34, y0 = 128, H = k * Math.sqrt(5); return svg(340, 158, `<line x1="14" y1="${y0}" x2="320" y2="${y0}" ${PUNTA}/>` + P([[x0, y0], [x0 + 2 * k, y0], [x0 + 2 * k, y0 - k]], 'cl') + recto(x0 + 2 * k, y0, 9, -1) + `<path class="eje" d="M${x0 + 2 * k} ${y0 - k}A${H} ${H} 0 0 1 ${x0 + H} ${y0}"/>` + [1, 2, 3, 4].map(v => L(x0 + v * k, y0 - 4, x0 + v * k, y0 + 4) + (v === 2 ? '' : T(x0 + v * k, y0 + 19, v))).join('') + C(x0 + H, y0, 4, 'n') + T(x0, y0 + 19, 0) + T(x0 + 2 * k - 4, y0 + 19, 2) + T(x0 + H + 4, y0 + 20, '√5', 'f') + T(x0 + 2 * k - 7, y0 - k / 2 + 8, 1, 'der') + T(x0 + k - 12, y0 - k / 2 - 8, '√5', 'der'), 'La hipotenusa de catetos 2 y 1 se traslada a la recta con el compás'); },
      ejemplo: {
        t: `Construir ${m(raiz(5))} y ubicarla entre décimos`,
        pasos: [
          [`${q(2)} + ${q(1)} = 5`, 'Con catetos 2 y 1, el cuadrado de la hipotenusa es 5.'],
          ['Compás', 'Con centro en el 0, el arco marca la raíz de 5 en la recta.'],
          [`${q('2,2')} = 4,84`, 'Se queda corto.'],
          [`${q('2,3')} = 5,29`, `Se pasa. Entonces ${m(`2,2 < ${raiz(5)} < 2,3`)}.`]
        ]
      },
      cuidado: 'La hipotenusa es el lado opuesto al ángulo recto. Si es el dato, para encontrar un cateto se restan los cuadrados.',
      videos: [['espiral-de-raices', 'La espiral de las raíces']],
      ej: [
        {
          tipo: 'num', ini: [50], rnd: () => [nocuad(11, 140)],
          make: k => {
            const e = Math.floor(Math.sqrt(k)); return {
              q: `¿Entre qué enteros consecutivos está ${m(raiz(k))}?`, r: [e, e + 1], rot: ['Entre', 'y'],
              pistas: [`¿Qué cuadrados rodean a ${k}?`, `${m(`${q(e)} = ${e * e}`)} se queda corto.`],
              err: [[[e * e, (e + 1) ** 2], 'Esos son los cuadrados. La raíz está entre sus lados.']],
              por: `${m(`${e * e} < ${k} < ${(e + 1) ** 2}`)}.`
            };
          }
        },
        {
          tipo: 'num', ini: [2, 4], rnd: () => { let a, b; do { a = azar(1, 6); b = azar(1, 6); } while (Number.isInteger(Math.hypot(a, b))); return [a, b]; },
          make: (a, b) => ({
            q: `Los catetos miden ${a} cm y ${b} cm. La hipotenusa mide ${m(raiz('?'))} cm. ¿Qué número va adentro?`, r: a * a + b * b,
            pistas: ['Escribí Pitágoras.', m(`${q(a)} + ${q(b)}`)],
            err: [[a + b, 'Sumaste los catetos. Se suman los cuadrados.'], [2 * a + 2 * b, 'Elevar al cuadrado no es multiplicar por 2.']],
            por: `${m(`${a * a} + ${b * b} = ${a * a + b * b}`)}.`
          })
        },
        {
          tipo: 'op', ini: [17, 1, 4], rnd: () => { const a = azar(1, 4), b = azar(a + 1, 7); return [a * a + b * b, a, b]; },
          make: (k, a, b) => ({
            q: `¿Con qué catetos se construye ${m(raiz(k))}?`, ok: 1, ops: [`1 y ${k - 1}`, `${a} y ${b}`, `${n(k / 2)} y ${n(k / 2)}`],
            pistas: [`Los cuadrados de los catetos tienen que sumar ${k}.`, 'Elevá al cuadrado cada par y sumá.'],
            err: [[0, `Los catetos suman ${k}, pero tienen que sumar sus cuadrados.`], [2, `Los catetos suman ${k}, pero tienen que sumar sus cuadrados.`]],
            por: `${m(`${q(a)} + ${q(b)} = ${k}`)}.`
          })
        },
        {
          tipo: 'num', ini: [29, 21, 20], rnd: () => elegir([17, 8, 15], [26, 10, 24], [15, 9, 12], [34, 16, 30], [20, 12, 16], [37, 12, 35]),
          make: (c, a, b) => ({
            q: `La hipotenusa mide ${c} cm y un cateto, ${a} cm. ¿Cuánto mide el otro cateto?`, r: b, u: 'cm',
            pistas: ['El dato más grande es la hipotenusa. ¿Se suma o se resta?', m(`${c * c} − ${a * a} = ${b * b}`)],
            err: [[c - a, 'Restaste los lados. Se restan los cuadrados.'], [b * b, 'Falta la raíz.']],
            por: `${m(`${raiz(b * b)} = ${b}`)}.`
          })
        },
        {
          tipo: 'txt', q: `¿Cómo dibujarías un segmento que mida exactamente ${m(raiz(13))} cm con regla, escuadra y compás? ¿Por qué no alcanza con medir 3,61 cm?`,
          modelo: `Dibujo un triángulo rectángulo de catetos 3 cm y 2 cm: ${m('9 + 4 = 13')}, así que la hipotenusa mide justo ${m(raiz(13))} cm. Con la regla solo puedo marcar una aproximación, porque el decimal no termina.`,
          mirar: ['Elige catetos cuyos cuadrados suman 13.', 'Distingue construir de medir.']
        }
      ]
    },
    {
      id: 'medio', t: 'Exponentes un medio y un tercio', sec: 'Sección 6', pag: '48 a 50', antes: ['propiedades'],
      meta: 'Entender por qué un exponente fraccionario es una raíz.',
      esencial: [
        ['Exponente un medio es la raíz cuadrada.', m(`${el(49, med)} = ${raiz(49)} = 7`)],
        ['Exponente un tercio es la raíz cúbica.', `${m(`${el(1000, ter)} = 10`)}, porque ${m(`${cu(10)} = 1.000`)}.`],
        ['Es la única elección que conserva las propiedades.', `Al elevar ${m(el(49, med))} al cuadrado, los exponentes se multiplican y queda ${m(`${pot(49, 1)}`)}.`],
        ['Con exponente un medio, la base no puede ser negativa.', 'Con un tercio, sí.']
      ],
      ejemplo: {
        t: `¿Cuánto tiene que valer ${m(el(36, med))}?`,
        pasos: [
          [`(${el(36, med)})<sup>2</sup>`, 'Lo elevamos al cuadrado.'],
          [`${el(36, `${med} × 2`)} = ${pot(36, 1)}`, 'Potencia de una potencia: se multiplican los exponentes.'],
          ['36', 'Es un número cuyo cuadrado es 36.'],
          [`${el(36, med)} = 6`, 'Elegimos el que no es negativo.']
        ]
      },
      cuidado: `${m(el(36, med))} no es la mitad de 36. Es 6, no 18.`,
      videos: [['exponente-un-medio', '¿Qué es elevar a un medio?']],
      ej: [
        {
          tipo: 'num', ini: [8], rnd: () => [azar(2, 12)],
          make: a => ({
            q: `¿Cuánto es ${m(el(a * a, med))}?`, r: a,
            pistas: ['¿Qué raíz es el exponente un medio?', `¿Qué número al cuadrado da ${a * a}?`],
            err: [[a * a / 2, 'Tomaste la mitad. El exponente un medio es una raíz.'], [-a, 'Se elige el que no es negativo.']],
            por: `${m(`${raiz(a * a)} = ${a}`)}.`
          })
        },
        {
          tipo: 'num', ini: [-5], rnd: () => [elegir(-1, 1) * azar(2, 9)],
          make: a => ({
            q: `¿Cuánto es ${m(el(a ** 3, ter))}?`, r: a,
            pistas: ['¿Qué número elevado al cubo da la base?', 'El cubo conserva el signo.'],
            err: [[-a, 'El cubo conserva el signo.'], [a ** 3 / 3, 'Tomaste la tercera parte. El exponente un tercio es una raíz.']],
            por: `${m(`${cu(a)} = ${n(a ** 3)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [5, 9], rnd: fraq,
          make: (a, b) => ({
            q: `¿Cuánto es ${m(`(${fr(a * a, b * b)})<sup>${med}</sup>`)}?`, r: F(a, b),
            pistas: ['Es la raíz cuadrada de una fracción.', 'Se reparte arriba y abajo.'],
            err: [[F(b, a), 'Diste vuelta la fracción: eso es para un exponente negativo.'], [F(a * a, 2 * b * b), 'Tomaste la mitad.']],
            por: `${m(`(${fr(a, b)})<sup>2</sup> = ${fr(a * a, b * b)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [16], rnd: () => [azar(2, 9) ** 2],
          make: a => ({
            q: '¿Cuál no tiene sentido?', ok: 2, ops: [m(el(a, med)), m(el(-8, ter)), m(el(-a, med))],
            pistas: ['Pasá cada una a raíz.', '¿Qué raíz no existe con un número negativo?'],
            err: [[0, `Es ${Math.sqrt(a)}.`], [1, `Es −2, porque ${m(`${cu(-2)} = −8`)}.`]],
            por: `Tendría que tener cuadrado −${a}, y ningún cuadrado es negativo.`
          })
        },
        {
          tipo: 'txt', q: `Alguien propone que ${m(el(100, med))} sea 50. ¿Con qué propiedad le mostrás que no puede ser?`,
          modelo: `Si lo elevo al cuadrado, los exponentes se multiplican: ${m(`${med} × 2 = 1`)}, y tiene que dar 100. Pero 50 al cuadrado da 2.500. El que sirve es 10.`,
          mirar: ['Usa la potencia de una potencia.', 'Comprueba con el cuadrado.']
        }
      ]
    },
    {
      id: 'distancia', t: 'Distancia y circunferencia', sec: 'Sección 5.1', pag: '47 y 48', antes: ['recta'],
      meta: 'Calcular la distancia entre dos puntos y reconocer la ecuación de una circunferencia.',
      esencial: [
        ['De un punto a otro se avanza en horizontal y en vertical.', 'Esos tramos son los catetos de un triángulo rectángulo.'],
        ['La distancia es la hipotenusa.', 'Se calcula con Pitágoras.'],
        ['Cada cateto es una diferencia de coordenadas.', 'No importa cuál se resta de cuál, porque se eleva al cuadrado.'],
        ['En una circunferencia, todos los puntos están a la misma distancia del centro.', `Con centro en el origen y radio 10: ${m(`${q(x)} + ${q(y)} = 100`)}.`],
        ['Con ≤ en lugar de =, es el círculo entero.', '']
      ],
      fig: () => ejes({ ex: [-4, 6, 2], ey: [-2, 8, 2], igual: true, rectas: [[-2, -1, 4, -1, 'eje'], [4, -1, 4, 7, 'eje'], [-2, -1, 4, 7, 'gr']], puntos: [[-2, -1, 'A', -9, 4], [4, 7, 'B', 9, -4]], textos: [[1.6, -1.8, '6'], [4.6, 3, '8'], [.5, 3.6, 'd']], nx: 'x', ny: 'y', rot: 'Segmento de A = (−2; −1) a B = (4; 7), con catetos de 6 y 8' }),
      ejemplo: {
        t: 'Calcular la distancia de (−2; −1) a (4; 7)',
        pasos: [
          ['4 − (−2) = 6', 'Diferencia de las primeras coordenadas: el cateto horizontal.'],
          ['7 − (−1) = 8', 'Diferencia de las segundas: el cateto vertical.'],
          [`${q('<i>d</i>')} = ${q(6)} + ${q(8)} = 100`, 'Pitágoras.'],
          ['<i>d</i> = 10', 'Una distancia es positiva.']
        ]
      },
      cuidado: 'La distancia no es la suma de los dos tramos. De A a B, en línea recta, hay 10 y no 14.',
      videos: [['distancia-entre-puntos', 'La distancia entre dos puntos']],
      ej: [
        {
          tipo: 'num', ini: [-3, 2, 8, -6, 10], rnd: () => { const [a, b, c] = elegir([3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [4, 3, 5], [12, 5, 13]); return [azar(-6, 4), azar(-6, 4), a * elegir(1, -1), b * elegir(1, -1), c]; },
          make: (a, b, u, v, c) => ({
            q: `¿Qué distancia hay entre ${m(par(a, b))} y ${m(par(a + u, b + v))}?`, r: c,
            pistas: ['¿Cuánto cambia cada coordenada?', `Los catetos miden ${abs(u)} y ${abs(v)}.`],
            err: [[Math.abs(u) + Math.abs(v), 'Sumaste los tramos. En línea recta hay menos: usá Pitágoras.'], [c * c, 'Ese es el cuadrado de la distancia. Falta la raíz.']],
            por: `${m(`${q(Math.abs(u))} + ${q(Math.abs(v))} = ${c * c}`)}, y su raíz es ${c}.`
          })
        },
        {
          tipo: 'num', ini: [2, -3, 7, 1], rnd: () => { let l; do l = [azar(-5, 6), azar(-5, 6), azar(-5, 6), azar(-5, 6)]; while (l[0] === l[2] || l[1] === l[3] || Number.isInteger(Math.hypot(l[0] - l[2], l[1] - l[3]))); return l; },
          make: (a, b, c, d) => {
            const r = (a - c) ** 2 + (b - d) ** 2; return {
              q: `La distancia entre ${m(par(a, b))} y ${m(par(c, d))} es ${m(raiz('?'))}. ¿Qué número va adentro?`, r,
              pistas: ['Restá las primeras coordenadas y las segundas.', m(`${q(Math.abs(a - c))} + ${q(Math.abs(b - d))}`)],
              err: [[(a + c) ** 2 + (b + d) ** 2, 'Sumaste las coordenadas. Para saber cuánto cambian, se restan.'], [Math.abs(a - c) + Math.abs(b - d), 'Falta elevar cada diferencia al cuadrado.']].filter(e => e[0] !== r),
              por: `${m(`${q(Math.abs(a - c))} + ${q(Math.abs(b - d))} = ${r}`)}.`
            };
          }
        },
        {
          tipo: 'op', ini: [10, 7, 7], rnd: () => { const [a, b, r] = elegir([6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]), t = azar(-1, 1) * azar(1, 2); return [r, a * elegir(1, -1), b + t]; },
          make: (r, a, b) => {
            const s = a * a + b * b, ok = s === r * r ? 0 : s < r * r ? 1 : 2, d = `${m(`${q(a)} + ${q(b)} = ${s}`)}${s === r * r ? '' : ` ${s < r * r ? 'es menor' : 'es mayor'} que ${r * r}`}.`; return {
              q: `Una circunferencia tiene ecuación ${m(`${q(x)} + ${q(y)} = ${r * r}`)}. ¿Dónde está el punto ${m(par(a, b))}?`, ok, ops: ['En la circunferencia', 'Adentro', 'Afuera'],
              pistas: ['Reemplazá las dos coordenadas.', `Compará el resultado con ${r * r}.`],
              err: [0, 1, 2].filter(i => i !== ok).map(i => [i, d]), por: d
            };
          }
        },
        {
          tipo: 'op', ini: [3, -2, 7], rnd: () => { const s = () => elegir(-1, 1) * azar(1, 8); return [s(), s(), azar(3, 9)]; },
          make: (a, b, r) => ({
            q: `¿Qué ecuación tiene la circunferencia de centro ${m(par(a, b))} y radio ${r}?`, ok: 1, ops: [ec(-a, -b, r * r), ec(a, b, r * r), ec(a, b, r)],
            pistas: ['Es la distancia al centro, elevada al cuadrado.', `Con ${x} igual a ${n(a)}, el primer paréntesis tiene que valer 0.`],
            err: [[0, `Ese centro es ${par(-a, -b)}. Con las coordenadas del centro, los paréntesis tienen que dar 0.`], [2, 'Del otro lado va el radio al cuadrado.']],
            por: `Con el centro, los dos paréntesis dan 0. El radio va al cuadrado: ${r * r}.`
          })
        },
        {
          tipo: 'txt', q: 'En un mapa cuadriculado en kilómetros, una antena está en (2; 3) y alcanza hasta 13 km. ¿Llega a una casa que está en (−3; −8)? Explicá cómo lo decidís sin calcular una raíz.',
          modelo: `Sí. Las coordenadas cambian 5 y 11. El cuadrado de la distancia es ${m('25 + 121 = 146')}, y ${m('13² = 169')}. Como 146 es menor que 169, la casa está a menos de 13 km.`,
          mirar: ['Calcula las dos diferencias.', 'Compara los cuadrados.']
        }
      ]
    }
  ],

  diag: [
    { t: 'raices', q: `¿Cuánto es ${m(raiz(100))}?`, ok: 0, ops: ['10', '10 y −10', '50'], err: { 1: 'La raíz es solo el que no es negativo. Las dos son soluciones de la ecuación con el cuadrado.', 2: 'Es la mitad. Buscá un número que por sí mismo dé 100.' } },
    { t: 'raices', q: `¿Cuántas soluciones tiene ${m(`${cu(x)} = −8`)}?`, ok: 1, ops: ['Ninguna', 'Una', 'Dos'], err: { 0: 'Con los cubos sí puede dar negativo: −2 por sí mismo tres veces.', 2: 'El cubo de 2 es 8, no −8. Solo sirve −2.' } },
    { t: 'irracionales', q: '¿Cuál es irracional?', ok: 2, ops: [m(raiz(121)), '0,363636…', m(raiz(30))], err: { 0: 'Es 11.', 1: 'Es periódico, así que es una fracción.' } },
    { t: 'irracionales', q: '¿Cómo es el decimal de un irracional?', ok: 0, ops: ['No termina y no se repite', 'No termina, pero se repite', 'Tiene muchas cifras y termina'], err: { 1: 'Si se repite, es una fracción.', 2: 'Si termina, es una fracción con denominador 10, 100, 1.000…' } },
    { t: 'propiedades', q: `¿Cuánto es ${m(raiz('64 + 36'))}?`, ok: 1, ops: ['14', '10', '100'], err: { 0: 'La raíz no se reparte en una suma.', 2: 'Falta sacar la raíz.' } },
    { t: 'propiedades', q: `¿A cuánto es igual ${m(raiz(28))}?`, ok: 2, ops: [m(`4 × ${raiz(7)}`), '14', m(`2 × ${raiz(7)}`)], err: { 0: 'Al salir de la raíz, el 4 sale como 2.', 1: 'Es la mitad de 28, no la raíz.' } },
    { t: 'recta', q: `¿Entre qué enteros está ${m(raiz(55))}?`, ok: 0, ops: ['Entre 7 y 8', 'Entre 27 y 28', 'Entre 49 y 64'], err: { 1: 'Esa es la mitad de 55.', 2: 'Esos son los cuadrados. La raíz está entre sus lados.' } },
    { t: 'recta', q: 'Los catetos miden 1 cm y 5 cm. ¿Cuánto mide la hipotenusa?', ok: 1, ops: ['6 cm', m(`${raiz(26)} cm`), '26 cm'], err: { 0: 'Sumaste los catetos. Se suman los cuadrados.', 2: '26 es el cuadrado de la hipotenusa.' } },
    { t: 'medio', q: `¿Cuánto es ${m(el(144, med))}?`, ok: 2, ops: ['72', fr(1, 144), '12'], err: { 0: 'Es la mitad. El exponente un medio es la raíz cuadrada.', 1: 'Eso es el exponente −1.' } },
    { t: 'medio', q: `¿Cuánto es ${m(el(27, ter))}?`, ok: 0, ops: ['3', '9', '81'], err: { 1: 'Es la tercera parte. Buscá un número cuyo cubo sea 27.', 2: 'Multiplicaste por 3.' } },
    { t: 'distancia', q: `¿Qué distancia hay entre ${m('(0; 0)')} y ${m('(8; 6)')}?`, ok: 1, ops: ['14', '10', '100'], err: { 0: 'Sumaste los dos tramos. En línea recta hay menos.', 2: 'Ese es el cuadrado de la distancia. Falta la raíz.' } },
    { t: 'distancia', q: `¿Qué punto está en la circunferencia ${m(`${q(x)} + ${q(y)} = 169`)}?`, ok: 2, ops: [m('(6; 7)'), m('(13; 13)'), m('(5; 12)')], err: { 0: 'Las coordenadas suman 13, pero sus cuadrados dan 85.', 1: 'Sus cuadrados suman 338: queda afuera.' } }
  ],

  examen: [
    {
      temas: ['raices'], q: ['', [`Resolvé ${m(`${q(x)} = 169`)} y ${m(`${cu(x)} = −216`)}.`, `¿Por qué una tiene dos soluciones y la otra, una?`]],
      res: [`<b>a)</b> 13 y −13; −6.`, '<b>b)</b> Un número y su opuesto tienen el mismo cuadrado. El cubo, en cambio, conserva el signo: dos números distintos nunca tienen el mismo cubo.'],
      si: 'Da las dos soluciones de la primera y explica con los signos.', no: 'Contestar solo 13.'
    },
    {
      temas: ['propiedades'], q: ['', [`Calculá ${m(`${raiz(10)} × ${raiz(40)}`)} y ${m(raiz('289 − 225'))}.`, `Escribí ${m(raiz(98))} como un natural por una raíz.`, `Alguien dice que ${m(raiz('289 − 225'))} es ${m('17 − 15')}. ¿Qué error cometió?`]],
      res: [`<b>a)</b> ${m(`${raiz(400)} = 20`)} y ${m(`${raiz(64)} = 8`)}.`, `<b>b)</b> ${m(`${raiz('49 × 2')} = 7 × ${raiz(2)}`)}.`, '<b>c)</b> Repartió la raíz en una resta, y solo se reparte en productos y cocientes.'],
      si: 'Primero resta y después saca la raíz.', no: 'Repartir la raíz en la resta.'
    },
    {
      temas: ['irracionales'], q: ['Decidí si es racional o irracional. Justificá.', [m(raiz(225)), m(raiz(200)), m(raizf(fr(25, 81))), '0,626226222…, con un 2 más en cada bloque']],
      res: [`<b>a)</b> Racional: es 15.`, '<b>b)</b> Irracional: 200 está entre 14² = 196 y 15² = 225, no es un cuadrado.', `<b>c)</b> Racional: es ${fr(5, 9)}.`, '<b>d)</b> Irracional: no termina y ningún grupo de cifras se repite siempre igual.'],
      si: 'Da una razón en cada caso.', no: 'Decir que c es irracional porque tiene una raíz.'
    },
    {
      temas: ['recta'], q: ['', [`¿Qué catetos enteros sirven para construir ${m(raiz(20))}?`, 'Explicá cómo llevarla a la recta.', '¿Entre qué décimos consecutivos está?']],
      res: [`<b>a)</b> 2 y 4, porque ${m('4 + 16 = 20')}.`, '<b>b)</b> Con centro en el 0 y el compás abierto en la hipotenusa, se marca el corte con la recta.', `<b>c)</b> Entre 4,4 y 4,5: ${m(`${q('4,4')} = 19,36`)} y ${m(`${q('4,5')} = 20,25`)}.`],
      si: 'Usa Pitágoras para elegir los catetos.', no: 'Medir con la regla y marcar 4,5.'
    },
    {
      temas: ['medio'], q: ['', [`Calculá ${m(el(121, med))}, ${m(el(-125, ter))} y ${m(`(${fr(1, 64)})<sup>${med}</sup>`)}.`, `¿Por qué ${m(el(121, med))} no puede ser 60,5?`]],
      res: [`<b>a)</b> 11, −5 y ${fr(1, 8)}.`, '<b>b)</b> Porque al elevarlo al cuadrado los exponentes se multiplican, queda exponente 1 y tiene que dar 121. 60,5 al cuadrado se pasa mucho.'],
      si: 'En b usa la potencia de una potencia.', no: 'Tomar la mitad de la base.'
    },
    {
      temas: ['raices', 'recta', 'propiedades'], q: ['Una mesa cuadrada tiene 1,44 m² de superficie.', ['¿Cuánto mide el lado? ¿Qué solución de la ecuación descartás?', '¿Cuánto mide exactamente la diagonal?', '¿Pasa parada por una puerta de 0,8 m de ancho y 2 m de alto?']],
      res: [`<b>a)</b> ${m(`${q(x)} = 1,44`)}: 1,2 y −1,2. Un lado no es negativo: mide 1,2 m.`, `<b>b)</b> ${m(`${raiz('1,44 + 1,44')} = 1,2 × ${raiz(2)}`)} m.`, '<b>c)</b> Sí, sin contar el grosor de la tabla: de canto, el lado de 1,2 m entra en los 2 m de alto.'],
      si: 'Escribe la diagonal con una raíz.', no: 'Dar solo un valor de calculadora en b.'
    },
    {
      temas: ['distancia'], q: ['En un mapa cuadriculado en kilómetros, un dron despega de (1; 2) y vuela en línea recta hasta (9; 17).', ['¿Cuántos kilómetros vuela?', 'El control funciona hasta 16 km del punto de despegue. ¿Qué ecuación tiene el borde de esa zona?', '¿El dron llega sin perder la señal?']],
      res: [`<b>a)</b> Avanza 8 y sube 15: ${m(`${raiz('64 + 225')} = 17`)} km.`, `<b>b)</b> ${ec(1, 2, 256)}.`, '<b>c)</b> No: (9; 17) está a 17 km, afuera de la zona. En la ecuación, 289 es mayor que 256.'],
      si: 'Escribe el centro con los signos correctos.', no: 'Contestar 23 km en a.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[4].resumen = {
  raices: [
    ['Raíz cuadrada', 'Es el número que multiplicado por sí mismo da el tuyo. Hay dos, y se elige el que no es negativo.', '{√(81) = 9}, porque {9 × 9 = 81}.', '{√(a) × √(a) = a}, con {a ≥ 0}', 'Los negativos no tienen raíz cuadrada.'],
    ['Una ecuación con un cuadrado', 'Tiene dos soluciones: un número y su opuesto.', 'Si {x^2 = 81}, {x} puede ser 9 o −9.', 'Si {x^2 = a} y {a > 0}: {√(a)} y {−√(a)}.', 'Acordate de la negativa.'],
    ['Raíz cúbica', 'Es el número que elevado al cubo da el tuyo. Hay uno solo, y tiene el mismo signo.', 'La raíz cúbica de −1.000 es −10, porque {(−10)^3 = −1.000}.', '', '']
  ],
  propiedades: [
    ['Raíz de un producto', 'La raíz se puede repartir en cada factor.', '{√(4 × 49) = 2 × 7 = 14}', '{√(a × b) = √(a) × √(b)}', 'Vale si ninguno es negativo.'],
    ['Raíz de un cociente', 'También se reparte arriba y abajo.', '{√(49 ÷ 4) = 7 ÷ 2 = 3,5}', '{√(a ÷ b) = √(a) ÷ √(b)}', ''],
    ['Simplificar una raíz', 'Buscá adentro un factor que sea un cuadrado y sacalo afuera.', '{√(75) = √(25 × 3) = 5 × √(3)}', '', 'El 25 sale como 5, no como 25.'],
    ['En una suma no se reparte', 'Primero sumá y después sacá la raíz.', '{√(9 + 16) = 5}, y no {3 + 4}.', '', 'En una resta tampoco.']
  ],
  irracionales: [
    ['Número irracional', 'Está en la recta, pero no es una fracción. Su decimal no termina ni se repite.', '{√(2) = 1,41421…}', '', 'Si el decimal termina o se repite, es racional.'],
    ['Raíces de números naturales', 'Si el número es un cuadrado, su raíz es natural. Si no lo es, es irracional.', '{√(64) = 8}. {√(65)} es irracional.', '', 'No hay otra posibilidad.']
  ],
  recta: [
    ['Teorema de Pitágoras', 'En un triángulo con un ángulo recto, los cuadrados de los dos lados más cortos suman el cuadrado del más largo.', 'Catetos 2 y 1: {4 + 1 = 5}. La hipotenusa mide {√(5)}.', '{a^2 + b^2 = c^2}', 'Vale solo si hay un ángulo recto.'],
    ['Encerrar una raíz', 'Probá decimales hasta que un cuadrado se quede corto y el siguiente se pase.', '{2,2^2 = 4,84} y {2,3^2 = 5,29}. Entonces {√(5)} está entre 2,2 y 2,3.', '', '']
  ],
  medio: [
    ['Exponente un medio', 'Es otra manera de escribir la raíz cuadrada.', 'Con base 36 da 6, porque {6^2 = 36}.', '{a} elevado a {[1/2]} es {√(a)}, con {a ≥ 0}.', 'No es la mitad del número.'],
    ['Exponente un tercio', 'Es otra manera de escribir la raíz cúbica.', 'Con base 1.000 da 10. Con base −8 da −2.', '', 'La base puede ser negativa.']
  ],
  distancia: [
    ['Distancia entre dos puntos', 'Fijate cuánto cambia cada coordenada. Esos son los catetos, y la distancia es la hipotenusa.', 'De (−2; −1) a (4; 7) cambian 6 y 8:<br>{d = √(36 + 64) = 10}', '{d^2 = (x_2 − x_1)^2 + (y_2 − y_1)^2}', 'Una distancia es positiva.'],
    ['Ecuación de la circunferencia', 'Dice que el punto está siempre a la misma distancia del centro.', 'Centro (0; 0) y radio 10:<br>{x^2 + y^2 = 100}', '{(x − a)^2 + (y − b)^2 = r^2}', 'El centro es {(a; b)} y el radio, {r}.']
  ]
};
CAPS[4].figs = { raices: 1, recta: 0, distancia: 0 };
