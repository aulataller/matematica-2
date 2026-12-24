// Capítulo 2
CAPS[2] = (() => {
const e = (a, k) => pot(a, n(k)), d = k => pot(10, n(k)), ci = (a, k) => `${n(a)} × ${d(k)}`;
const fp = (a, b, k) => `(${fr(a, b)})<sup>${n(k)}</sup>`;
// Decimal exacto de a × 10^k, sin notación con E
const dec = (a, k) => { const z = Math.round(a * 10), c = String(z), j = k - 1; if (j >= 0) return n(z * 10 ** j); const t = c.padStart(-j + 1, '0'); return t.slice(0, t.length + j) + ',' + t.slice(t.length + j).replace(/0+$/, ''); };
const pf = () => { let a; do a = azar(11, 98); while (a % 10 === 0); return a / 10; };
return {
  num: 2, titulo: 'Potencias de exponente entero y notación científica', corto: 'potencias y notación científica', neg: true,
  mapa: [['negativo', 'cientifica'], ['propiedades'], ['operar'], ['ordenes']],
  fuera: 'Queda en el libro la prueba de las propiedades con exponentes negativos (sección 1.2, páginas 21 y 22).',
  previo: 'Este capítulo usa las potencias de Matemática 1 (capítulo 2) y el <a href="#1/division">inverso</a> (capítulo 1).',
  pregunta: '¿cuántos virus en fila cubren la distancia de la Tierra al Sol?',

  temas: [
    {
      id: 'negativo', t: 'Exponentes negativos', sec: 'Secciones 1 y 1.1', pag: '20 y 21', antes: [],
      meta: 'Calcular potencias con exponente 0 o negativo.',
      esencial: [
        ['Al bajar un escalón, se divide por la base.', `${m(`${e(3, 2)} = 9`)}, ${m(`${e(3, 1)} = 3`)}, ${m(`${e(3, 0)} = 1`)}, ${m(`${e(3, -1)} = ${fr(1, 3)}`)}.`],
        ['Un exponente negativo da el inverso.', m(`${e(3, -2)} = ${fr(1, e(3, 2))} = ${fr(1, 9)}`)],
        ['Si la base es una fracción, se da vuelta.', m(`${fp(3, 4, -2)} = ${fp(4, 3, 2)} = ${fr(16, 9)}`)],
        ['La base no puede ser 0.', 'El 0 no tiene inverso.'],
        ['El signo depende de la base y de si el exponente es par o impar.', m(`${e(-3, -3)} = −${fr(1, 27)}`)]
      ],
      fig: () => { const f = [['3²', '9'], ['3¹', '3'], ['3⁰', '1'], ['3⁻¹', [1, 3]], ['3⁻²', [1, 9]]]; return svg(340, 232, f.map(([a, b], i) => { const y = 24 + i * 44, X = 56 + i * 22; return T(X, y, a, 'f') + T(X + 34, y, '=') + (Array.isArray(b) ? frs(X + 62, y - 9, ...b) : T(X + 62, y, b, 'f')) + (i < 4 ? `<path class="nada" d="M${X + 84} ${y - 2}Q${X + 122} ${y + 14} ${X + 104} ${y + 34}" ${PUNTA}/>` + T(X + 134, y + 20, '÷ 3', 'izq') : ''); }).join(''), 'Escalera de potencias de 3: cada escalón se divide por 3'); },
      ejemplo: {
        t: `Calcular ${m(e(6, -2))}`,
        pasos: [
          [`${e(6, 0)} ÷ ${e(6, 2)} = ${fr(1, 36)}`, `Porque ${m(`${e(6, 0)} = 1`)} y ${m(`${e(6, 2)} = 36`)}.`],
          [`${e(6, 0)} ÷ ${e(6, 2)} = ${e(6, -2)}`, 'La regla del cociente resta los exponentes: 0 menos 2.'],
          [`${e(6, -2)} = ${fr(1, 36)}`, 'Es la misma cuenta: los dos resultados son iguales.']
        ]
      },
      cuidado: `El exponente negativo no cambia el signo del resultado. ${m(e(6, -2))} es ${fr(1, 36)}, no −36 ni −12.`,
      videos: [['escalera-de-potencias', 'Bajar la escalera de las potencias']],
      ej: [
        {
          tipo: 'num', ini: [4, 2], rnd: () => { const a = azar(2, 9); return [a, a < 6 ? azar(1, 3) : azar(1, 2)]; },
          make: (a, k) => ({
            q: `¿Cuánto es ${m(e(a, -k))}?`, r: F(1, a ** k),
            pistas: [`¿Cuánto es ${m(e(a, k))}?`, 'El exponente negativo da el inverso de ese número.'],
            err: [[a ** k, 'Esa es la potencia con exponente positivo. Falta tomar el inverso.'], [-(a ** k), 'El exponente negativo no cambia el signo: da el inverso.'], [-a * k, 'Multiplicaste la base por el exponente.']],
            por: `${m(`${e(a, -k)} = ${fr(1, e(a, k))} = ${fr(1, a ** k)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [2, 7, 2], rnd: () => { let a, b; do { a = azar(2, 7); b = azar(2, 7); } while (mcd(a, b) > 1); return [a, b, azar(1, 2)]; },
          make: (a, b, k) => ({
            q: `¿Cuánto es ${m(fp(a, b, -k))}?`, r: F(b ** k, a ** k),
            pistas: ['Con exponente negativo, la fracción se da vuelta.', `Queda ${m(k > 1 ? fp(b, a, k) : fr(b, a))}.`],
            err: [[F(a ** k, b ** k), 'Falta dar vuelta la fracción.'], [F(-(a ** k), b ** k), 'El exponente negativo no cambia el signo: da el inverso.']],
            por: `${m(`${fp(a, b, -k)} = ${fp(b, a, k)} = ${fr(b ** k, a ** k)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [5, 3], rnd: () => [azar(2, 9), azar(2, 7)],
          make: (a, k) => {
            const ok = k % 2 ? 1 : 0; return {
              q: `Sin calcular: ¿qué signo tiene ${m(e(-a, -k))}?`, ok, ops: ['Positivo', 'Negativo', 'Depende de la base'],
              pistas: [`Es el inverso de ${m(e(-a, k))}, y un inverso conserva el signo.`, `¿Hay una cantidad par o impar de factores negativos?`],
              err: [[1 - ok, `Son ${k} factores negativos: una cantidad ${ok ? 'impar' : 'par'}.`], [2, 'La base ya se conoce: es negativa.']],
              por: `${k} es ${ok ? 'impar: da negativo' : 'par: da positivo'}. El inverso tiene el mismo signo.`
            };
          }
        },
        {
          tipo: 'num', ini: [4, 3], rnd: () => { const a = azar(2, 5); return [a, azar(2, a < 4 ? 4 : 3)]; },
          make: (a, k) => ({
            q: `¿Qué exponente falta? ${m(`${a}<sup>?</sup> = ${fr(1, a ** k)}`)}`, r: -k,
            pistas: [`¿Qué potencia de ${a} da ${a ** k}?`, 'El resultado es el inverso de esa potencia.'],
            err: [[k, `Con exponente ${k} da ${a ** k}, no su inverso.`]],
            por: `${m(`${e(a, k)} = ${a ** k}`)}, y el inverso lleva el exponente opuesto.`
          })
        },
        {
          tipo: 'txt', q: `Alguien dice que ${m(e(7, 0))} tendría que dar 0, porque "no hay ningún 7 para multiplicar". ¿Cómo le explicás que da 1?`,
          modelo: `Bajando la escalera se divide por 7 en cada paso: ${m(`${e(7, 2)} = 49`)}, ${m(`${e(7, 1)} = 7`)} y, al dividir otra vez por 7, queda 1. También con la regla del cociente: ${m(`${e(7, 2)} ÷ ${e(7, 2)}`)} es 1 y sus exponentes restados dan 0.`,
          mirar: ['Usa la división por la base o la regla del cociente.', 'No alcanza con decir "es así por convención".']
        }
      ]
    },
    {
      id: 'propiedades', t: 'Propiedades', sec: 'Sección 1.2', pag: '21 a 23', antes: ['negativo'],
      meta: 'Escribir un cálculo como una sola potencia, con cualquier exponente entero.',
      esencial: [
        ['Multiplicar potencias de igual base: se suman los exponentes.', m(`${e(8, 2)} × ${e(8, -5)} = ${e(8, -3)}`)],
        ['Dividir: se restan.', `${m(`${e(8, 2)} ÷ ${e(8, -5)} = ${e(8, 7)}`)}, porque ${m('2 − (−5) = 7')}.`],
        ['Potencia de una potencia: se multiplican.', m(`(${e(8, -2)})<sup>4</sup> = ${e(8, -8)}`)],
        ['La potencia de un producto se reparte.', m(`(2 × 5)<sup>−3</sup> = ${e(2, -3)} × ${e(5, -3)}`)],
        ['Todo esto vale con bases distintas de 0.', '']
      ],
      ejemplo: {
        t: `Escribir ${m(`${e(3, 4)} × ${e(3, -7)}`)} como una sola potencia`,
        pasos: [
          [`${fr(e(3, 4), e(3, 7))}`, `Multiplicar por ${m(e(3, -7))} es dividir por ${m(e(3, 7))}.`],
          [`${fr(1, e(3, 3))}`, 'Se cancelan 4 factores. Sobran 3 abajo.'],
          [e(3, -3), `Es lo mismo que sumar los exponentes: ${m('4 + (−7) = −3')}.`]
        ]
      },
      cuidado: `Las reglas son para productos y cocientes. ${m(`${e(2, 3)} + ${e(2, 4)}`)} es ${m('8 + 16 = 24')}: no es una potencia de 2.`,
      videos: [['factores-que-sobran', '¿Qué factores sobran?']],
      ej: [
        {
          tipo: 'num', ini: [6, 5, -9], rnd: () => [azar(2, 9), azar(2, 7), -azar(3, 11)],
          make: (a, j, k) => ({
            q: `¿Qué exponente falta? ${m(`${e(a, j)} × ${e(a, k)} = ${a}<sup>?</sup>`)}`, r: j + k,
            pistas: ['En un producto de igual base, ¿qué se hace con los exponentes?', m(`${j} + (${n(k)})`)],
            err: [[j * k, 'Multiplicaste los exponentes. Eso es para la potencia de una potencia.'], [j - k, 'Restaste. En un producto se suman.']],
            por: `${m(`${j} + (${n(k)}) = ${n(j + k)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [5, 3, -4], rnd: () => [azar(2, 9), elegir(-1, 1) * azar(2, 7), -azar(2, 8)],
          make: (a, j, k) => ({
            q: `¿Qué exponente falta? ${m(`${e(a, j)} ÷ ${e(a, k)} = ${a}<sup>?</sup>`)}`, r: j - k,
            pistas: ['En un cociente de igual base se restan.', m(`${n(j)} − (${n(k)})`)],
            err: [[j + k, 'Sumaste. Restar un negativo es sumar su opuesto.'], [j * k, 'Multiplicaste los exponentes.']],
            por: `${m(`${n(j)} − (${n(k)}) = ${n(j - k)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [9, -3, 4], rnd: () => [azar(2, 9), -azar(2, 6), elegir(-1, 1) * azar(2, 5)],
          make: (a, j, k) => ({
            q: `¿Qué exponente falta? ${m(`(${e(a, j)})<sup>${n(k)}</sup> = ${a}<sup>?</sup>`)}`, r: j * k,
            pistas: ['Es una potencia de una potencia.', m(`(${n(j)}) × ${p(k)}`)],
            err: [[j + k, 'Sumaste los exponentes. Eso es para un producto.'], [-j * k, 'Revisá el signo del producto de los exponentes.']],
            por: `${m(`(${n(j)}) × ${p(k)} = ${n(j * k)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [2, 0.5, 6], rnd: () => { const [a, b] = elegir([2, .5], [8, .125], [5, .2], [10, .1], [20, .05]); return [a, b, azar(4, 9)]; },
          make: (a, b, k) => ({
            q: `Calculá sin hacer cada potencia: ${m(`${pot(a, k)} × ${pot(b, k)}`)}`, r: 1,
            pistas: ['Los exponentes son iguales: juntá las bases en un solo producto.', `¿Cuánto es ${m(`${a} × ${n(b)}`)}?`],
            err: [[k, 'El exponente no es el resultado: falta calcular la base.'], [0, `Mirá otra vez el producto de las bases.`]],
            por: `${m(`(${a} × ${n(b)})<sup>${k}</sup> = 1<sup>${k}</sup> = 1`)}.`
          })
        },
        {
          tipo: 'op', ini: [4, 5], rnd: () => [azar(2, 9), azar(2, 8)],
          make: (a, k) => ({
            q: `¿Cuánto da ${m(`${e(a, k)} × ${e(a, -k)}`)}?`, ok: 1, ops: ['0', '1', e(a, 2 * k)],
            pistas: ['Sumá los exponentes.', `¿Cuánto vale ${m(e(a, 0))}?`],
            err: [[0, 'El exponente queda 0, pero la potencia no da 0.'], [2, 'Los exponentes son opuestos: suman 0.']],
            por: `${m(`${e(a, 0)} = 1`)}: son inversos.`
          })
        },
        {
          tipo: 'txt', q: `Alguien escribe ${m(`${e(3, 2)} × ${e(4, 2)} = ${e(12, 4)}`)}. ¿Qué propiedades mezcló? ¿Cuál es el resultado?`,
          modelo: `Las bases son distintas y los exponentes, iguales: se multiplican las bases y el exponente queda. Da ${m(`${e(12, 2)} = 144`)}. Sumar los exponentes vale cuando la base es la misma.`,
          mirar: [`Llega a ${m(e(12, 2))}.`, 'Dice cuándo se suman los exponentes.']
        }
      ]
    },
    {
      id: 'cientifica', t: 'Notación científica', sec: 'Secciones 2 y 2.1', pag: '23 y 24', antes: [],
      meta: 'Escribir y comparar números muy grandes y muy chicos.',
      esencial: [
        ['Un número entre 1 y 10, por una potencia de 10.', `${m(ci(3.6, 7))} sí. ${m(ci(36, 6))}, no: 36 se pasa de 10.`],
        ['Correr la coma un lugar es multiplicar o dividir por 10.', `${m(`52.000 = ${ci(5.2, 4)}`)}: la coma se corrió 4 lugares.`],
        ['Los números menores que 1 llevan exponente negativo.', m(`0,0052 = ${ci(5.2, -3)}`)],
        ['Para comparar, mirá primero el exponente.', `${m(`${ci(2, 5)} > ${ci(9, 4)}`)}. Si son iguales, compará los primeros factores.`]
      ],
      ejemplo: {
        t: `Escribir 0,000083 en notación científica`,
        pasos: [
          ['8,3', 'El primer factor tiene que estar entre 1 y 10.'],
          ['5 lugares', 'Es lo que se corre la coma, de 0,000083 a 8,3.'],
          [ci(8.3, -5), 'El número es menor que 1: el exponente es negativo.'],
          [`8,3 ÷ 100.000 = 0,000083`, 'Comprobamos.']
        ]
      },
      cuidado: 'No cuentes ceros: contá lugares que se corre la coma. En 0,0052 hay dos ceros después de la coma, pero son 3 lugares.',
      videos: [['correr-la-coma', 'Correr la coma'], ['franjas-de-potencias', 'Cada exponente, su franja']],
      ej: [
        {
          tipo: 'num', ini: [4.7, 6], rnd: () => [pf(), azar(3, 8)],
          make: (a, k) => ({
            q: `¿Qué exponente falta? ${m(`${dec(a, k)} = ${n(a)} × 10<sup>?</sup>`)}`, r: k,
            pistas: [`¿Dónde está la coma en ${n(a)}?`, 'Contá cuántos lugares se corrió.'],
            err: [[k - 1, 'Contaste los ceros. Contá los lugares que se corre la coma.'], [-k, 'El número es mayor que 1: el exponente es positivo.']],
            por: `La coma se corre ${k} lugares: ${m(ci(a, k))}.`
          })
        },
        {
          tipo: 'num', ini: [6.1, -4], rnd: () => [pf(), -azar(2, 7)],
          make: (a, k) => ({
            q: `¿Qué exponente falta? ${m(`${dec(a, k)} = ${n(a)} × 10<sup>?</sup>`)}`, r: k,
            pistas: ['¿El número es mayor o menor que 1?', `Contá los lugares que se corre la coma hasta ${n(a)}.`],
            err: [[-k, 'El número es menor que 1: el exponente es negativo.'], [k + 1, 'Contaste los ceros después de la coma. Falta un lugar.']],
            por: `La coma se corre ${-k} lugares y el número es menor que 1: ${m(ci(a, k))}.`
          })
        },
        {
          tipo: 'op', ini: [4.3, 5], rnd: () => [pf(), azar(3, 9)],
          make: (a, k) => ({
            q: '¿Cuál está en notación científica?', ok: 2, ops: [m(ci(+(a * 10).toFixed(1), k - 1)), m(ci(+(a / 10).toFixed(2), k + 1)), m(ci(a, k))],
            pistas: ['Los tres nombran el mismo número.', '¿Qué primer factor está entre 1 y 10?'],
            err: [[0, `${n(+(a * 10).toFixed(1))} es mayor que 10.`], [1, `${n(+(a / 10).toFixed(2))} es menor que 1.`]],
            por: `${n(a)} está entre 1 y 10.`
          })
        },
        {
          tipo: 'op', ini: [8.9, -6, 1.3, -5], rnd: () => { const k = azar(-7, 7) || 2; return [azar(61, 98) / 10, k, azar(11, 45) / 10, k + 1]; },
          make: (a, k, b, j) => ({
            q: '¿Cuál es mayor?', ok: 1, ops: [m(ci(a, k)), m(ci(b, j)), 'Son iguales'],
            pistas: ['¿Qué se compara primero?', `¿Cuál es mayor, ${n(k)} o ${n(j)}?`],
            err: [[0, 'Su primer factor es mayor, pero manda el exponente.'], [2, 'Tienen exponentes distintos: están en franjas distintas.']],
            por: `${m(`${n(j)} > ${n(k)}`)}, y manda el exponente.`
          })
        },
        {
          tipo: 'txt', q: `¿Por qué ${m(ci(9.99, 3))} es menor que ${m(ci(1, 4))}, si 9,99 es casi diez veces 1?`,
          modelo: `${m(ci(9.99, 3))} es 9.990 y ${m(ci(1, 4))} es 10.000. El primer factor es siempre menor que 10, así que el de exponente 3 no llega nunca a ${m(d(4))}, donde empieza la franja siguiente.`,
          mirar: ['Usa que el primer factor es menor que 10.', 'Compara con la potencia de 10 siguiente.']
        }
      ]
    },
    {
      id: 'operar', t: 'Multiplicar y dividir', sec: 'Sección 2.2', pag: '24 y 25', antes: ['propiedades'],
      meta: 'Hacer cuentas en notación científica y acomodar el resultado.',
      esencial: [
        ['Los primeros factores por un lado, las potencias de 10 por el otro.', ''],
        ['Al multiplicar se suman los exponentes; al dividir se restan.', ''],
        ['Si el primer factor se pasa de 10, se acomoda.', m(`24 × ${d(5)} = ${ci(2.4, 6)}`)],
        ['Si queda menor que 1, también.', m(`0,4 × ${d(5)} = ${ci(4, 4)}`)]
      ],
      ejemplo: {
        t: `Calcular ${m(`(${ci(4, 6)}) × (${ci(3, -2)})`)}`,
        pasos: [
          [`(4 × 3) × (${d(6)} × ${d(-2)})`, 'Reordenamos los factores.'],
          [`12 × ${d(4)}`, `Sumamos los exponentes: ${m('6 + (−2) = 4')}.`],
          [`1,2 × 10 × ${d(4)}`, '12 no está entre 1 y 10: lo escribimos como 1,2 por 10.'],
          [ci(1.2, 5), 'Juntamos las potencias de 10.']
        ]
      },
      cuidado: 'Al acomodar, si el primer factor se achica diez veces, el exponente sube 1. Uno baja y el otro sube.',
      videos: [['acomodar-el-resultado', 'Acomodar el resultado']],
      ej: [
        {
          tipo: 'num', ini: [2, 7, 4, -3], rnd: () => { const a = azar(2, 4), b = azar(2, Math.floor(9 / a)); return [a, azar(3, 9), b, -azar(2, 8)]; },
          make: (a, j, b, k) => ({
            q: `¿Qué exponente falta? ${m(`(${ci(a, j)}) × (${ci(b, k)}) = ${a * b} × 10<sup>?</sup>`)}`, r: j + k,
            pistas: ['¿Qué se hace con los exponentes en un producto?', m(`${j} + (${n(k)})`)],
            err: [[j * k, 'Multiplicaste los exponentes.'], [j - k, 'Restaste. En un producto se suman.']],
            por: `${m(`${j} + (${n(k)}) = ${n(j + k)}`)}, y ${a * b} ya está entre 1 y 10.`
          })
        },
        {
          tipo: 'num', ini: [5, 4, 9, -7], rnd: () => { let a, b; do { a = azar(3, 9); b = azar(3, 9); } while (a * b < 11 || a * b % 10 === 0); return [a, azar(2, 8), b, -azar(2, 9)]; },
          make: (a, j, b, k) => ({
            q: `¿Qué exponente falta? ${m(`(${ci(a, j)}) × (${ci(b, k)}) = ${n(a * b / 10)} × 10<sup>?</sup>`)}`, r: j + k + 1,
            pistas: [`${m(`${a} × ${b} = ${a * b}`)}. ¿Qué se hizo para que quede ${n(a * b / 10)}?`, `${m(`${a * b} = ${n(a * b / 10)} × 10`)}: hay un factor 10 más.`],
            err: [[j + k, `Ese exponente va con ${a * b}. Al acomodar, sube 1.`], [j + k - 1, 'El primer factor se achicó: el exponente tiene que subir.']],
            por: `${m(`${a * b} × ${d(j + k)} = ${ci(a * b / 10, j + k + 1)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [9, 4, 3, -5], rnd: () => { const b = azar(2, 4), c = azar(2, Math.floor(9 / b)); return [b * c, azar(2, 8), b, -azar(2, 8)]; },
          make: (a, j, b, k) => ({
            q: `¿Qué exponente falta? ${m(`(${ci(a, j)}) ÷ (${ci(b, k)}) = ${a / b} × 10<sup>?</sup>`)}`, r: j - k,
            pistas: ['¿Qué se hace con los exponentes en un cociente?', m(`${j} − (${n(k)})`)],
            err: [[j + k, 'Sumaste. En un cociente se restan, y restar un negativo es sumar su opuesto.'], [k - j, 'Restaste al revés.']],
            por: `${m(`${j} − (${n(k)}) = ${n(j - k)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [35, 6], rnd: () => { let a; do a = azar(12, 95); while (a % 10 === 0); return [a, azar(-7, 7) || 3]; },
          make: (a, k) => ({
            q: `Una cuenta dio ${m(`${a} × ${d(k)}`)}. ¿Cómo queda en notación científica?`, ok: 0, ops: [m(ci(a / 10, k + 1)), m(ci(a / 10, k - 1)), m(ci(a / 10, k))],
            pistas: [m(`${a} = ${n(a / 10)} × 10`), 'Ese 10 se junta con la otra potencia.'],
            err: [[1, 'El primer factor bajó: el exponente tiene que subir.'], [2, 'Cambió el número: falta el factor 10 que sacaste.']],
            por: `${m(`${n(a / 10)} × 10 × ${d(k)} = ${ci(a / 10, k + 1)}`)}.`
          })
        },
        {
          tipo: 'txt', q: `Alguien calcula ${m(`(${ci(5, 3)}) × (${ci(6, 4)})`)} y contesta ${m(ci(3, 7))}. ¿Dónde está el error?`,
          modelo: `${m('5 × 6 = 30')} y los exponentes suman 7, así que da ${m(`30 × ${d(7)}`)}. Al escribir 3 en lugar de 30, falta multiplicar por 10: es ${m(ci(3, 8))}.`,
          mirar: ['Encuentra el factor 10 que se perdió.', `Llega a ${m(ci(3, 8))}.`]
        }
      ]
    },
    {
      id: 'ordenes', t: 'Órdenes de magnitud y sumas', sec: 'Sección 3', pag: '26 y 27', antes: ['operar'],
      meta: 'Estimar antes de calcular y sumar en notación científica.',
      esencial: [
        ['El orden de magnitud es la potencia de 10.', `${m(`${ci(6.2, 5)}`)} es del orden de ${m(d(5))}.`],
        ['Sirve para estimar.', `¿Cuántas veces entra ${m(d(2))} en ${m(d(5))}? Unas ${m(`${d(3)} = 1.000`)}.`],
        ['Para sumar, primero la misma potencia de 10.', 'Los exponentes no se suman.'],
        ['Después se suman los primeros factores.', m(`50 × ${d(3)} + 2 × ${d(3)} = 52 × ${d(3)}`)]
      ],
      ejemplo: {
        t: `Calcular ${m(`${ci(7, 6)} + ${ci(5, 5)}`)}`,
        pasos: [
          [`${ci(7, 6)} = 70 × ${d(5)}`, 'Llevamos todo a la misma potencia de 10.'],
          [`70 × ${d(5)} + 5 × ${d(5)}`, '70 veces y 5 veces lo mismo.'],
          [`75 × ${d(5)}`, 'Sumamos los primeros factores.'],
          [ci(7.5, 6), 'Acomodamos.']
        ]
      },
      cuidado: `${m(`${ci(7, 6)} + ${ci(5, 5)}`)} no es ${m(`12 × ${d(11)}`)}. Son 7.000.000 más 500.000.`,
      videos: [['ordenes-de-magnitud', 'Del virus al Sol']],
      ej: [
        {
          tipo: 'num', ini: [3, 6, 8], rnd: () => [azar(1, 8), azar(4, 9), azar(1, 9)],
          make: (a, k, b) => ({
            q: `¿Qué número falta? ${m(`${ci(a, k)} + ${ci(b, k - 1)} = ? × ${d(k)}`)}`, r: a + b / 10,
            pistas: [`¿Cómo se escribe ${m(ci(b, k - 1))} con ${m(d(k))}?`, `Es ${m(ci(b / 10, k))}.`],
            err: [[a + b, 'Sumaste sin llevarlos a la misma potencia de 10.'], [10 * a + b, `Ese va con ${m(d(k - 1))}. Falta acomodar.`]],
            por: `${m(`${ci(a, k)} + ${ci(b / 10, k)} = ${ci(a + b / 10, k)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [2, 7, 4, 3], rnd: () => { const j = azar(5, 10); return [azar(2, 9), j, azar(2, 9), azar(1, j - 2)]; },
          make: (a, j, b, k) => ({
            q: `Estimá con órdenes de magnitud: ¿cuántas veces entra ${m(d(k))} en ${m(d(j))}? Escribí el exponente: ${m('10<sup>?</sup>')} veces.`, r: j - k,
            pistas: ['Es una división.', m(`${d(j)} ÷ ${d(k)}`)],
            err: [[j + k, 'Sumaste los exponentes. En una división se restan.']],
            por: `${m(`${j} − ${k} = ${j - k}`)}.`
          })
        },
        {
          tipo: 'op', ini: [6, 3, 8], rnd: () => { const k = azar(3, 6); return [azar(2, 9), k, k + azar(5, 7)]; },
          make: (a, k, j) => ({
            q: `A una distancia de ${m(ci(a, j))} m se le suman ${m(d(k))} m. ¿Qué pasa con el resultado?`, ok: 2, ops: ['Cambia de orden de magnitud', 'Se duplica', 'Casi no cambia'],
            pistas: ['Escribilos con todas sus cifras, uno debajo del otro.', `¿Cuántas veces más grande es ${m(d(j))} que ${m(d(k))}?`],
            err: [[0, 'El segundo es demasiado chico para eso.'], [1, 'Para duplicarse habría que sumar otro tanto igual.']],
            por: `${m(d(k))} es ${n(10 ** (j - k))} veces más chico que ${m(d(j))}.`
          })
        },
        {
          tipo: 'num', ini: [5, 3, 2], rnd: () => { const b = azar(2, 4); return [azar(2, 9), azar(2, 5), b]; },
          make: (a, k, b) => ({
            q: `Una fábrica hace ${m(ci(a, k))} tornillos por hora. ¿Cuántos hace en ${b * 10} horas? Escribí el número común, sin potencias.`, r: a * b * 10 ** (k + 1),
            pistas: [`${m(`${b * 10} = ${ci(b, 1)}`)}.`, `${m(`${a} × ${b} = ${a * b}`)} y los exponentes suman ${k + 1}.`],
            err: [[a * b * 10 ** k, 'Falta un factor 10: es el de las decenas de horas.'], [a * 10 ** k + b * 10, 'Sumaste. Son tantas horas de esa cantidad: se multiplica.']],
            por: `${m(`${a * b} × ${d(k + 1)} = ${n(a * b * 10 ** (k + 1))}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Una noticia dice que en un estadio entraron "unas 10⁸ personas". Sin buscar el dato, ¿cómo sabés que está mal? ¿Qué orden de magnitud esperarías?',
          modelo: '10⁸ son cien millones: más que toda la población de la Argentina. En un estadio grande entran decenas de miles de personas, así que el orden es 10⁴.',
          mirar: ['Traduce 10⁸ a un número con palabras.', 'Lo compara con una cantidad conocida.']
        }
      ]
    }
  ],

  diag: [
    { t: 'negativo', q: `¿Cuánto es ${m(e(2, -3))}?`, ok: 1, ops: ['−8', fr(1, 8), '−6'], err: { 0: 'El exponente negativo no cambia el signo: da el inverso.', 2: 'Multiplicaste la base por el exponente.' } },
    { t: 'negativo', q: `¿Cuánto es ${m(fp(1, 6, -1))}?`, ok: 2, ops: [fr(1, 6), `−${fr(1, 6)}`, '6'], err: { 0: 'Falta dar vuelta la fracción.', 1: 'El exponente negativo no cambia el signo: da el inverso.' } },
    { t: 'cientifica', q: '¿Cómo se escribe 0,0009 en notación científica?', ok: 0, ops: [m(ci(9, -4)), m(ci(9, -3)), m(ci(9, 4))], err: { 1: 'Contaste los ceros después de la coma. La coma se corre 4 lugares.', 2: 'El número es menor que 1: el exponente es negativo.' } },
    { t: 'cientifica', q: '¿Cuál es mayor?', ok: 1, ops: [m(ci(8, 5)), m(ci(1.2, 6)), m(ci(9.9, 4))], err: { 0: 'Manda el exponente: 6 es mayor que 5.', 2: 'Tiene el primer factor más grande, pero el menor exponente.' } },
    { t: 'propiedades', q: `¿Cuánto es ${m(`${e(5, 3)} × ${e(5, -5)}`)}?`, ok: 2, ops: [m(e(5, -15)), m(e(5, 8)), m(e(5, -2))], err: { 0: 'Multiplicaste los exponentes. En un producto se suman.', 1: 'Restaste los exponentes.' } },
    { t: 'propiedades', q: `¿Cuánto es ${m(`(${e(7, -3)})<sup>2</sup>`)}?`, ok: 0, ops: [m(e(7, -6)), m(e(7, -1)), m(e(7, 9))], err: { 1: 'Sumaste. En una potencia de una potencia se multiplican.', 2: 'El exponente 2 repite dos veces el factor: se suma −3 dos veces.' } },
    { t: 'operar', q: `¿Cuánto es ${m(`(${ci(5, 3)}) × (${ci(4, 2)})`)}?`, ok: 1, ops: [m(ci(2, 5)), m(ci(2, 6)), m(ci(9, 5))], err: { 0: 'Da 20 × 10⁵. Al acomodar 20, el exponente sube.', 2: 'Los primeros factores se multiplican, no se suman.' } },
    { t: 'operar', q: `¿Cuánto es ${m(`(${ci(6, 2)}) ÷ (${ci(3, -4)})`)}?`, ok: 0, ops: [m(ci(2, 6)), m(ci(2, -2)), m(ci(3, 6))], err: { 1: 'Sumaste los exponentes. Se restan: 2 − (−4).', 2: 'Los primeros factores se dividen, no se restan.' } },
    { t: 'ordenes', q: `¿Cuánto es ${m(`${ci(6, 4)} + ${ci(3, 3)}`)}?`, ok: 2, ops: [m(ci(9, 7)), m(ci(9, 4)), m(ci(6.3, 4))], err: { 0: 'Los exponentes no se suman en una suma.', 1: 'Primero hay que llevarlos a la misma potencia: son 60.000 y 3.000.' } },
    { t: 'ordenes', q: `¿Cuántas veces, más o menos, entra ${m(d(-3))} en ${m(d(2))}?`, ok: 1, ops: ['10', m(d(5)), m(d(-5))], err: { 0: 'Hay que dividir: 2 − (−3) es 5.', 2: 'Algo chico entra muchas veces en algo grande: el exponente es positivo.' } }
  ],

  examen: [
    {
      temas: ['negativo'], q: ['', [`Calculá ${m(e(9, -2))}, ${m(fp(3, 5, -3))} y ${m(e(-2, -5))}.`, `¿Por qué ${m(e(9, -2))} no puede ser −81?`]],
      res: [`<b>a)</b> ${m(`${e(9, -2)} = ${fr(1, 81)}`)}; ${m(`${fp(3, 5, -3)} = ${fr(125, 27)}`)}; ${m(`${e(-2, -5)} = −${fr(1, 32)}`)}.`, `<b>b)</b> Porque ${m(`${e(9, 0)} ÷ ${e(9, 2)}`)} es ${m(`1 ÷ 81`)}, y por la regla del cociente es ${m(e(9, -2))}. Da el inverso, que es positivo.`],
      si: 'Explica b con la escalera o con la regla del cociente.', no: 'Escribir resultados negativos por el exponente.'
    },
    {
      temas: ['propiedades'], q: ['Escribí como una sola potencia y nombrá la propiedad.', [m(`${e(6, -4)} × ${e(6, 9)}`), m(`${e(6, 2)} ÷ ${e(6, 5)}`), m(`(${e(6, -3)})<sup>−2</sup>`)]],
      res: [`<b>a)</b> ${m(e(6, 5))}: producto de igual base.`, `<b>b)</b> ${m(e(6, -3))}: cociente de igual base.`, `<b>c)</b> ${m(e(6, 6))}: potencia de una potencia.`],
      si: 'Elige la operación correcta con los exponentes en cada caso.', no: 'Multiplicar los exponentes en a.'
    },
    {
      temas: ['cientifica'], q: ['', ['Escribí en notación científica 7.040.000 y 0,00031.', `Ordená de menor a mayor ${m(ci(4, -3))}, ${m(ci(7, -4))} y 0,05.`]],
      res: [`<b>a)</b> ${m(ci(7.04, 6))} y ${m(ci(3.1, -4))}.`, `<b>b)</b> ${m(`${ci(7, -4)} < ${ci(4, -3)} < 0,05`)}, porque ${m(`0,05 = ${ci(5, -2)}`)}.`],
      si: 'Compara primero los exponentes.', no: 'Ordenar por el primer factor.'
    },
    {
      temas: ['operar'], q: ['Calculá y dejá el resultado en notación científica.', [m(`(${ci(8, -6)}) × (${ci(7, 2)})`), m(`(${ci(3, 4)}) ÷ (${ci(6, -3)})`)]],
      res: [`<b>a)</b> ${m(`56 × ${d(-4)} = ${ci(5.6, -3)}`)}.`, `<b>b)</b> ${m(`0,5 × ${d(7)} = ${ci(5, 6)}`)}.`],
      si: 'Acomoda el resultado y ajusta el exponente para el lado correcto.', no: `Dejar ${m(`56 × ${d(-4)}`)} como respuesta final.`
    },
    {
      temas: ['ordenes'], q: ['', [`Calculá ${m(`${ci(8.5, 7)} + ${ci(4, 6)}`)}.`, 'Alguien contestó 12,5 × 10¹³. ¿Qué hizo mal?']],
      res: [`<b>a)</b> ${m(`85 × ${d(6)} + 4 × ${d(6)} = 89 × ${d(6)}`)}, que es ${m(ci(8.9, 7))}.`, '<b>b)</b> Sumó los primeros factores sin llevarlos a la misma potencia y además sumó los exponentes, que es la regla del producto.'],
      si: 'Lleva los dos a la misma potencia de 10 antes de sumar.', no: 'Dar el resultado sin explicar el error de b.'
    },
    {
      temas: ['operar', 'ordenes'], q: [`Un hilo de araña tiene ${m(ci(4, -6))} m de grosor.`, ['Estimá, con órdenes de magnitud, cuántos hilos juntos hacen 1 cm.', 'Calculalo exactamente.']],
      res: [`<b>a)</b> ${m(`1 cm = ${d(-2)}`)} m, y ${m(`${d(-2)} ÷ ${d(-6)} = ${d(4)}`)}: miles, cerca de diez mil.`, `<b>b)</b> ${m(`(${ci(1, -2)}) ÷ (${ci(4, -6)}) = 0,25 × ${d(4)}`)}: son 2.500 hilos.`],
      si: 'Pasa 1 cm a metros y compara la estimación con el cálculo.', no: 'Multiplicar en lugar de dividir.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[2].resumen = {
  negativo: [
    ['Bajar la escalera', 'Cada vez que el exponente baja 1, el resultado se divide por la base.', '{3^2 = 9}, {3^1 = 3}, {3^0 = 1}, {3^{−1} = [1/3]}, {3^{−2} = [1/9]}.', '{a^0 = 1}, con {a} distinto de 0', ''],
    ['Exponente negativo', 'Da el inverso de la potencia con exponente positivo.', '{6^{−2} = 1 ÷ 6^2 = [1/36]}', '{a^{−n} = 1 ÷ a^n}, con {a} distinto de 0', 'No cambia el signo: {6^{−2}} es positivo.'],
    ['Si la base es una fracción', 'Se da vuelta la fracción y el exponente pasa a positivo.', '{([3/4])^{−2} = ([4/3])^2 = [16/9]}', '{([a/b])^{−n} = ([b/a])^n}', '']
  ],
  propiedades: [
    ['Multiplicar con la misma base', 'Se deja la base y se suman los exponentes.', '{3^4 × 3^{−7} = 3^{−3}}', '{a^m × a^n = a^{m + n}}', ''],
    ['Dividir con la misma base', 'Se deja la base y se restan los exponentes.', '{8^2 ÷ 8^{−5} = 8^7}, porque {2 − (−5) = 7}.', '{a^m ÷ a^n = a^{m − n}}', ''],
    ['Potencia de una potencia', 'Se multiplican los exponentes.', '{(8^{−2})^4 = 8^{−8}}', '{(a^m)^n = a^{m × n}}', ''],
    ['Potencia de un producto', 'El exponente va a cada factor.', '{(2 × 5)^{−3} = 2^{−3} × 5^{−3}}', '{(a × b)^n = a^n × b^n}', 'Con una suma no vale: {(2 + 5)^2 = 49} y {2^2 + 5^2 = 29}.']
  ],
  cientifica: [
    ['Escribir en notación científica', 'Corré la coma hasta que quede un número entre 1 y 10. La cantidad de lugares es el exponente.', '{52.000 = 5,2 × 10^4}<br>{0,0052 = 5,2 × 10^{−3}}', '{a × 10^n}, con {1 ≤ a < 10} y {n} entero', 'Exponente positivo si el número es grande; negativo si es menor que 1.'],
    ['Comparar', 'Gana el que tiene el exponente mayor. Si son iguales, compará los primeros factores.', '{2 × 10^5 > 9 × 10^4}', '', 'Vale para números positivos.']
  ],
  operar: [
    ['Multiplicar', 'Multiplicá los primeros factores y sumá los exponentes.', '{(2 × 10^5) × (3 × 10^{−2}) = 6 × 10^3}', '{(a × 10^m) × (b × 10^n) = a × b × 10^{m + n}}', ''],
    ['Dividir', 'Dividí los primeros factores y restá los exponentes.', '{(8 × 10^3) ÷ (4 × 10^{−1}) = 2 × 10^4}', '{(a × 10^m) ÷ (b × 10^n) = [a/b] × 10^{m − n}}', ''],
    ['Acomodar el resultado', 'Si el primer factor no quedó entre 1 y 10, corré la coma. Si baja, el exponente sube. Si sube, el exponente baja.', '{12 × 10^4 = 1,2 × 10^5}<br>{0,4 × 10^5 = 4 × 10^4}', '', '']
  ],
  ordenes: [
    ['Orden de magnitud', 'Es la potencia de 10 del número en notación científica. Dice el tamaño, sin detalles.', '{6,2 × 10^5} es del orden de {10^5}: cientos de miles.', '', 'Sirve para estimar y para darse cuenta de un error grande.'],
    ['Sumar', 'Primero escribí los dos números con la misma potencia de 10. Después sumá los primeros factores.', '{7 × 10^6 = 70 × 10^5}<br>{70 × 10^5 + 5 × 10^5 = 75 × 10^5}<br>{75 × 10^5 = 7,5 × 10^6}', '{a × 10^n + b × 10^n = (a + b) × 10^n}', 'Los exponentes no se suman.']
  ]
};
CAPS[2].figs = { negativo: 0 };
