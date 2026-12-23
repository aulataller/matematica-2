// Capítulo 1
CAPS[1] = (() => {
const s = (a, b) => (a < 0 ? '−' : '') + fr(Math.abs(a), b), ps = (a, b) => a < 0 ? `(${s(a, b)})` : s(a, b);
// Resultado simplificado, con el signo adelante
const q = (a, b) => { const d = mcd(Math.abs(a), b); return b / d === 1 ? n(a / d) : s(a / d, b / d); };
const irr = (a1, a2, b1, b2) => { let a, b; do { a = azar(a1, a2); b = azar(b1, b2); } while (mcd(a, b) > 1); return [a, b]; };
return {
  num: 1, titulo: 'Números racionales: a los dos lados del cero', corto: 'números racionales', neg: true,
  mapa: [['orden'], ['suma', 'producto'], ['desigualdad', 'division']],
  fuera: 'Quedan en el libro la prueba de la distributividad (sección 3.1, página 11), el producto de dos desigualdades (sección 3.2, página 13) y el secreto del Conejo (sección 4.2, página 16).',
  previo: 'Este capítulo usa los enteros y las fracciones de Matemática 1 (capítulos 4 y 5).',
  pregunta: 'una máquina multiplica por un número. ¿Existe otra que deshaga siempre lo que hace?',

  temas: [
    {
      id: 'orden', t: 'Ubicar y comparar', sec: 'Sección 1', pag: '7 a 9', antes: [],
      meta: 'Ubicar racionales en la recta y decidir cuál es menor.',
      esencial: [
        ['Un racional se puede escribir como fracción de enteros.', `El denominador no puede ser 0. Los enteros también son racionales: ${m(`5 = ${fr(5, 1)}`)}.`],
        ['Cada fracción positiva tiene su opuesto.', 'Está a la misma distancia del 0, del otro lado.'],
        ['El signo se puede escribir en tres lugares.', `${m(`${fr('−2', 7)} = ${fr(2, '−7')} = −${fr(2, 7)}`)}. Preferimos el signo adelante.`],
        ['El menor es el que está a la izquierda.', ''],
        ['Reflejar en el 0 da vuelta el orden.', `Como ${m(`${s(1, 5)} < ${s(1, 4)}`)}, queda ${m(`${s(-1, 4)} < ${s(-1, 5)}`)}.`]
      ],
      fig: () => graduada({ a: -1, b: 1, paso: .25, marcas: [[-1, '−1'], [-.25, ['−1', 4]], [0, '0'], [.25, [1, 4]], [1, '1']], puntos: [[-.75, 'A'], [.75, 'B']], rot: 'A y B están a tres cuartos del 0, uno a cada lado' }),
      ejemplo: {
        t: `¿Cuál es menor, ${s(-5, 6)} o ${s(-7, 9)}?`,
        pasos: [
          [`${s(-5, 6)} = ${s(-15, 18)}`, 'Usamos una unidad común: dieciochoavos.'],
          [`${s(-7, 9)} = ${s(-14, 18)}`, 'Lo mismo con el otro.'],
          [`${s(-15, 18)} < ${s(-14, 18)}`, `El primero está más a la izquierda. El menor es ${s(-5, 6)}.`]
        ]
      },
      cuidado: 'Entre dos negativos, el que está más lejos del 0 es el menor.',
      videos: [['orden-de-los-negativos', 'Reflejar da vuelta el orden']],
      ej: [
        {
          tipo: 'num', ini: [3, 7], rnd: () => irr(1, 7, 2, 9),
          make: (a, b) => ({
            q: `¿Cuál es el opuesto de ${s(a, b)}?`, r: F(-a, b),
            pistas: ['¿Dónde cae si reflejás el punto en el 0?', 'La distancia al 0 no cambia. Solo cambia el lado.'],
            err: [[F(b, a), 'Diste vuelta la fracción. El opuesto está a la misma distancia del 0, del otro lado.'], [F(a, b), 'Ese es el mismo número. Falta pasar al otro lado del 0.'], [F(-b, a), 'El signo está bien, pero la distancia al 0 no tiene que cambiar.']],
            por: 'Está a la misma distancia del 0, del otro lado.'
          })
        },
        {
          tipo: 'op', ini: [3, 8], rnd: () => { const a = azar(2, 9); return [a, a + azar(1, 4)]; },
          make: (a, b) => ({
            q: '¿Cuál es menor?', ok: 1, ops: [s(-1, b), s(-1, a), 'Son iguales'],
            pistas: ['Compará primero los positivos.', 'Al reflejar en el 0, el orden se da vuelta.'],
            err: [[0, 'Está más cerca del 0, así que queda a la derecha.'], [2, 'Con otro denominador, la parte tiene otro tamaño.']],
            por: `${m(`${s(-1, a)} < ${s(-1, b)}`)}: el primero está más lejos del 0, a la izquierda.`
          })
        },
        {
          tipo: 'op', ini: [4, 9], rnd: () => irr(1, 8, 3, 11),
          make: (a, b) => ({
            q: `¿Cuál <b>no</b> nombra el mismo punto que ${s(-a, b)}?`, ok: 0, ops: [fr(-a, `−${b}`), fr(-a, b), fr(a, `−${b}`)],
            pistas: ['Pensá cada fracción como una división de enteros.', '¿Qué signo da dividir un negativo por un negativo?'],
            err: [[1, `Negativo dividido positivo da negativo: es ${s(-a, b)}.`], [2, `Positivo dividido negativo da negativo: es ${s(-a, b)}.`]],
            por: `Con los dos signos menos, el cociente es positivo: es ${s(a, b)}.`
          })
        },
        {
          tipo: 'op', ini: [2, 3, 5, 7], rnd: () => { let a, b, c, d; do { [a, b] = irr(1, 6, 3, 9); [c, d] = irr(1, 6, 3, 9); } while (a * d === c * b || b === d); return [a, b, c, d]; },
          make: (a, b, c, d) => {
            const M = mcm(b, d), u = -a * M / b, v = -c * M / d, ok = u < v ? 0 : 1; return {
              q: `¿Cuál es menor, ${s(-a, b)} o ${s(-c, d)}?`, ok, ops: [s(-a, b), s(-c, d), 'No se puede saber'],
              pistas: [`Escribí los dos con denominador ${M}.`, `${m(`${s(-a, b)} = ${s(u, M)}`)}. Hacé lo mismo con el otro.`],
              err: [[1 - ok, `En una unidad común son ${s(u, M)} y ${s(v, M)}. Fijate cuál se aleja más hacia la izquierda.`], [2, 'Se puede: escribilos con el mismo denominador.']],
              por: `${m(`${s(Math.min(u, v), M)} < ${s(Math.max(u, v), M)}`)}.`
            };
          }
        },
        {
          tipo: 'txt', q: `Alguien dice que ${s(-1, 10)} es menor que ${s(-1, 2)}, porque ${s(1, 10)} es menor que ${s(1, 2)}. ¿Qué le contestás?`,
          modelo: `Con los positivos tiene razón. Pero al pasar a los opuestos todo se refleja en el 0 y el orden se da vuelta. ${s(-1, 2)} queda más lejos del 0 hacia la izquierda, así que es el menor.`,
          mirar: ['Dice qué pasa con el orden al reflejar en el 0.', 'Ubica los dos números en la recta.']
        }
      ]
    },
    {
      id: 'suma', t: 'Sumar y restar', sec: 'Sección 2', pag: '9 y 10', antes: ['orden'],
      meta: 'Sumar y restar racionales con una unidad común.',
      esencial: [
        ['Primero, pasos del mismo tamaño.', 'Se escriben los dos números con el mismo denominador.'],
        ['Después, una suma de enteros.', m(`${s(-5, 8)} + ${s(2, 8)} = ${s(-3, 8)}`)],
        ['Restar es sumar el opuesto.', m(`${s(1, 8)} − ${s(4, 8)} = ${s(1, 8)} + ${ps(-4, 8)}`)],
        ['Una resta se comprueba con una suma.', '']
      ],
      ejemplo: {
        t: `Calcular ${m(`${s(1, 5)} − ${s(1, 2)}`)}`,
        fig: () => recta({ a: -5, b: 4, puntos: [2, -3], arcos: [[2, -3, '−5 pasos']], rot: 'En décimos: desde 2, cinco pasos a la izquierda llegan a −3' }),
        pasos: [
          [`${s(2, 10)} − ${s(5, 10)}`, 'Los dos, en décimos. En la recta, cada marca es un décimo.'],
          [`${s(2, 10)} + ${ps(-5, 10)}`, 'Restar es sumar el opuesto.'],
          [s(-3, 10), 'Cinco pasos a la izquierda desde 2.'],
          [`${s(-3, 10)} + ${s(5, 10)} = ${s(2, 10)}`, 'Comprobamos con una suma.']
        ]
      },
      cuidado: 'No se suman los denominadores: dicen el tamaño de los pasos, no cuántos hay.',
      videos: [['sumar-sextos', 'Sumar con pasos iguales']],
      ej: [
        {
          tipo: 'num', ini: [5, 2, 9], rnd: () => { const d = azar(5, 11), b = azar(1, 3); return [azar(b + 1, d - 1), b, d]; },
          make: (a, b, d) => ({
            q: m(`${s(-a, d)} + ${s(b, d)}`), r: F(b - a, d),
            pistas: ['Los pasos ya tienen el mismo tamaño.', `${a} pasos a la izquierda y ${b} a la derecha.`],
            err: [[F(a + b, d), 'Van para lados distintos: no se juntan.'], [F(a - b, d), 'Mirá de qué lado del 0 termina.'], [F(-a - b, d), 'El segundo va hacia la derecha.'], [F(b - a, 2 * d), 'El denominador no se suma: es el tamaño de los pasos.']],
            por: `${m(`−${a} + ${b} = ${n(b - a)}`)}, en pasos de ${s(1, d)}.`
          })
        },
        {
          tipo: 'num', ini: [3, 4], rnd: () => { const a = azar(2, 7); return [a, a + azar(1, 3)]; },
          make: (a, b) => {
            const M = mcm(a, b); return {
              q: m(`${s(1, b)} − ${s(1, a)}`), r: F(M / b - M / a, M),
              pistas: ['¿Qué denominador sirve para los dos?', `Probá con ${M}.`],
              err: [[F(M / a - M / b, M), 'Restaste al revés: el primero es el menor.'], [F(M / a + M / b, M), 'Sumaste. Hay que restar.']],
              por: `${m(`${s(M / b, M)} − ${s(M / a, M)} = ${s(M / b - M / a, M)}`)}.`
            };
          }
        },
        {
          tipo: 'num', ini: [2, 5, 3, 10], rnd: () => { const [a, b] = irr(1, 5, 3, 7), k = azar(2, 3); return [a, b, azar(1, 5), b * k]; },
          make: (a, b, c, d) => {
            const k = d / b, r = -a * k - c; return {
              q: m(`${s(-a, b)} − ${s(c, d)}`), r: F(r, d),
              pistas: [`Escribí ${s(-a, b)} con denominador ${d}.`, `Restar ${s(c, d)} es dar ${c} ${c > 1 ? 'pasos' : 'paso'} a la izquierda.`],
              err: [[F(-a * k + c, d), 'Sumaste el segundo. Restar un positivo lleva a la izquierda.'], [F(-r, d), 'La cuenta está bien, pero termina a la izquierda del 0.']],
              por: `${m(`${s(-a * k, d)} + ${ps(-c, d)} = ${s(r, d)}`)}.`
            };
          }
        },
        {
          tipo: 'num', ini: [-3.5, 4.25], rnd: () => [-azar(2, 18) / 2, azar(3, 35) / 4],
          make: (a, b) => ({
            q: `Una cámara de frío estaba a ${n(a)} °C y se apagó. Ahora está a ${n(b)} °C. ¿Cuántos grados subió?`, r: b - a, u: '°C',
            pistas: ['Subió desde un número negativo: primero tuvo que llegar a 0.', `La cuenta es ${m(`${n(b)} − ${p(a)}`)}.`],
            err: [[b + a, 'Los dos números están a distintos lados del 0. Contá primero hasta 0 y después lo que falta.'], [a - b, 'Restaste al revés: la temperatura subió.']],
            por: `${m(`${n(b)} − ${p(a)} = ${n(b)} + ${n(-a)} = ${n(b - a)}`)}.`
          })
        },
        {
          tipo: 'txt', q: `Alguien dice que ${m(`${s(1, 4)} + ${s(1, 3)}`)} da ${s(2, 7)}. ¿Cómo le mostrás que no puede ser, sin hacer la cuenta?`,
          modelo: `${s(2, 7)} es menor que ${s(1, 3)}, porque ${s(6, 21)} es menor que ${s(7, 21)}. Al sumarle un positivo a ${s(1, 3)} tiene que dar más, no menos.`,
          mirar: ['Compara el resultado con uno de los sumandos.', 'No alcanza con decir que la regla es otra.']
        }
      ]
    },
    {
      id: 'producto', t: 'Multiplicar', sec: 'Sección 3', pag: '10 a 12', antes: ['orden'],
      meta: 'Multiplicar racionales y entender qué hace el signo.',
      esencial: [
        ['Numerador por numerador y denominador por denominador.', m(`${s(2, 7)} × ${s(3, 5)} = ${s(6, 35)}`)],
        ['El signo se decide como en los enteros.', 'Signos distintos, negativo. Signos iguales, positivo.'],
        ['En la recta, multiplicar es escalar.', 'Si el factor es negativo, además se refleja en el 0.'],
        ['Dos reflejos dejan el punto de su lado.', 'Por eso negativo por negativo da positivo.'],
        ['Multiplicar por 0 da 0.', '']
      ],
      fig: () => graduada({ a: -1, b: 1, paso: .125, marcas: [[-1, '−1'], [-.375, ['−3', 8]], [0, '0'], [.375, [3, 8]], [.75, [3, 4]], [1, '1']], puntos: [[.75, 'A'], [.375, 'B'], [-.375, 'C']], rot: 'A es tres cuartos. Escalar por un medio lo lleva a B, tres octavos. Reflejar lo lleva a C, menos tres octavos' }),
      ejemplo: {
        t: `Calcular ${m(`${ps(-1, 2)} × ${s(3, 4)}`)}`,
        pasos: [
          [`${s(1, 2)} × ${s(3, 4)} = ${s(3, 8)}`, 'Escalar: la mitad de la distancia al 0. En el dibujo, de A a B.'],
          [`${ps(-1, 2)} × ${s(3, 4)} = ${s(-3, 8)}`, 'Reflejar, porque el factor es negativo. De B a C.']
        ]
      },
      cuidado: 'La regla de signos del producto no sirve para la suma: −2 + (−3) da −5, no un positivo.',
      videos: [['escalar-y-reflejar', 'Escalar y reflejar']],
      ej: [
        {
          tipo: 'op', ini: [-2, 3, -5, 7], rnd: () => { const [a, b] = irr(1, 7, 2, 9), [c, d] = irr(1, 7, 2, 9), g = elegir([1, -1], [-1, 1], [-1, -1]); return [a * g[0], b, c * g[1], d]; },
          make: (a, b, c, d) => {
            const ok = a * c > 0 ? 0 : 1; return {
              q: `Sin calcular: ¿qué signo tiene ${m(`${ps(a, b)} × ${ps(c, d)}`)}?`, ok, ops: ['Positivo', 'Negativo', 'Da 0'],
              pistas: ['¿Cuántos factores negativos hay?', 'Cada factor negativo es un reflejo en el 0.'],
              err: [[1 - ok, ok ? 'Hay un solo reflejo: el resultado pasa al otro lado.' : 'Hay dos reflejos: el punto vuelve a su lado.'], [2, 'Da 0 solo si algún factor es 0.']],
              por: ok ? 'Un solo factor negativo: un reflejo.' : 'Dos factores negativos: dos reflejos.'
            };
          }
        },
        {
          tipo: 'num', ini: [3, 5, 2, 7], rnd: () => [...irr(1, 7, 2, 8), ...irr(1, 7, 3, 9)],
          make: (a, b, c, d) => ({
            q: m(`${ps(-a, b)} × ${s(c, d)}`), r: F(-a * c, b * d),
            pistas: ['Decidí primero el signo.', 'Numerador por numerador, denominador por denominador.'],
            err: [[F(a * c, b * d), 'Falta el signo: hay un solo factor negativo.'], [F(-a * d, b * c), 'Multiplicaste cruzado: eso es dividir.']],
            por: `${m(`${ps(-a, b)} × ${s(c, d)} = ${s(-a * c, b * d)}`)}${mcd(a * c, b * d) > 1 ? `, que es ${q(-a * c, b * d)}` : ''}.`
          })
        },
        {
          tipo: 'num', ini: [5, 6, 3, 10], rnd: () => [...irr(1, 7, 2, 8), ...irr(1, 7, 3, 9)],
          make: (a, b, c, d) => ({
            q: m(`${ps(-a, b)} × ${ps(-c, d)}`), r: F(a * c, b * d),
            pistas: ['¿Qué signo da negativo por negativo?', 'Después multiplicá como con las fracciones positivas.'],
            err: [[F(-a * c, b * d), 'Hay dos reflejos: el resultado queda del lado positivo.'], [F(a * d, b * c), 'Multiplicaste cruzado: eso es dividir.']],
            por: `${m(`${ps(-a, b)} × ${ps(-c, d)} = ${s(a * c, b * d)}`)}${mcd(a * c, b * d) > 1 ? `, que es ${q(a * c, b * d)}` : ''}.`
          })
        },
        {
          tipo: 'op', ini: [3, 4, 5], rnd: () => { const b = azar(3, 8); return [azar(1, b - 1), b, azar(2, 9)]; },
          make: (a, b, k) => ({
            q: `Multiplicás ${k} por ${s(-a, b)}. ¿Dónde queda el resultado?`, ok: 2, ops: [`A la izquierda de −${k}`, `Entre 0 y ${k}`, `Entre −${k} y 0`],
            pistas: [`${s(a, b)} es menor que 1. ¿Se acerca al 0 o se aleja?`, 'Después se refleja.'],
            err: [[0, `La escala es menor que 1: se acerca al 0, no se aleja.`], [1, 'El factor es negativo: hay que reflejar.']],
            por: `Se acerca al 0, porque ${s(a, b)} es menor que 1, y pasa al otro lado. Da ${q(-a * k, b)}.`
          })
        },
        {
          tipo: 'txt', q: 'Explicá con la recta, sin usar "menos por menos es más", por qué el producto de dos negativos es positivo.',
          modelo: 'Multiplicar por un negativo escala y refleja en el 0. El primer factor, negativo, está a la izquierda. Al multiplicarlo por otro negativo se refleja y pasa a la derecha: el resultado es positivo.',
          mirar: ['Habla de reflejar en el 0.', 'Dice de qué lado empieza y de qué lado termina.']
        }
      ]
    },
    {
      id: 'desigualdad', t: 'Multiplicar una desigualdad', sec: 'Sección 3.2', pag: '12 y 13', antes: ['producto'],
      meta: 'Saber cuándo el orden se conserva y cuándo se da vuelta.',
      esencial: [
        [`${m(`${A} < ${B}`)} quiere decir que ${m(`${B} − ${A}`)} es positivo.`, `${m('−3 < 2')}, porque ${m('2 − (−3) = 5')}.`],
        ['Por un positivo, el orden se conserva.', `${m('−3 < 2')}. Por 5: ${m('−15 < 10')}.`],
        ['Por un negativo, el orden se invierte.', `${m('−3 < 2')}. Por −5: ${m('15 > −10')}.`],
        ['Por 0, los dos miembros dan 0.', '']
      ],
      fig: () => recta({ a: -6, b: 6, puntos: [-2, 1, 4], arcos: [[1, -2, '× (−2)']], rot: 'Multiplicar por −2 lleva 1 a −2, y lleva −2 a 4: el orden se invierte' }),
      ejemplo: {
        t: `Multiplicar los dos miembros de ${m('−2 < 1')} por −2`,
        pasos: [
          ['(−2) × (−2) = 4', 'El primer miembro.'],
          ['1 × (−2) = −2', 'El segundo.'],
          ['4 > −2', 'El que estaba a la izquierda quedó a la derecha: el signo de la desigualdad se da vuelta.']
        ]
      },
      cuidado: 'Si no sabés el signo del factor, no podés decidir qué pasa con el orden.',
      videos: [['orden-al-multiplicar', '¿Se conserva el orden?']],
      ej: [
        {
          tipo: 'op', ini: [-5, 1, -3], rnd: () => { const a = azar(-9, 3); return [a, a + azar(1, 7), elegir(-1, 1) * azar(2, 6)]; },
          make: (a, b, c) => {
            const ok = c > 0 ? 0 : 1; return {
              q: `${m(`${n(a)} < ${n(b)}`)}. Multiplicás los dos miembros por ${n(c)}. ¿Qué queda?`, ok, ops: [m(`${n(a * c)} < ${n(b * c)}`), m(`${n(a * c)} > ${n(b * c)}`), 'Quedan iguales'],
              pistas: ['¿El factor es positivo o negativo?', `Ubicá ${n(a * c)} y ${n(b * c)} en la recta.`],
              err: [[1 - ok, `Fijate en la recta cuál de los dos queda a la izquierda.`], [2, 'Solo quedan iguales si se multiplica por 0.']],
              por: `El factor es ${c > 0 ? 'positivo: el orden se conserva' : 'negativo: el orden se invierte'}.`
            };
          }
        },
        {
          tipo: 'op', ini: [4, 9], rnd: () => { const a = azar(2, 9); return [a, a + azar(1, 9)]; },
          make: (a, b) => ({
            q: `${m(`${a} < ${b}`)}, pero al multiplicar los dos miembros por ${N} quedó ${m(`${a} × ${N} > ${b} × ${N}`)}. ¿Qué sabés de ${N}?`, ok: 2, ops: ['Es positivo', 'Es 0', 'Es negativo'],
            pistas: ['¿Se conservó el orden o se invirtió?', 'Probá con un valor de cada clase.'],
            err: [[0, 'Con un positivo, el orden se conserva.'], [1, 'Con 0, los dos miembros dan 0: serían iguales.']],
            por: 'El orden se invirtió, y eso pasa solo con factores negativos.'
          })
        },
        {
          tipo: 'op', ini: [-7, -2], rnd: () => { const b = azar(-9, 8); return [b - azar(1, 6), b]; },
          make: (a, b) => ({
            q: `¿Qué cuenta muestra que ${m(`${n(a)} < ${n(b)}`)}?`, ok: 0, ops: [`${m(`${n(b)} − ${p(a)} = ${n(b - a)}`)}, positivo`, `${m(`${n(a)} − ${p(b)} = ${n(a - b)}`)}, negativo, así que no se cumple`, m(`${p(a)} × ${p(b)} = ${n(a * b)}`)],
            pistas: ['"Menor" quiere decir que el cambio del primero al segundo es hacia la derecha.', 'Al segundo se le resta el primero.'],
            err: [[1, 'Que esa resta dé negativo muestra justamente que el primero es menor. La definición usa la otra: segundo menos primero.'], [2, 'El producto no compara los dos números.']],
            por: 'El segundo menos el primero da positivo: para ir del primero al segundo hay que moverse a la derecha.'
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: `Sabés que ${m(`${A} < ${B}`)}. ¿Qué podés asegurar?`, ok: 1, ops: [m(`3 × ${A} > 3 × ${B}`), m(`−${A} > −${B}`), m(`${A} × ${A} < ${B} × ${B}`)],
            pistas: ['Pasar al opuesto es multiplicar por −1.', 'Probá cada una con −6 y 2.'],
            err: [[0, '3 es positivo: el orden se conserva.'], [2, 'Con −6 y 2 falla: 36 es mayor que 4.']],
            por: 'Es multiplicar por −1, que es negativo: el orden se invierte.'
          })
        },
        {
          tipo: 'txt', q: 'Alguien dice: "si multiplico los dos lados de una desigualdad por el mismo número, la desigualdad sigue valiendo". ¿Cómo completás la frase para que sea verdadera?',
          modelo: 'Si el número es positivo, sigue valiendo con el mismo signo. Si es negativo, hay que dar vuelta el signo de la desigualdad: de 2 < 6, por −1, queda −2 > −6. Si es 0, los dos lados dan 0.',
          mirar: ['Separa los casos positivo, negativo y 0.', 'Da un ejemplo con un factor negativo.']
        }
      ]
    },
    {
      id: 'division', t: 'Inverso y división', sec: 'Sección 4', pag: '14 a 16', antes: ['producto'],
      meta: 'Encontrar el inverso de un número y usarlo para dividir.',
      esencial: [
        ['El inverso es el número que multiplicado por el tuyo da 1.', m(`${s(4, 9)} × ${s(9, 4)} = 1`)],
        ['Se da vuelta la fracción y se deja el signo.', `El inverso de ${s(-4, 9)} es ${s(-9, 4)}.`],
        ['El 0 no tiene inverso.', 'Cualquier número por 0 da 0, nunca 1.'],
        ['Dividir es multiplicar por el inverso del divisor.', m(`${s(1, 3)} ÷ ${s(4, 9)} = ${s(1, 3)} × ${s(9, 4)}`)],
        ['No se divide por 0.', '']
      ],
      ejemplo: {
        t: `Calcular ${m(`${s(3, 10)} ÷ ${ps(-2, 5)}`)}`,
        pasos: [
          [s(-5, 2), `Es el inverso de ${s(-2, 5)}. El signo no cambia.`],
          [`${s(3, 10)} × ${ps(-5, 2)}`, 'Dividir es multiplicar por el inverso.'],
          [`${s(-15, 20)} = ${s(-3, 4)}`, 'Multiplicamos y simplificamos.'],
          [`${ps(-2, 5)} × ${ps(-3, 4)} = ${s(6, 20)}`, `Comprobamos: da ${s(3, 10)}, el dividendo.`]
        ]
      },
      cuidado: `Opuesto e inverso son distintos. De ${s(2, 9)}, el opuesto es ${s(-2, 9)} y el inverso, ${s(9, 2)}.`,
      videos: [['maquina-inversa', 'La máquina que deshace']],
      ej: [
        {
          tipo: 'num', ini: [5, 8], rnd: () => irr(2, 9, 2, 11),
          make: (a, b) => ({
            q: `¿Cuál es el inverso de ${s(-a, b)}?`, r: F(-b, a),
            pistas: ['Buscá el número que multiplicado por ese da 1.', '¿Qué signo tiene que tener para que el producto sea positivo?'],
            err: [[F(b, a), 'Con ese, el producto da −1. Falta el signo.'], [F(a, b), 'Ese es el opuesto.'], [F(-a, b), 'Es el mismo número.']],
            por: `${m(`${ps(-a, b)} × ${ps(-b, a)} = 1`)}.`
          })
        },
        {
          tipo: 'num', ini: [3, 4, 5, 7], rnd: () => [...irr(1, 7, 2, 8), ...irr(2, 7, 3, 9)],
          make: (a, b, c, d) => ({
            q: m(`${ps(-a, b)} ÷ ${s(c, d)}`), r: F(-a * d, b * c),
            pistas: [`El inverso de ${s(c, d)} es ${s(d, c)}.`, 'Multiplicá por ese inverso. ¿Qué signo queda?'],
            err: [[F(-a * c, b * d), 'Multiplicaste sin dar vuelta el divisor.'], [F(a * d, b * c), 'Signos distintos: el cociente es negativo.'], [F(-b * c, a * d), 'Diste vuelta el dividendo. Se da vuelta el divisor.']],
            por: `${m(`${ps(-a, b)} × ${s(d, c)} = ${s(-a * d, b * c)}`)}${mcd(a * d, b * c) > 1 ? `, que es ${q(-a * d, b * c)}` : ''}.`
          })
        },
        {
          tipo: 'num', ini: [2, 9, 5], rnd: () => { const [a, b] = irr(1, 7, 3, 9); return [a, b, azar(2, 7)]; },
          make: (a, b, k) => ({
            q: `¿Qué número multiplicado por ${n(-k)} da ${s(a, b)}?`, r: F(-a, b * k),
            pistas: ['Es el factor que falta: una división.', `${m(`${s(a, b)} ÷ (−${k})`)}. El inverso de −${k} es ${s(-1, k)}.`],
            err: [[F(-a * k, b), `Multiplicaste por −${k}. Hay que deshacer ese producto.`], [F(a, b * k), 'Comprobalo: al multiplicarlo da negativo.']],
            por: `${m(`${s(a, b)} × ${ps(-1, k)} = ${s(-a, b * k)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [7], rnd: () => [azar(2, 12)],
          make: k => ({
            q: `¿Cuál de estas cuentas no tiene resultado?`, ok: 1, ops: [m(`0 ÷ (−${k})`), m(`(−${k}) ÷ 0`), m(`(−${k}) ÷ 1`)],
            pistas: ['Dividir es buscar el factor que falta.', `¿Qué número por 0 da −${k}?`],
            err: [[0, `Da 0, porque ${m(`(−${k}) × 0 = 0`)}.`], [2, `Da −${k}.`]],
            por: `Ningún número multiplicado por 0 da −${k}.`
          })
        },
        {
          tipo: 'num', ini: [4, -6], rnd: () => { const t = azar(3, 8), v = azar(1, 7) / 2; return [t, -v * t]; },
          make: (t, d) => ({
            q: `Un ascensor de una mina baja a velocidad constante. En ${t} minutos su posición cambia ${n(d)} m. ¿Cuánto cambia por minuto?`, r: d / t, u: 'm',
            pistas: ['Repartí el cambio entre los minutos.', `La cuenta es ${m(`${p(d)} ÷ ${t}`)}. ¿Qué signo tiene?`],
            err: [[-d / t, 'El ascensor baja: el cambio es negativo.'], [d * t, 'Multiplicaste. Hay que repartir entre los minutos.']],
            por: `${m(`${p(d)} ÷ ${t} = ${n(d / t)}`)}.`
          })
        },
        {
          tipo: 'txt', q: `Una máquina multiplica por ${s(-3, 7)}. ¿Qué tiene que hacer otra para devolver el número que entró? ¿Y si la primera multiplicara por 0?`,
          modelo: `Tiene que multiplicar por ${s(-7, 3)}, el inverso, porque los dos factores juntos dan 1. Si la primera multiplica por 0, todo sale como 0 y no se puede saber qué entró: ninguna máquina lo deshace.`,
          mirar: ['Usa que un número por su inverso da 1.', 'Explica por qué con el 0 se pierde la información.']
        }
      ]
    }
  ],

  diag: [
    { t: 'orden', q: `¿Dónde está ${s(-3, 5)}?`, ok: 1, ops: ['A la derecha del 0', 'Entre −1 y 0', 'A la izquierda de −1'], err: { 0: 'Es negativo: está a la izquierda del 0.', 2: 'Tres quintos es menos que 1, así que no llega a −1.' } },
    { t: 'orden', q: '¿Cuál es menor?', ok: 0, ops: [s(-3, 4), s(-1, 4), '0'], err: { 1: 'Está más cerca del 0, a la derecha del otro.', 2: 'Los negativos son menores que 0.' } },
    { t: 'suma', q: `¿Cuánto es ${m(`${s(-4, 7)} + ${s(1, 7)}`)}?`, ok: 2, ops: [s(5, 7), s(-5, 7), s(-3, 7)], err: { 0: 'Van para lados distintos: no se juntan.', 1: 'El segundo va hacia la derecha.' } },
    { t: 'suma', q: `¿Cuánto es ${m(`${s(1, 6)} − ${s(1, 2)}`)}?`, ok: 0, ops: [s(-1, 3), s(1, 3), s(-1, 4)], err: { 1: 'Restaste al revés: el primero es el menor.', 2: 'Se restan los numeradores con un denominador común, no los denominadores.' } },
    { t: 'producto', q: `¿Cuánto es ${m(`${ps(-2, 3)} × ${ps(-1, 5)}`)}?`, ok: 1, ops: [s(-2, 15), s(2, 15), s(-3, 8)], err: { 0: 'Dos factores negativos: el resultado es positivo.', 2: 'Sumaste numeradores y denominadores.' } },
    { t: 'producto', q: `Multiplicar un número por ${s(-1, 4)}, ¿qué hace en la recta?`, ok: 2, ops: ['Lo corre un cuarto a la izquierda', 'Lo acerca al 0, del mismo lado', 'Lo acerca al 0 y lo pasa al otro lado'], err: { 0: 'Correrlo es sumar o restar, no multiplicar.', 1: 'Falta el efecto del signo: refleja en el 0.' } },
    { t: 'desigualdad', q: `${m('−4 < 3')}. Multiplicás los dos miembros por −2. ¿Qué queda?`, ok: 0, ops: [m('8 > −6'), m('8 < −6'), m('−8 < 6')], err: { 1: '8 es positivo y −6, negativo. El orden se dio vuelta.', 2: 'Multiplicaste por 2, no por −2.' } },
    { t: 'desigualdad', q: '¿Cuándo se conserva el orden al multiplicar los dos miembros?', ok: 1, ops: ['Siempre', 'Cuando el factor es positivo', 'Cuando los dos miembros son positivos'], err: { 0: 'Con un factor negativo, el orden se invierte.', 2: 'Lo que decide es el signo del factor: 2 < 5, por −1, da −2 > −5.' } },
    { t: 'division', q: `¿Cuál es el inverso de ${s(-3, 8)}?`, ok: 2, ops: [s(3, 8), s(8, 3), s(-8, 3)], err: { 0: 'Ese es el opuesto.', 1: 'El producto daría −1. El inverso tiene el mismo signo.' } },
    { t: 'division', q: `¿Cuánto es ${m(`${ps(-1, 2)} ÷ ${s(3, 7)}`)}?`, ok: 0, ops: [s(-7, 6), s(-3, 14), s(-6, 7)], err: { 1: 'Multiplicaste sin dar vuelta el divisor.', 2: 'Diste vuelta el resultado. Se da vuelta solo el divisor.' } }
  ],

  examen: [
    {
      temas: ['orden'], q: ['', [`Ordená de menor a mayor: ${s(-1, 6)}, ${s(1, 9)}, ${s(-2, 3)} y −1.`, 'Marcá los cuatro en una recta.']],
      res: [`<b>a)</b> ${m(`−1 < ${s(-2, 3)} < ${s(-1, 6)} < ${s(1, 9)}`)}.`, '<b>b)</b> Conviene partir la unidad en 18: quedan en −18, −12, −3 y 2 pasos del 0.'],
      si: 'Justifica con la recta o con una unidad común.', no: 'Ordenar los negativos como si fueran positivos.'
    },
    {
      temas: ['suma'], q: ['Calculá y comprobá la resta con una suma.', [m(`${s(-3, 10)} + ${s(1, 4)}`), m(`${s(2, 9)} − ${s(5, 6)}`)]],
      res: [`<b>a)</b> ${m(`${s(-6, 20)} + ${s(5, 20)} = ${s(-1, 20)}`)}.`, `<b>b)</b> ${m(`${s(4, 18)} − ${s(15, 18)} = ${s(-11, 18)}`)}. Comprobación: ${m(`${s(-11, 18)} + ${s(15, 18)} = ${s(4, 18)}`)}.`],
      si: 'Escribe los dos con el mismo denominador.', no: 'Sumar o restar los denominadores.'
    },
    {
      temas: ['producto'], q: ['', [`Anticipá el signo y calculá ${m(`${ps(-5, 6)} × ${s(3, 10)}`)}.`, 'Explicá con la recta qué hace multiplicar por ese primer factor.']],
      res: [`<b>a)</b> Es negativo: ${m(`${ps(-5, 6)} × ${s(3, 10)} = ${s(-15, 60)}`)}, que es ${s(-1, 4)}.`, `<b>b)</b> Lo acerca al 0, porque ${s(5, 6)} es menor que 1, y lo refleja.`],
      si: 'Nombra las dos cosas: escalar y reflejar.', no: 'Decir solo la regla de signos.'
    },
    {
      temas: ['division'], q: ['', [`Escribí el opuesto y el inverso de ${s(-7, 4)}.`, `Calculá ${m(`${s(3, 8)} ÷ ${ps(-7, 4)}`)} y comprobá.`, '¿Por qué el 0 no tiene inverso?']],
      res: [`<b>a)</b> Opuesto, ${s(7, 4)}. Inverso, ${s(-4, 7)}.`, `<b>b)</b> ${m(`${s(3, 8)} × ${ps(-4, 7)} = ${s(-12, 56)}`)}, que es ${s(-3, 14)}. Comprobación: ${m(`${ps(-7, 4)} × ${ps(-3, 14)} = ${s(21, 56)}`)}, que es ${s(3, 8)}.`, '<b>c)</b> Porque cualquier número por 0 da 0, nunca 1.'],
      si: 'Distingue opuesto de inverso.', no: 'Dar vuelta el dividendo.'
    },
    {
      temas: ['desigualdad'], q: [`Partí de ${m('−6 < −1')}.`, ['Multiplicá los dos miembros por 3 y después por −3. Escribí cada desigualdad.', '¿Por qué en un caso cambia el signo de la desigualdad y en el otro no?']],
      res: [`<b>a)</b> Por 3: ${m('−18 < −3')}. Por −3: ${m('18 > 3')}.`, '<b>b)</b> Multiplicar por un negativo refleja en el 0, y lo que estaba a la izquierda pasa a la derecha. Un positivo solo escala.'],
      si: 'Relaciona el cambio con el reflejo o con la diferencia.', no: 'Decir solo "porque es la regla".'
    },
    {
      temas: ['suma', 'producto', 'division'], q: ['Un tanque pierde agua. Su nivel cambia −1,5 cm por hora.', ['¿Cuánto cambia en 4 horas?', '¿En cuántas horas cambia −9 cm?', 'Si empezó en 20 cm, ¿qué nivel tiene a las 4 horas?']],
      res: [`<b>a)</b> ${m('4 × (−1,5) = −6')} cm.`, `<b>b)</b> ${m('(−9) ÷ (−1,5) = 6')} horas.`, `<b>c)</b> ${m('20 + (−6) = 14')} cm.`],
      si: 'Interpreta los signos en la situación.', no: 'En b, contestar un tiempo negativo.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[1].resumen = {
  orden: [
    ['Qué es un número racional', 'Es un número que se puede escribir como fracción de enteros. Puede ser positivo, negativo o 0.', '{−2}, {0,7} y {−[3/8]} son racionales: {−2 = −[2/1]} y {0,7 = [7/10]}.', '{[a/b]}, con {a} y {b} enteros y {b} distinto de 0', ''],
    ['El opuesto', 'Está a la misma distancia del 0, del otro lado.', 'En el dibujo, A es {−[3/4]} y B es {[3/4]}.', '{−(−a) = a}', 'El opuesto de un negativo es positivo.'],
    ['Comparar dos negativos', 'El que está más lejos del 0 es el menor, porque queda más a la izquierda.', '{[1/5] < [1/4]}, pero {−[1/4] < −[1/5]}.', 'Si {a < b}, entonces {−b < −a}.', ''],
    ['Dónde va el signo', 'El menos se puede poner arriba, abajo o adelante: es el mismo número. Elegimos adelante.', '{[−3/4] = [3/−4] = −[3/4]}', '{[−a/b] = −[a/b]}', 'Con un menos arriba y otro abajo, es positivo.']
  ],
  suma: [
    ['Sumar', 'Escribí las fracciones con el mismo denominador. Después sumá los numeradores como enteros.', '{−[1/2] + [1/5] = −[5/10] + [2/10] = −[3/10]}', '{[a/b] + [c/b] = [a + c/b]}', 'El denominador no se suma: dice el tamaño de cada paso.'],
    ['Restar', 'Restar un número es sumar su opuesto.', '{[1/5] − [1/2] = [2/10] + (−[5/10]) = −[3/10]}', '{a − b = a + (−b)}', 'Restar un negativo es sumar: {2 − (−3) = 5}.']
  ],
  producto: [
    ['Multiplicar fracciones', 'Se multiplica arriba con arriba y abajo con abajo.', '{[2/7] × [3/5] = [6/35]}', '{[a/b] × [c/d] = [a × c/b × d]}', ''],
    ['El signo del producto', 'Si un solo factor es negativo, da negativo. Si son los dos, da positivo.', '{(−[1/2]) × [3/4] = −[3/8]}<br>{(−[1/2]) × (−[3/4]) = [3/8]}', '{(−a) × b = −(a × b)}<br>{(−a) × (−b) = a × b}', ''],
    ['Qué pasa en la recta', 'Multiplicar agranda o achica la distancia al 0. Si el factor es negativo, además pasa al otro lado.', 'Por {−[1/2]}: de A a B, la mitad de la distancia. De B a C, el reflejo.', '', '']
  ],
  desigualdad: [
    ['Multiplicar por un positivo', 'El orden queda igual.', '{−3 < 2}. Por 5: {−15 < 10}.', 'Si {a < b} y {c > 0}: {a × c < b × c}.', ''],
    ['Multiplicar por un negativo', 'El orden se da vuelta. Hay que cambiar el signo de la desigualdad.', '{−2 < 1}. Por −2: {4 > −2}.', 'Si {a < b} y {c < 0}: {a × c > b × c}.', 'Es lo que más se olvida al resolver.'],
    ['Qué quiere decir menor', 'Un número es menor que otro si para llegar al otro hay que moverse a la derecha.', '{−3 < 2} porque {2 − (−3) = 5}, que es positivo.', '{a < b} cuando {b − a > 0}.', '']
  ],
  division: [
    ['El inverso', 'Es el número que multiplicado por el tuyo da 1. Se da vuelta la fracción y se deja el signo.', '{(−[4/9]) × (−[9/4]) = 1}', '{[a/b] × [b/a] = 1}, con {a} y {b} distintos de 0', 'No es lo mismo que el opuesto. El 0 no tiene inverso.'],
    ['Dividir', 'Se multiplica por el inverso del segundo número.', '{[3/10] ÷ (−[2/5]) = [3/10] × (−[5/2]) = −[3/4]}', '{[a/b] ÷ [c/d] = [a/b] × [d/c]}', 'Se da vuelta solo el divisor.'],
    ['No se divide por 0', 'Habría que buscar un número que por 0 dé otro, y todo número por 0 da 0.', '{5 ÷ 0} no tiene resultado. {0 ÷ 5 = 0}, sí.', '', '']
  ]
};
CAPS[1].figs = { orden: 1, producto: 2, desigualdad: 1 };
