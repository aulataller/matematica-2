// Capítulo 5
CAPS[5] = (() => {
const q = a => pot(a, 2);
const co = (a, l = x) => a === 1 ? l : a === -1 ? `−${l}` : `${n(a)}${l}`;                  // 3x, x, −x
const lin = (a, b) => `${co(a)}${b ? mas(b) : ''}`;                                          // 3x − 2
const nz = (a, b) => { let v; do v = azar(a, b); while (!v); return v; };
return {
  num: 5, titulo: 'Expresiones, ecuaciones e inecuaciones', corto: 'expresiones, ecuaciones e inecuaciones', neg: true,
  mapa: [['cuadrados', 'restos'], ['soluciones'], ['cero', 'inecuaciones']],
  fuera: 'Quedan en el libro las pruebas con letras sobre pares e impares (sección 2.1, páginas 61 y 62) y qué pasa al multiplicar por una expresión (sección 3.5, página 65).',
  previo: 'Este capítulo usa la <a href="#1/desigualdad">desigualdad por un negativo</a> y el <a href="#1/division">inverso</a> (capítulo 1), y las ecuaciones de Matemática 1 (capítulo 6).',
  pregunta: 'dos compañeros resuelven la misma ecuación y a uno se le pierde una solución. ¿Dónde?',

  temas: [
    {
      id: 'cuadrados', t: 'Cuadrado de una suma y factor común', sec: 'Sección 1', pag: '58 y 59', antes: [],
      meta: 'Desarrollar el cuadrado de una suma o de una resta, y sacar factor común.',
      esencial: [
        ['Desde este capítulo, el por entre números es un punto.', `${m('4 · 5')} es cuatro por cinco. Con letras no se escribe nada: ${m(`4${x}`)}.`],
        ['El cuadrado de una suma tiene tres partes.', m(`(${A} + ${B})<sup>2</sup> = ${q(A)} + 2${A}${B} + ${q(B)}`)],
        ['El término del medio son dos rectángulos.', 'Los dos van siempre en el resultado.'],
        ['En una resta, cambia el signo del medio.', m(`(${A} − ${B})<sup>2</sup> = ${q(A)} − 2${A}${B} + ${q(B)}`)],
        ['Factor común es distribuir al revés.', m(`8${x} − 12 = 4(2${x} − 3)`)]
      ],
      fig: () => { const u = 92, v = 46, X = 96, Y = 8; return svg(340, 170, R(X, Y, u, u, 'b') + R(X + u, Y, v, u, 'g') + R(X, Y + u, u, v, 'g') + R(X + u, Y + u, v, v, 'b') + T(X + u / 2, Y + u / 2 + 5, 'x²', 'f') + T(X + u + v / 2, Y + u / 2 + 5, '5x', 'f') + T(X + u / 2, Y + u + v / 2 + 5, '5x', 'f') + T(X + u + v / 2, Y + u + v / 2 + 5, 25, 'f') + T(X + u / 2, Y + u + v + 17, 'x') + T(X + u + v / 2, Y + u + v + 17, 5) + T(X - 12, Y + u / 2 + 5, 'x') + T(X - 12, Y + u + v / 2 + 5, 5), 'Un cuadrado de lado x más 5 partido en x al cuadrado, dos rectángulos de 5x y un cuadrado de 25'); },
      ejemplo: {
        t: `Desarrollar ${m(`(${x} + 5)<sup>2</sup>`)} y ${m(`(${x} − 5)<sup>2</sup>`)}`,
        pasos: [
          [`(${x} + 5)(${x} + 5)`, 'Elevar al cuadrado es multiplicar por sí mismo.'],
          [`${q(x)} + 5${x} + 5${x} + 25`, 'Cada parte de un factor multiplica a cada parte del otro.'],
          [`${q(x)} + 10${x} + 25`, 'Juntamos los dos términos iguales.'],
          [`${q(x)} − 10${x} + 25`, 'En la resta, 5 se cambia por −5. El 25 queda positivo.']
        ]
      },
      cuidado: `${m(`(${x} + 5)<sup>2</sup>`)} no es ${m(`${q(x)} + 25`)}. Probá con 1: 36 no es 26.`,
      videos: [['dos-rectangulos', 'El cuadrado de una suma']],
      ej: [
        {
          tipo: 'num', ini: [7], rnd: () => [azar(2, 12)],
          make: a => ({
            q: `¿Qué número falta? ${m(`(${x} + ${a})<sup>2</sup> = ${q(x)} + ?${x} + ${a * a}`)}`, r: 2 * a,
            pistas: ['¿Cuántos rectángulos hay en el dibujo?', `Son dos, de ${a} por ${x}.`],
            err: [[a, 'Contaste un solo rectángulo. Son dos.'], [a * a, 'Ese es el cuadrado chico. Falta la parte del medio.']],
            por: `${m(`${a}${x} + ${a}${x} = ${2 * a}${x}`)}.`
          })
        },
        {
          tipo: 'op', ini: [6], rnd: () => [azar(3, 11)],
          make: a => ({
            q: `¿Cuánto es ${m(`(${x} − ${a})<sup>2</sup>`)}?`, ok: 2, ops: [m(`${q(x)} − ${a * a}`), m(`${q(x)} − ${2 * a}${x} − ${a * a}`), m(`${q(x)} − ${2 * a}${x} + ${a * a}`)],
            pistas: ['Multiplicá el paréntesis por sí mismo.', `¿Cuánto es ${m(`(−${a}) · (−${a})`)}?`],
            err: [[0, 'Falta el término del medio.'], [1, `El último sale de ${m(`(−${a}) · (−${a})`)}, que es positivo.`]],
            por: `Dos veces −${a}${x}, y ${m(`(−${a}) · (−${a}) = ${a * a}`)}.`
          })
        },
        {
          tipo: 'num', ini: [30, 1], rnd: () => [azar(3, 9) * 10, elegir(-2, -1, 1, 2)],
          make: (a, b) => ({
            q: `Calculá ${m(q(a + b))} sin calculadora. Pensalo como ${m(`(${a}${mas(b)})<sup>2</sup>`)}.`, r: (a + b) ** 2,
            pistas: [`Las partes son ${m(q(a))}, el doble de ${m(`${a} · ${abs(b)}`)} y ${m(q(Math.abs(b)))}.`, `${m(`${n(a * a)}${mas(2 * a * b)} + ${b * b}`)}`],
            err: [[a * a + b * b, 'Falta el término del medio, que va dos veces.'], [a * a + a * b + b * b, 'El término del medio va dos veces.']],
            por: `${m(`${n(a * a)}${mas(2 * a * b)} + ${b * b} = ${n((a + b) ** 2)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [3, 4, 5], rnd: () => { let a, b; do { a = azar(2, 7); b = azar(2, 9); } while (mcd(a, b) > 1 || a === b); return [azar(2, 6), a, b]; },
          make: (k, a, b) => ({
            q: `Sacá factor común en ${m(`${k * a}${x} − ${k * b}`)}.`, ok: 0, ops: [m(`${k}(${a}${x} − ${b})`), m(`${k}(${a}${x} − ${k * b})`), m(`${k}${x}(${a} − ${b})`)],
            pistas: [`¿Por qué número se pueden dividir ${k * a} y ${k * b}?`, 'Distribuí cada opción y compará.'],
            err: [[1, `Al distribuir, el segundo término da ${k * k * b}.`], [2, `El segundo término no tiene ${x}.`]],
            por: `${m(`${k} · ${a} = ${k * a}`)} y ${m(`${k} · ${b} = ${k * b}`)}.`
          })
        },
        {
          tipo: 'txt', q: `Alguien escribe ${m(`(${x} + 8)<sup>2</sup> = ${q(x)} + 64`)}. Mostrale con un número y con un dibujo qué se olvidó.`,
          modelo: `Con ${x} igual a 1: ${m(`${q(9)} = 81`)}, y ${m('1 + 64 = 65')}. No dan lo mismo. En el cuadrado de lado ${x} + 8, además de los dos cuadrados hay dos rectángulos de 8 por ${x}: faltan ${m(`16${x}`)}.`,
          mirar: ['Prueba con un número.', 'Encuentra los dos rectángulos.']
        }
      ]
    },
    {
      id: 'restos', t: 'Restos y paridad', sec: 'Sección 2', pag: '59 a 62', antes: [],
      meta: 'Dividir enteros, también negativos, y reconocer pares e impares con letras.',
      esencial: [
        ['En una división entera, el resto nunca es negativo.', 'Va desde 0 hasta uno menos que el divisor.'],
        ['Buscá el múltiplo que está justo a la izquierda.', `Para −14 y 4: el múltiplo es −16. ${m('−14 = (−4) · 4 + 2')}.`],
        ['Un par es el doble de un entero; un impar, uno más.', `${m('2<i>k</i>')} y ${m('2<i>k</i> + 1')}.`],
        ['Los negativos también son pares o impares.', `${m('−9 = 2 · (−5) + 1')}: es impar.`]
      ],
      fig: () => recta({ a: -20, b: 0, puntos: [-16, -14, -12], arcos: [[-16, -14, '+ 2']], rot: 'Desde −16, dos pasos a la derecha llegan a −14' }),
      ejemplo: {
        t: '¿Qué cociente y qué resto dejan 14 y −14 al dividirlos por 4?',
        pasos: [
          ['14 = 3 · 4 + 2', 'El múltiplo de 4 a la izquierda de 14 es 12. Cociente 3, resto 2.'],
          ['−16', 'Es el múltiplo de 4 que está a la izquierda de −14.'],
          ['−14 = (−4) · 4 + 2', 'De −16 a −14 hay 2. Cociente −4, resto 2.']
        ]
      },
      cuidado: `${m('−14 = (−3) · 4 − 2')} es una cuenta correcta, pero −2 no es el resto: un resto no puede ser negativo.`,
      videos: [['resto-de-un-negativo', '¿Qué resto deja −17?'], ['cuadrado-de-un-impar', 'El cuadrado de un impar']],
      ej: [
        {
          tipo: 'num', ini: [-29, 6], rnd: () => { const b = azar(3, 9); let a; do a = -azar(5, 60); while (a % b === 0); return [a, b]; },
          make: (a, b) => {
            const c = Math.floor(a / b), r = a - c * b; return {
              q: `¿Qué resto deja ${n(a)} al dividirlo por ${b}?`, r,
              pistas: [`¿Qué múltiplo de ${b} está justo a la izquierda de ${n(a)}?`, `Es ${n(c * b)}. ¿Cuánto falta hasta ${n(a)}?`],
              err: [[r - b, 'El resto no puede ser negativo. Empezá en el múltiplo de la izquierda.'], [b - r, `Ese es el resto de ${-a}. Con el negativo hay que mirar el múltiplo de la izquierda.`]],
              por: `${m(`${n(a)} = (${n(c)}) · ${b} + ${r}`)}.`
            };
          }
        },
        {
          tipo: 'num', ini: [-29, 6], rnd: () => { const b = azar(3, 9); let a; do a = -azar(5, 60); while (a % b === 0); return [a, b]; },
          make: (a, b) => {
            const c = Math.floor(a / b); return {
              q: `¿Qué cociente da ${n(a)} dividido por ${b}, en la división entera?`, r: c,
              pistas: [`Buscá el múltiplo de ${b} que está a la izquierda de ${n(a)}.`, `${n(c * b)} es ${b} por…`],
              err: [[c + 1, `${n((c + 1) * b)} está a la derecha de ${n(a)}: el resto quedaría negativo.`], [-c, 'Revisá el signo.']],
              por: `${m(`${n(a)} = (${n(c)}) · ${b} + ${a - c * b}`)}.`
            };
          }
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: `<i>k</i> es un entero cualquiera. ¿Cuál es siempre impar?`, ok: 1, ops: [m('3<i>k</i>'), m('2<i>k</i> + 7'), m('<i>k</i> + 1')],
            pistas: ['Probá con un valor par y con uno impar.', `${m('2<i>k</i>')} es siempre par.`],
            err: [[0, 'Con 2 da 6, que es par.'], [2, 'Con 3 da 4, que es par.']],
            por: 'Un par más un impar da impar.'
          })
        },
        {
          tipo: 'num', ini: [38], rnd: () => { let k; do k = azar(16, 75); while (k % 7 === 0); return [k]; },
          make: k => {
            const r = (-k % 7 + 7) % 7, D = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo']; return {
              q: `Hoy es lunes. Para saber qué día fue hace ${k} días, escribimos ${m(`−${k} = 7<i>q</i> + <i>r</i>`)}. ¿Cuánto vale el resto <i>r</i>?`, r,
              pistas: [`¿Qué múltiplo de 7 está a la izquierda de −${k}?`, `Es ${n(-k - r)}.`],
              err: [[k % 7, `Ese es el resto de ${k}: sirve para el futuro.`], [-(k % 7), 'El resto no puede ser negativo.']],
              por: `${m(`−${k} = 7 · (${n((-k - r) / 7)}) + ${r}`)}. Contando ${r} desde el lunes, fue ${D[r]}.`
            };
          }
        },
        {
          tipo: 'txt', q: 'Probá con letras que la suma de un par y un impar es siempre impar.',
          modelo: `Un par es ${m('2<i>k</i>')} y un impar, ${m('2<i>m</i> + 1')}, con enteros que pueden ser distintos. La suma es ${m('2<i>k</i> + 2<i>m</i> + 1 = 2(<i>k</i> + <i>m</i>) + 1')}: el doble de un entero, más 1. Es impar.`,
          mirar: ['Usa dos letras distintas.', 'Saca factor común 2 y queda más 1.']
        }
      ]
    },
    {
      id: 'soluciones', t: 'Cantidad de soluciones de una ecuación', sec: 'Secciones 3.1, 3.2 y 3.6', pag: '62, 63 y 65', antes: ['cuadrados'],
      meta: 'Resolver ecuaciones de primer grado y saber cuántas soluciones tienen.',
      esencial: [
        [`Se puede sumar o restar una expresión con ${x} en los dos miembros.`, 'Las soluciones no cambian.'],
        [`Juntá los términos con ${x} de un lado y los números del otro.`, `Siempre se llega a ${m(`${A}${x} = ${B}`)}.`],
        [`Si ${A} no es 0, hay una sola solución.`, ''],
        [`Si queda ${m(`0${x} = 5`)}, no hay ninguna.`, `Si queda ${m(`0${x} = 0`)}, sirven todos los números.`],
        ['Con fracciones, multiplicá todo por un múltiplo de los denominadores.', '']
      ],
      ejemplo: {
        t: `Resolver ${m(`${fr(x, 4)} − 1 = ${fr(x, 6)}`)}`,
        pasos: [
          [`12 · ${fr(x, 4)} − 12 · 1 = 12 · ${fr(x, 6)}`, 'Multiplicamos los dos miembros por 12, múltiplo de 4 y de 6.'],
          [`3${x} − 12 = 2${x}`, 'Se fueron los denominadores.'],
          [`${x} − 12 = 0`, `Restamos ${m(`2${x}`)} a los dos miembros.`],
          [`${x} = 12`, `Sumamos 12. Comprobamos: ${m('3 − 1 = 2')}.`]
        ]
      },
      cuidado: `${m(`0${x} = 5`)} no quiere decir que ${x} valga 0 ni 5. Quiere decir que ningún número sirve.`,
      videos: [['cuantos-numeros-sirven', '¿Cuántos números sirven?']],
      ej: [
        {
          tipo: 'num', ini: [7, -5, 3, 11], rnd: () => { const a = azar(4, 9), c = azar(1, a - 2), z = nz(-6, 7), b = nz(-9, 9); return [a, b, c, b + (a - c) * z]; },
          make: (a, b, c, d) => ({
            q: `Resolvé ${m(`${lin(a, b)} = ${lin(c, d)}`)}.`, r: (d - b) / (a - c),
            pistas: [`Restá ${m(co(c))} a los dos miembros.`, `Queda ${m(`${lin(a - c, b)} = ${n(d)}`)}.`],
            err: [[(d - b) / (a + c), `Sumaste los términos con ${x}. Para que se vaya el de la derecha hay que restarlo.`], [(d + b) / (a - c), `Para que se vaya ${n(b)} hay que hacer la operación contraria.`]].filter(z => Number.isFinite(z[0])),
            por: `${m(`${co(a - c)} = ${n(d - b)}`)}, así que ${m(`${x} = ${n((d - b) / (a - c))}`)}.`
          })
        },
        {
          tipo: 'op', ini: [4, 3, 1], rnd: () => { const a = azar(2, 7), b = azar(1, 6), t = azar(0, 2); return [a, b, t]; },
          make: (a, b, t) => ({
            q: `¿Cuántas soluciones tiene ${m(`${a}(${x} + ${b}) = ${t === 2 ? lin(a + 1, a * b) : lin(a, a * b + (t ? 0 : 5))}`)}?`, ok: t === 1 ? 2 : t === 0 ? 0 : 1, ops: ['Ninguna', 'Una sola', 'Todos los números'],
            pistas: ['Distribuí el primer miembro.', `Queda ${m(lin(a, a * b))} de la izquierda. Comparalo con el otro miembro.`],
            err: { 0: [[1, `Los términos con ${x} se van y queda una igualdad falsa.`], [2, `Los números no son iguales: ${a * b} y ${a * b + 5}.`]], 1: [[0, 'Los dos miembros son la misma expresión.'], [1, `Al restar ${m(co(a))}, los términos con ${x} se van.`]], 2: [[0, `Los términos con ${x} no se van: son ${a} y ${a + 1} veces ${x}.`], [2, 'Solo pasa si los dos miembros son iguales al distribuir.']] }[t],
            por: t === 1 ? `Queda ${m(`0${x} = 0`)}: la cumple cualquiera.` : t === 0 ? `Queda ${m(`0${x} = 5`)}: no la cumple ninguno.` : `Queda ${m(`${x} = 0`)}: es la única.`
          })
        },
        {
          tipo: 'num', ini: [3, 5, 16], rnd: () => { const [a, b] = elegir([2, 3], [2, 5], [3, 4], [3, 5], [2, 7], [4, 5]), k = azar(1, 4); return [a, b, (a + b) * k]; },
          make: (a, b, c) => {
            const M = mcm(a, b); return {
              q: `Resolvé ${m(`${fr(x, a)} + ${fr(x, b)} = ${c}`)}.`, r: c * M / (M / a + M / b),
              pistas: [`Multiplicá los dos miembros por ${M}.`, `Queda ${m(`${co(M / a)} + ${co(M / b)} = ${c * M}`)}.`],
              err: [[c / (M / a + M / b), `Falta multiplicar también el ${c}.`], [c * (a + b) / 2, 'Los denominadores no se suman.']],
              por: `${m(`${M / a + M / b}${x} = ${c * M}`)}, así que ${m(`${x} = ${c * M / (M / a + M / b)}`)}.`
            };
          }
        },
        {
          tipo: 'num', ini: [6], rnd: () => [azar(2, 12)],
          make: a => ({
            q: `¿Con qué valor de <i>k</i> la ecuación ${m(`<i>k</i>${x} + 3 = ${a}${x} + 8`)} no tiene solución?`, r: a,
            pistas: [`¿Qué tiene que pasar con los términos con ${x}?`, `Tienen que irse al restar ${m(`${a}${x}`)}.`],
            err: [[-a, 'Con ese no se cancelan: quedan más.'], [0, `Con 0 queda ${m(`3 = ${a}${x} + 8`)}, que tiene solución.`]],
            por: `Queda ${m(`0${x} = 5`)}, y ningún número la cumple.`
          })
        },
        {
          tipo: 'txt', q: '¿Por qué una ecuación de primer grado no puede tener exactamente dos soluciones?',
          modelo: `Siempre se puede llevar a ${m(`${A}${x} = ${B}`)}. Si ${A} no es 0, se divide y sale un solo número. Si es 0, el primer miembro vale siempre 0: o no sirve ninguno, o sirven todos. No queda ningún caso con dos.`,
          mirar: ['Separa los casos según el número que acompaña a la incógnita.', 'Muestra que no queda ningún otro caso.']
        }
      ]
    },
    {
      id: 'cero', t: 'Ecuaciones con un producto igual a cero', sec: 'Secciones 3.3 y 3.4', pag: '64 y 65', antes: ['soluciones'],
      meta: 'Resolver sin perder soluciones cuando la incógnita se multiplica por sí misma.',
      esencial: [
        ['Si un producto da 0, algún factor es 0.', `Si ${m(`${A}${B} = 0`)}, entonces ${m(`${A} = 0`)} o ${m(`${B} = 0`)}.`],
        [`Dividir por ${x} puede perder una solución.`, `Si ${x} vale 0, esa división no se puede hacer.`],
        ['Mejor: restá, sacá factor común y dejá 0 de un lado.', `${m(`${q(x)} = 7${x}`)} pasa a ${m(`${x}(${x} − 7) = 0`)}.`],
        ['Después, igualá cada factor a 0.', '']
      ],
      ejemplo: {
        t: `Resolver ${m(`${q(x)} + 2${x} = 6${x}`)}`,
        pasos: [
          [`${q(x)} − 4${x} = 0`, `Restamos ${m(`6${x}`)} a los dos miembros.`],
          [`${x}(${x} − 4) = 0`, 'Factor común.'],
          [`${x} = 0`, 'El primer factor es 0…'],
          [`${x} = 4`, `…o el segundo es 0. Comprobamos con 4: ${m('16 + 8 = 24')}.`]
        ]
      },
      cuidado: `La propiedad vale solo si el producto da 0. De ${m(`${A}${B} = 6`)} no sale que alguno sea 6.`,
      videos: [['solucion-perdida', 'La solución que se pierde']],
      ej: [
        {
          tipo: 'num', ini: [3, 8], rnd: () => { let a, b; do { a = azar(1, 9); b = azar(1, 12); } while (a >= b); return [a, b]; },
          make: (a, b) => ({
            q: `Resolvé ${m(`(${x}${mas(-a)})(2${x}${mas(-2 * b)}) = 0`)}. Escribí las soluciones de menor a mayor.`, r: [a, b], rot: ['Menor', 'Mayor'],
            pistas: ['¿Cuándo da 0 un producto?', `¿Qué número hace que ${m(`${x}${mas(-a)}`)} valga 0?`],
            err: [[[a, 2 * b], 'Con el segundo número el paréntesis no da 0. Falta dividir por 2.'], [[b, a], 'Son esas, pero en el otro orden.']],
            por: `Con ${n(a)} se anula el primer factor y con ${n(b)}, el segundo.`
          })
        },
        {
          tipo: 'num', ini: [9], rnd: () => [azar(2, 15)],
          make: a => ({
            q: `Una solución de ${m(`${q(x)} = ${a}${x}`)} es 0. ¿Cuál es la otra?`, r: a,
            pistas: [`Restá ${m(`${a}${x}`)} y sacá factor común.`, m(`${x}(${x} − ${a}) = 0`)],
            err: [[-a, `Reemplazá: ${m(`${a * a}`)} no es igual a ${m(`${n(-a * a)}`)}.`], [a * a, 'Ese es su cuadrado.']],
            por: `${m(`${x} − ${a} = 0`)} da ${a}.`
          })
        },
        {
          tipo: 'op', ini: [5], rnd: () => [azar(2, 12)],
          make: a => ({
            q: `Alguien divide por ${x} los dos miembros de ${m(`${q(x)} = ${n(-a)}${x}`)} y contesta ${n(-a)}. ¿Qué pasó?`, ok: 0, ops: ['Perdió la solución 0', 'Está completo', 'Agregó una solución que no va'],
            pistas: ['Probá con 0 en la ecuación original.', '¿Se puede dividir por 0?'],
            err: [[1, 'Probá con 0: también cumple la ecuación.'], [2, `${n(-a)} sí es solución: ${m(`${a * a} = ${a * a}`)}.`]],
            por: `Al dividir por ${x} se deja afuera el caso en que vale 0.`
          })
        },
        {
          tipo: 'op', ini: [4, 3], rnd: () => { let a, b; do { a = azar(2, 9); b = azar(2, 9); } while (a === b); return [a, b]; },
          make: (a, b) => ({
            q: `¿Qué ecuación tiene como soluciones 0, ${a} y ninguna otra?`, ok: 1, ops: [m(`${x} − ${a} = 0`), m(`${b}${x}(${x} − ${a}) = 0`), m(`${x}(${x} + ${a}) = 0`)],
            pistas: ['Reemplazá 0 en cada una.', `Después reemplazá ${a}.`],
            err: [[0, `Con 0 no se cumple: queda −${a}.`], [2, `Con ${a} no se cumple: su otra solución es −${a}.`]],
            por: `Un factor se anula en 0 y el otro en ${a}.`
          })
        },
        {
          tipo: 'txt', q: `Resolvé ${m(`(${x} − 1)(${x} + 4) = 2(${x} − 1)`)} sin dividir. ¿Qué solución se perdería si dividieras por ${m(`${x} − 1`)}?`,
          modelo: `Resto ${m(`2(${x} − 1)`)} y saco factor común: ${m(`(${x} − 1)(${x} + 4 − 2) = 0`)}, o sea ${m(`(${x} − 1)(${x} + 2) = 0`)}. Las soluciones son 1 y −2. Al dividir por ${m(`${x} − 1`)} se perdería el 1, porque ahí se estaría dividiendo por 0.`,
          mirar: ['Llega a 1 y −2.', 'Explica que la división no se puede hacer cuando vale 1.']
        }
      ]
    },
    {
      id: 'inecuaciones', t: 'Inecuaciones', sec: 'Sección 4', pag: '66 a 68', antes: ['soluciones'],
      meta: 'Resolver desigualdades con una incógnita y representar las soluciones.',
      esencial: [
        ['Se resuelve como una ecuación, con un cuidado.', ''],
        ['Sumar o restar conserva el sentido.', ''],
        ['Dividir por un negativo da vuelta el sentido.', `De ${m(`−4${x} < 20`)} sale ${m(`${x} > −5`)}.`],
        ['Las soluciones forman una semirrecta.', `${m(`${x} > −5`)} se escribe ${m('(−5; +∞)')}. El −5 no está.`],
        ['Controlá con un número de cada lado del borde.', '']
      ],
      fig: () => { const X = v => 170 + v * 26; let s = L(6, 40, 330, 40).replace('/>', ` ${PUNTA}/>`); for (let v = -5; v <= 5; v++) s += L(X(v), 36, X(v), 44) + T(X(v), 60, n(v)); return svg(340, 70, s + `<line class="gr" x1="${X(-2)}" y1="40" x2="318" y2="40"/>` + C(X(-2), 40, 5, 'b') + T(X(1.5), 24, 'x > −2', 'f'), 'Semirrecta de los números mayores que −2, sin incluir el −2'); },
      ejemplo: {
        t: `Resolver ${m(`1 − 3${x} < 7`)}`,
        pasos: [
          [`−3${x} < 6`, 'Restamos 1 a los dos miembros: el sentido no cambia.'],
          [`${x} > −2`, 'Dividimos por −3, que es negativo: el sentido se da vuelta.'],
          ['1 − 3 · 0 = 1', 'Control con 0, que está en la semirrecta: 1 < 7, verdadero.'],
          ['1 − 3 · (−3) = 10', 'Control con −3, que quedó afuera: 10 < 7, falso.']
        ]
      },
      cuidado: `El sentido se da vuelta cuando se multiplica o divide por un negativo, no cuando aparece un número negativo. En ${m(`2${x} < −8`)} se divide por 2 y no cambia.`,
      videos: [['inecuacion-y-orden', '¿Qué números cumplen?']],
      ej: [
        {
          tipo: 'op', ini: [6, -4], rnd: () => [azar(2, 9), nz(-8, 8)],
          make: (a, z) => ({
            q: `Resolvé ${m(`−${a}${x} < ${n(-a * z)}`)}.`, ok: 1, ops: [m(`${x} < ${n(z)}`), m(`${x} > ${n(z)}`), m(`${x} > ${n(-z)}`)],
            pistas: [`Hay que dividir por −${a}. ¿Qué pasa con el sentido?`, `${m(`${p(-a * z)} ÷ (−${a}) = ${n(z)}`)}.`],
            err: [[0, 'Dividiste por un negativo: el sentido se da vuelta.'], [2, 'Revisá el signo del borde.']],
            por: 'Al dividir por un negativo, el sentido se invierte.'
          })
        },
        {
          tipo: 'op', ini: [5, 2], rnd: () => [azar(2, 9), azar(2, 7)],
          make: (a, z) => ({
            q: `Resolvé ${m(`${a}${x} < ${n(-a * z)}`)}.`, ok: 0, ops: [m(`${x} < ${n(-z)}`), m(`${x} > ${n(-z)}`), m(`${x} < ${z}`)],
            pistas: [`¿Por qué número hay que dividir?`, `${a} es positivo.`],
            err: [[1, `Se divide por ${a}, que es positivo: el sentido no cambia.`], [2, 'Revisá el signo del borde.']],
            por: `Se divide por ${a}, positivo. Que el otro número sea negativo no importa.`
          })
        },
        {
          tipo: 'num', ini: [4, 9, 29], rnd: () => { const a = azar(2, 8), z = nz(-5, 8), b = nz(-9, 12); return [a, b, a * z + b]; },
          make: (a, b, c) => ({
            q: `Las soluciones de ${m(`${lin(a, b)} > ${n(c)}`)} son todos los números mayores que…`, r: (c - b) / a,
            pistas: [`Primero sacá ${n(b)}.`, `Queda ${m(`${a}${x} > ${n(c - b)}`)}.`],
            err: [[(c + b) / a, 'Hacé la operación contraria en los dos miembros.'], [c - b, `Falta dividir por ${a}.`]],
            por: `${m(`${x} > ${n((c - b) / a)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [900, 400, 6000], rnd: () => { const f = azar(6, 15) * 100, k = azar(3, 6) * 100; return [f, k, azar(5, 12) * 1000]; },
          make: (f, k, t) => ({
            q: `Imprimir en una librería cuesta $${n(f)} fijos y $${n(k)} por hoja. ¿Cuántas hojas, como máximo, se pueden pagar con $${n(t)}?`, r: Math.floor((t - f) / k + 1e-9),
            pistas: [`Escribí la inecuación: lo que se paga tiene que ser menor o igual que ${n(t)}.`, `${m(`${n(f)} + ${n(k)}${x} ≤ ${n(t)}`)}. Las hojas son enteras.`],
            err: [[Math.floor(t / k), 'Falta descontar lo fijo.'], [Math.floor((t - f) / k + 1e-9) + 1, 'Con una más, no alcanza la plata.']],
            por: `${m(`${n(k)}${x} ≤ ${n(t - f)}`)}: entran ${Math.floor((t - f) / k + 1e-9)} hojas enteras.`
          })
        },
        {
          tipo: 'txt', q: `Alguien resuelve ${m(`8 − 2${x} > 14`)} y contesta ${m(`${x} > −3`)}. Sin rehacer la cuenta, ¿cómo comprobás que está mal?`,
          modelo: `Pruebo con un número que según su respuesta sirve, como 0: ${m('8 − 0 = 8')}, y 8 no es mayor que 14. Tenía que dar vuelta el sentido al dividir por −2: es ${m(`${x} < −3`)}.`,
          mirar: ['Prueba con un número en la inecuación original.', 'Señala el paso donde hay que dar vuelta el sentido.']
        }
      ]
    }
  ],

  diag: [
    { t: 'cuadrados', q: `¿Cuánto es ${m(`(${x} + 3)<sup>2</sup>`)}?`, ok: 2, ops: [m(`${q(x)} + 9`), m(`${q(x)} + 3${x} + 9`), m(`${q(x)} + 6${x} + 9`)], err: { 0: 'Falta el término del medio.', 1: 'El término del medio va dos veces.' } },
    { t: 'cuadrados', q: `¿Cuánto es ${m(`(${x} − 10)<sup>2</sup>`)}?`, ok: 0, ops: [m(`${q(x)} − 20${x} + 100`), m(`${q(x)} − 100`), m(`${q(x)} − 20${x} − 100`)], err: { 1: 'Falta el término del medio, y −10 por −10 es positivo.', 2: '−10 por −10 es positivo.' } },
    { t: 'restos', q: '¿Qué resto deja −11 al dividirlo por 3?', ok: 1, ops: ['−2', '1', '2'], err: { 0: 'El resto no puede ser negativo.', 2: 'Ese es el resto de 11. Desde −12, el múltiplo de la izquierda, falta 1.' } },
    { t: 'restos', q: '<i>k</i> es un entero. ¿Cómo se escribe un impar cualquiera?', ok: 0, ops: [m('2<i>k</i> + 1'), m('<i>k</i> + 1'), m('3<i>k</i>')], err: { 1: 'Con 1 da 2, que es par.', 2: 'Con 2 da 6, que es par.' } },
    { t: 'soluciones', q: `¿Cuál es la solución de ${m(`5${x} − 4 = 2${x} + 8`)}?`, ok: 1, ops: [fr(12, 7), '4', fr(4, 3)], err: { 0: `Sumaste los términos con ${x}: hay que restar el de la derecha.`, 2: 'Para sacar el −4 hay que sumar 4, no restarlo.' } },
    { t: 'soluciones', q: `¿Cuántas soluciones tiene ${m(`3${x} + 1 = 3${x} + 6`)}?`, ok: 2, ops: ['Una', 'Todos los números', 'Ninguna'], err: { 0: `Al restar ${m(`3${x}`)} la incógnita se va.`, 1: 'Queda 1 = 6, que es falso.' } },
    { t: 'cero', q: `¿Cuáles son las soluciones de ${m(`(${x} − 6)(${x} + 1) = 0`)}?`, ok: 0, ops: ['6 y −1', '−6 y 1', 'Solo 6'], err: { 1: 'Son los opuestos. Reemplazá y fijate cuándo se anula cada factor.', 2: 'También puede ser 0 el segundo factor.' } },
    { t: 'cero', q: `¿Cuáles son las soluciones de ${m(`${q(x)} = 3${x}`)}?`, ok: 1, ops: ['Solo 3', '0 y 3', '3 y −3'], err: { 0: `Al dividir por ${x} se pierde el 0.`, 2: 'Con −3: 9 no es igual a −9.' } },
    { t: 'inecuaciones', q: `¿Cuál es la solución de ${m(`−5${x} > 15`)}?`, ok: 2, ops: [m(`${x} > −3`), m(`${x} < 3`), m(`${x} < −3`)], err: { 0: 'Al dividir por −5 el sentido se da vuelta.', 1: '15 dividido por −5 es −3.' } },
    { t: 'inecuaciones', q: `¿Cuál es la solución de ${m(`4${x} + 1 < −7`)}?`, ok: 0, ops: [m(`${x} < −2`), m(`${x} > −2`), m(`${x} < −1,5`)], err: { 1: 'Se divide por 4, que es positivo: el sentido no cambia.', 2: 'Para sacar el 1 hay que restarlo en los dos miembros.' } }
  ],

  examen: [
    {
      temas: ['cuadrados'], q: ['', [`Desarrollá ${m(`(${x} + 9)<sup>2</sup>`)} y ${m(`(2${x} − 1)<sup>2</sup>`)}.`, `Calculá ${m(q(98))} usando ${m('98 = 100 − 2')}.`]],
      res: [`<b>a)</b> ${m(`${q(x)} + 18${x} + 81`)} y ${m(`4${q(x)} − 4${x} + 1`)}.`, `<b>b)</b> ${m('10.000 − 400 + 4 = 9.604')}.`],
      si: 'Escribe el término del medio dos veces y con su signo.', no: 'En b, contestar 10.004 o 9.996.'
    },
    {
      temas: ['restos'], q: ['', ['Escribí el cociente y el resto de dividir 45 y −45 por 8.', 'Alguien dice que −45 deja resto −5. ¿Qué le contestás?']],
      res: [`<b>a)</b> ${m('45 = 5 · 8 + 5')} y ${m('−45 = (−6) · 8 + 3')}.`, '<b>b)</b> La cuenta (−5) · 8 − 5 da −45, pero el resto tiene que estar entre 0 y 7. Hay que empezar en −48, el múltiplo de la izquierda.'],
      si: 'Los dos restos están entre 0 y 7.', no: 'Poner el mismo resto en los dos.'
    },
    {
      temas: ['soluciones'], q: ['Resolvé y decí cuántas soluciones tiene cada una.', [m(`2(${x} − 3) = 5${x} + 9`), m(`6${x} − 4 = 2(3${x} − 2)`), m(`${fr(x, 2)} − ${fr(x, 5)} = 6`)]],
      res: [`<b>a)</b> ${m(`−3${x} = 15`)}: una, −5.`, `<b>b)</b> ${m(`6${x} − 4 = 6${x} − 4`)}: todos los números.`, `<b>c)</b> Multiplicando por 10, ${m(`5${x} − 2${x} = 60`)}: una, 20.`],
      si: 'Interpreta que en b sirven todos los números.', no: 'En b, contestar 0.'
    },
    {
      temas: ['cero'], q: [`Dos personas resuelven ${m(`${q(x)} − 5${x} = 3${x}`)}. Una contesta 8. La otra, 0 y 8.`, ['¿Quién tiene razón? Resolvela.', '¿Qué paso hizo que se perdiera una solución?']],
      res: [`<b>a)</b> La segunda: ${m(`${q(x)} − 8${x} = 0`)}, ${m(`${x}(${x} − 8) = 0`)}. Son 0 y 8.`, `<b>b)</b> Dividir por ${x}: ese paso no se puede hacer cuando vale 0.`],
      si: 'Usa que un producto da 0 si algún factor es 0.', no: 'Comprobar solo el 8.'
    },
    {
      temas: ['inecuaciones'], q: ['Resolvé, representá en la recta y controlá con un número de cada lado.', [m(`3${x} + 10 ≥ 4`), m(`6 − 5${x} > 21`)]],
      res: [`<b>a)</b> ${m(`${x} ≥ −2`)}, con el −2 incluido: ${m('[−2; +∞)')}.`, `<b>b)</b> ${m(`−5${x} > 15`)}, así que ${m(`${x} < −3`)}: ${m('(−∞; −3)')}. El −3 no está.`],
      si: 'En b da vuelta el sentido y en a no.', no: 'No controlar ninguna.'
    },
    {
      temas: ['cero', 'cuadrados', 'soluciones'], q: [`Un cuadrado de lado ${x} cm y un rectángulo de ${x} cm por 12 cm tienen la misma área.`, ['Escribí la ecuación y resolvela.', '¿Qué soluciones sirven para el problema?', `Si a cada lado del cuadrado se le suman 2 cm, ¿cuánto crece el área? Escribilo con ${x}.`]],
      res: [`<b>a)</b> ${m(`${q(x)} = 12${x}`)}, ${m(`${x}(${x} − 12) = 0`)}: 0 y 12.`, '<b>b)</b> Solo 12: un cuadrado de lado 0 no es una figura.', `<b>c)</b> ${m(`(${x} + 2)<sup>2</sup> − ${q(x)} = 4${x} + 4`)} cm².`],
      si: 'Encuentra las dos soluciones y después descarta una.', no: `En c, contestar 4: falta el ${m(`4${x}`)}.`
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[5].resumen = {
  cuadrados: [
    ['Cuadrado de una suma', 'Son dos cuadrados y dos rectángulos iguales. Acordate de sumar los rectángulos.', '{(x + 5)^2 = x^2 + 10x + 25}', '{(a + b)^2 = a^2 + 2 · a · b + b^2}', ''],
    ['Cuadrado de una resta', 'Es igual, pero la parte del medio se resta.', '{(x − 5)^2 = x^2 − 10x + 25}', '{(a − b)^2 = a^2 − 2 · a · b + b^2}', 'El último término es siempre positivo.'],
    ['Factor común', 'Buscá un número o una letra que esté en todos los términos y escribilo afuera.', '{8x − 12 = 4(2x − 3)}', '{a · b + a · c = a · (b + c)}', 'Se controla distribuyendo.']
  ],
  restos: [
    ['Dividir un entero', 'Buscá el múltiplo que está justo a la izquierda. Lo que falta para llegar es el resto.', '−14 entre 4: el múltiplo es −16 y falta 2.<br>{−14 = (−4) · 4 + 2}', '{a = q · b + r}, con {0 ≤ r < b}', 'El resto nunca es negativo.'],
    ['Pares e impares', 'Un par es el doble de un entero. Un impar es el doble de un entero, más 1.', '{12 = 2 · 6} y {−9 = 2 · (−5) + 1}.', 'Par: {2k}. Impar: {2k + 1}.', '']
  ],
  soluciones: [
    ['Resolver una ecuación', 'Hacé lo mismo en los dos miembros. Juntá los términos con la incógnita de un lado y los números del otro.', '{7x − 5 = 3x + 11}<br>{4x = 16}<br>{x = 4}', 'Se llega a {ax = b}. Si {a} no es 0, {x = [b/a]}.', ''],
    ['Cuando la incógnita se va', 'Si queda una igualdad falsa, no hay solución. Si queda verdadera, sirven todos los números.', '{2x + 1 = 2x + 6} da {1 = 6}: ninguna.<br>{2x + 1 = 2x + 1} da {1 = 1}: todos.', '', 'Una ecuación de primer grado tiene una solución, ninguna o todas.'],
    ['Con fracciones', 'Multiplicá todos los términos por un múltiplo de los denominadores.', '{[x/4] − 1 = [x/6]}. Por 12:<br>{3x − 12 = 2x}', '', 'También se multiplica el término que no tiene denominador.']
  ],
  cero: [
    ['Producto igual a 0', 'Si una multiplicación da 0, alguno de los factores es 0.', '{x(x − 4) = 0}: {x} es 0 o es 4.', 'Si {a · b = 0}, entonces {a = 0} o {b = 0}.', 'Solo vale con 0.'],
    ['No dividir por la incógnita', 'Podría valer 0, y esa solución se pierde. Restá y sacá factor común.', '{x^2 = 7x}<br>{x^2 − 7x = 0}<br>{x(x − 7) = 0}<br>Soluciones: 0 y 7.', '', '']
  ],
  inecuaciones: [
    ['Resolver una inecuación', 'Se hace como con una ecuación. Pero si multiplicás o dividís por un negativo, das vuelta el signo.', '{1 − 3x < 7}<br>{−3x < 6}<br>{x > −2}', 'Si {a < 0}: {ax < b} da {x > [b/a]}.', 'Sumar o restar no lo da vuelta.'],
    ['Las soluciones', 'Son todos los números de un lado del borde. Punto vacío si el borde no está; lleno, si está.', '{x > −2} es el intervalo (−2; +∞).<br>{x ≥ −2} es el intervalo [−2; +∞).', '', 'Controlá con un número de cada lado.']
  ]
};
CAPS[5].figs = { cuadrados: 0, restos: 0, inecuaciones: 1 };
