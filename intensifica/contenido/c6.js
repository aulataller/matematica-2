// Capítulo 6
CAPS[6] = (() => {
const y = '<i>y</i>', nz = (a, b) => { let v; do v = azar(a, b); while (!v); return v; };
const co = a => a === 1 ? x : a === -1 ? `−${x}` : typeof a === 'number' ? `${n(a)}${x}` : `${a}${x}`;
const lin = (a, b) => !a ? n(b) : `${co(a)}${b ? mas(b) : ''}`, rec = (a, b) => m(`${y} = ${lin(a, b)}`);
const par = (a, b) => `(${n(a)}; ${n(b)})`;
const s = (a, b) => (a < 0 ? '−' : '') + (b === 1 ? abs(a) : fr(Math.abs(a), b));              // fracción con el signo adelante
const irr = () => { let a, b; do { a = nz(-7, 7); b = azar(2, 7); } while (mcd(Math.abs(a), b) > 1); return [a, b]; };
return {
  num: 6, titulo: 'Función lineal, rectas y proporcionalidad inversa', corto: 'función lineal y rectas', neg: true,
  mapa: [['recta', 'inversa'], ['puntos', 'hiperbola'], ['paralelas', 'grafico'], ['funcion', 'modulo']],
  fuera: 'Quedan en el libro la prueba de que por dos puntos pasa una sola función lineal (sección 1.1, páginas 74 y 75), la del ángulo recto (sección 3, páginas 80 y 81) y la simetría del gráfico de la proporcionalidad inversa (sección 5.1, páginas 86 y 87).',
  previo: 'Este capítulo usa las <a href="#5/soluciones">ecuaciones</a> y las <a href="#5/inecuaciones">inecuaciones</a> (capítulo 5), y la proporcionalidad de Matemática 1 (capítulos 7 y 9).',
  pregunta: 'una rampa sube 2 cuadraditos por cada 3 que avanza. ¿Cómo es la que forma un ángulo recto con ella?',

  temas: [
    {
      id: 'recta', t: 'Qué dicen m y b', sec: 'Sección 1', pag: '72 y 73', antes: [],
      meta: 'Leer una función lineal: dónde empieza y cuánto cambia.',
      esencial: [
        [`Una función lineal se escribe ${m(`${y} = <i>m</i>${x} + <i>b</i>`)}.`, 'Su gráfico es una recta.'],
        [`${m('<i>b</i>')} es la salida cuando ${x} vale 0.`, 'Es el punto donde la recta corta el eje vertical. Se llama ordenada al origen.'],
        [`${m('<i>m</i>')} es la pendiente: lo que cambia la salida cuando ${x} aumenta 1.`, ''],
        ['Pendiente positiva, la recta sube. Negativa, baja. Si es 0, es horizontal.', ''],
        [`Si ${m('<i>b</i> = 0')}, es una proporcionalidad.`, 'La recta pasa por el origen.']
      ],
      fig: () => ejes({ ex: [0, 6, 1], ey: [0, 14, 2], alto: 180, curvas: [[u => 2 * u + 1]], rectas: [[2, 5, 4, 5, 'eje'], [4, 5, 4, 9, 'eje']], puntos: [[0, 1, 'b = 1', 12, 3], [2, 5, ''], [4, 9, '']], textos: [[3, 3.9, 'avanza 2'], [5, 6.7, 'sube 4']], nx: 'x', ny: 'y', rot: 'Recta y = 2x + 1. Corta el eje vertical en 1; entre 2 y 4 avanza 2 y sube 4' }),
      ejemplo: {
        t: `Una vela mide 18 cm y se acorta 2 cm por hora. ¿Qué función da su altura?`,
        pasos: [
          ['<i>b</i> = 18', 'Es la altura en la hora 0.'],
          ['<i>m</i> = −2', 'Por cada hora, la altura baja 2: la pendiente es negativa.'],
          [`${y} = −2${x} + 18`, 'La altura después de una cantidad de horas.'],
          ['−2 · 5 + 18 = 8', 'Por ejemplo, a las 5 horas mide 8 cm.']
        ]
      },
      cuidado: `En ${rec(-2, 18)}, la pendiente es −2, con su signo. No es 18 ni 2.`,
      videos: [['proporcional-y-recta', 'De la proporcionalidad a la recta']],
      ej: [
        {
          tipo: 'num', ini: [-3, 8], rnd: () => [nz(-8, 8), nz(-9, 9)],
          make: (a, b) => ({
            q: `¿Cuál es la pendiente de ${rec(a, b)}?`, r: a,
            pistas: [`La pendiente es el número que multiplica a ${x}.`, `¿Cuánto cambia la salida cuando ${x} aumenta 1?`],
            err: [[b, 'Esa es la ordenada al origen.'], [-a, 'Revisá el signo.']].filter(e => e[0] !== a),
            por: `Cada vez que ${x} aumenta 1, la salida cambia ${n(a)}. Con ${x} igual a 0 da ${n(b)}.`
          })
        },
        {
          tipo: 'num', ini: [-4, 9, -2], rnd: () => [nz(-7, 7), nz(-9, 9), nz(-6, 6)],
          make: (a, b, u) => ({
            q: `¿Cuánto da ${rec(a, b)} cuando ${x} vale ${n(u)}?`, r: a * u + b,
            pistas: [`Reemplazá ${x} por ${n(u)}.`, m(`${n(a)} · ${p(u)}${mas(b)}`)],
            err: [[a * u - b, 'Revisá el signo del último término.'], [-a * u + b, 'Revisá el signo del producto.']],
            por: `${m(`${n(a)} · ${p(u)}${mas(b)} = ${n(a * u + b)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: '¿Cuál es la ecuación de esta recta?' + ejes({ ex: [-3, 4, 1], ey: [-3, 5, 1], alto: 180, curvas: [[u => 3 - u]], puntos: [[0, 3, ''], [3, 0, '']], nx: 'x', ny: 'y', rot: 'Recta que corta el eje vertical en 3 y el horizontal en 3' }), ok: 1, ops: [rec(1, 3), rec(-1, 3), rec(3, -1)],
            pistas: ['¿Dónde corta el eje vertical?', '¿Sube o baja? ¿Cuánto por cada unidad que avanza?'],
            err: [[0, 'La recta baja: la pendiente es negativa.'], [2, 'Están cambiadas la pendiente y la ordenada al origen.']],
            por: 'Corta el eje vertical en 3 y baja 1 por cada unidad.'
          })
        },
        {
          tipo: 'num', ini: [45, 3, 6], rnd: () => [azar(8, 15) * 5, azar(2, 5), azar(3, 7)],
          make: (b, a, t) => ({
            q: `Un termo tiene agua a ${b} °C y se enfría ${a} °C por hora. ¿Qué temperatura tiene a las ${t} horas?`, r: b - a * t, u: '°C',
            pistas: ['¿La pendiente es positiva o negativa?', rec(-a, b)],
            err: [[b + a * t, 'Se enfría: la temperatura baja.'], [a * t, 'Eso es lo que bajó. ¿Cuánto queda?']],
            por: `${m(`−${a} · ${t} + ${b} = ${b - a * t}`)}.`
          })
        },
        {
          tipo: 'txt', q: `¿Qué tienen en común las rectas ${rec(4, 0)} y ${rec(4, -3)}? ¿En qué se diferencian? ¿Cuál es una proporcionalidad?`,
          modelo: 'Tienen la misma pendiente, 4: las dos suben 4 por cada unidad. La primera pasa por el origen y es una proporcionalidad. La segunda es la misma recta, corrida 3 hacia abajo.',
          mirar: ['Habla de la pendiente igual.', 'Dice cuál pasa por el origen.']
        }
      ]
    },
    {
      id: 'puntos', t: 'La recta por dos puntos', sec: 'Secciones 1 a 1.3', pag: '73 a 77', antes: ['recta'],
      meta: 'Calcular la pendiente entre dos puntos y escribir la ecuación.',
      esencial: [
        ['La pendiente es el cambio de la salida dividido por el de la entrada.', m(`<i>m</i> = ${fr('Δ<i>y</i>', 'Δ<i>x</i>')}`)],
        ['Los dos cambios se recorren en el mismo sentido.', ''],
        ['Con la pendiente y un punto se encuentra la parte fija.', `Se reemplaza el punto en ${m(`${y} = <i>m</i>${x} + <i>b</i>`)}.`],
        [`También sirve ${m(`${y} = <i>m</i>(${x} − ${x}<sub>0</sub>) + ${y}<sub>0</sub>`)}.`, ''],
        [`Una recta vertical no tiene pendiente.`, `Su ecuación es, por ejemplo, ${m(`${x} = 5`)}.`]
      ],
      fig: () => ejes({ ex: [-3, 5, 1], ey: [-4, 6, 2], alto: 190, curvas: [[u => 3 - 2 * u]], rectas: [[-1, 5, 3, 5, 'eje'], [3, 5, 3, -3, 'eje']], puntos: [[-1, 5, '', 0, 0], [3, -3, '', 0, 0]], textos: [[1.5, 5.4, 'avanza 4'], [4.1, 1, 'baja 8']], nx: 'x', ny: 'y', rot: 'Recta que pasa por (−1; 5) y (3; −3): avanza 4 y baja 8' }),
      ejemplo: {
        t: 'Escribir la recta que pasa por (−1; 5) y (3; −3)',
        pasos: [
          ['Δ<i>x</i> = 3 − (−1) = 4', 'Lo que avanza, del primero al segundo.'],
          ['Δ<i>y</i> = −3 − 5 = −8', 'Lo que cambia la salida, en el mismo sentido.'],
          [`<i>m</i> = ${fr('−8', 4)} = −2`, 'La pendiente.'],
          ['5 = −2 · (−1) + <i>b</i>', 'Reemplazamos el primer punto.'],
          [`${y} = −2${x} + 3`, `De ${m('5 = 2 + <i>b</i>')} sale 3. Con el otro punto: ${m('−2 · 3 + 3 = −3')}.`]
        ]
      },
      cuidado: 'Si restás las salidas en un orden y las entradas en el otro, la pendiente queda con el signo cambiado.',
      videos: [['dos-puntos-una-recta', 'La recta por dos puntos']],
      ej: [
        {
          tipo: 'num', ini: [-2, 7, 1, -5], rnd: () => { const a = nz(-6, 6), u = azar(-5, 3), v = u + azar(2, 5), b = azar(-5, 8); return [u, a * u + b, v, a * v + b]; },
          make: (u, v, w, z) => ({
            q: `¿Qué pendiente tiene la recta que pasa por ${m(par(u, v))} y ${m(par(w, z))}?`, r: (z - v) / (w - u),
            pistas: [`¿Cuánto cambia ${x}? ¿Cuánto cambia ${y}?`, `Avanza ${w - u} y la salida cambia ${n(z - v)}.`],
            err: [[-(z - v) / (w - u), 'Un cambio quedó al revés del otro.'], [(w - u) / (z - v), 'Dividiste al revés: la salida va arriba.'], [z - v, 'Falta dividir por lo que avanza.']].filter(e => Number.isFinite(e[0])),
            por: `${m(`${fr(z - v, w - u)} = ${n((z - v) / (w - u))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [3, -5, 4], rnd: () => { let a, u; a = nz(-6, 6); u = nz(-6, 6); return [a, u, azar(-9, 9)]; },
          make: (a, u, v) => ({
            q: `Una recta de pendiente ${n(a)} pasa por ${m(par(u, v))}. ¿Cuál es su ordenada al origen?`, r: v - a * u,
            pistas: [`Reemplazá en ${m(`${y} = ${co(a)} + <i>b</i>`)}.`, m(`${n(v)} = ${n(a)} · ${p(u)} + <i>b</i>`)],
            err: [[v + a * u, `Para despejar hay que restar ${n(a * u)} en los dos miembros.`], [v, 'Esa es la salida en el punto, no en el 0.']],
            por: `${m(`${n(v)} − ${p(a * u)} = ${n(v - a * u)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [-4, 2, 5], rnd: () => { const u = nz(-7, 7); let v; do v = nz(-7, 7); while (v === u); return [u, v, azar(1, 6)]; },
          make: (u, v, d) => ({
            q: `¿Qué ecuación tiene la recta que pasa por ${m(par(u, v))} y ${m(par(u, v + d))}?`, ok: 2, ops: [m(`${y} = ${n(u)}`), m(`${y} = ${n(v)}`), m(`${x} = ${n(u)}`)],
            pistas: ['¿Qué coordenada no cambia?', 'La recta es vertical.'],
            err: [[0, 'Esa es horizontal: fija la segunda coordenada.'], [1, 'Esa es horizontal y pasa por uno solo de los puntos.']],
            por: `La primera coordenada es siempre ${n(u)}.`
          })
        },
        {
          tipo: 'op', ini: [2, 1, -3], rnd: () => [nz(-5, 5), nz(-6, 6), nz(-9, 9)],
          make: (a, u, v) => ({
            q: `Una recta tiene pendiente ${n(a)} y pasa por ${m(par(u, v))}. ¿Qué ecuación le corresponde?`, ok: 0, ops: [m(`${y} = ${n(a)}(${x}${mas(-u)})${mas(v)}`), m(`${y} = ${n(a)}(${x}${mas(u)})${mas(v)}`), m(`${y} = ${n(a)}(${x}${mas(-u)})${mas(-v)}`)],
            pistas: [`Al reemplazar ${x} por ${n(u)}, tiene que dar ${n(v)}.`, `¿Qué paréntesis vale 0 cuando ${x} es ${n(u)}?`],
            err: [[1, `Con ${x} igual a ${n(u)}, ese paréntesis no vale 0.`], [2, `Con ${x} igual a ${n(u)} da ${n(-v)}.`]],
            por: `Con ${n(u)} el paréntesis vale 0 y queda ${n(v)}.`
          })
        },
        {
          tipo: 'txt', q: `¿Están en una misma recta los puntos ${m('(−3; −1)')}, ${m('(0; 5)')} y ${m('(4; 12)')}? Explicá cómo lo decidís.`,
          modelo: `Calculo dos pendientes. Del primero al segundo avanza 3 y sube 6: 2. Del segundo al tercero avanza 4 y sube 7: 1,75. En una recta la pendiente es siempre la misma, así que no están alineados.`,
          mirar: ['Calcula la pendiente entre dos pares de puntos.', 'Usa que en una recta es siempre la misma.']
        }
      ]
    },
    {
      id: 'paralelas', t: 'Paralelas y perpendiculares', sec: 'Secciones 2 y 3', pag: '78 a 82', antes: ['puntos'],
      meta: 'Reconocer y escribir rectas paralelas y perpendiculares con la pendiente.',
      esencial: [
        ['Las paralelas tienen la misma pendiente.', 'Y distinta parte fija. Si también es igual, son la misma recta.'],
        ['Si las pendientes son distintas, se cortan una sola vez.', 'Aunque sean muy parecidas.'],
        ['En las perpendiculares, el producto de las pendientes es −1.', ''],
        ['Se da vuelta la fracción y se cambia el signo.', `De ${s(3, 4)} se pasa a ${s(-4, 3)}.`],
        ['Las horizontales son perpendiculares a las verticales.', 'Con ellas, la regla del producto no se usa.']
      ],
      fig: () => ejes({ ex: [-4, 5, 1], ey: [-1, 5, 1], igual: true, rectas: [[0, 0, 4, 1, 'gr'], [0, 0, -1, 4, 'gr'], [4, 0, 4, 1, 'eje'], [-1, 0, -1, 4, 'eje']], puntos: [[4, 1, '(4; 1)', -4, -12], [-1, 4, '(−1; 4)', -48, 0]], rot: 'El segmento hasta (4; 1) gira un cuarto de vuelta y termina en (−1; 4)' }),
      ejemplo: {
        t: `Escribir la perpendicular a ${rec(fr(1, 4), 2)} que pasa por (1; 3)`,
        pasos: [
          [`${fr(1, 4)} → −4`, 'Damos vuelta la fracción y cambiamos el signo. Es el giro del dibujo.'],
          [`${fr(1, 4)} · (−4) = −1`, 'Comprobamos el producto.'],
          ['3 = −4 · 1 + <i>b</i>', 'Reemplazamos el punto.'],
          [`${y} = −4${x} + 7`, 'La parte fija es 7.']
        ]
      },
      cuidado: `Para una perpendicular hay que hacer las dos cosas: dar vuelta y cambiar el signo. A ${rec(3, 0)} no le corresponde ${rec(-3, 0)}.`,
      videos: [['casi-paralelas', '¿Paralelas o casi?'], ['giro-de-una-recta', 'Un giro de 90°']],
      ej: [
        {
          tipo: 'op', ini: [4, -7, 2], rnd: () => { const a = nz(-7, 7), b = nz(-9, 9); let c; do c = nz(-9, 9); while (c === b); return [Math.abs(a) === 1 ? 2 * a : a, b, c]; },
          make: (a, b, c) => ({
            q: `¿Cuál es paralela a ${rec(a, b)}?`, ok: 1, ops: [rec(-a, b), rec(a, c), m(`${y} = ${s(-1 * Math.sign(a), Math.abs(a))}${x}${mas(c)}`)],
            pistas: ['¿Qué tienen igual dos paralelas?', `La pendiente es ${n(a)}.`],
            err: [[0, 'Tiene la misma ordenada al origen, pero otra pendiente: se cortan en el eje vertical.'], [2, 'Esa es perpendicular.']],
            por: 'Tiene la misma pendiente y otra parte fija.'
          })
        },
        {
          tipo: 'num', ini: [-5, 3], rnd: irr,
          make: (a, b) => ({
            q: `Una recta tiene pendiente ${s(a, b)}. ¿Qué pendiente tiene una perpendicular?`, r: F(-b * Math.sign(a), Math.abs(a)),
            pistas: ['El producto de las dos pendientes tiene que dar −1.', 'Da vuelta la fracción y cambiale el signo.'],
            err: [[F(b * Math.sign(a), Math.abs(a)), 'Falta cambiar el signo.'], [F(-a, b), 'Falta dar vuelta la fracción.'], [F(a, b), 'Esa es la pendiente de una paralela.']],
            por: `${a < 0 ? 'Tiene que ser positiva' : 'Tiene que ser negativa'}: el producto da −1.`
          })
        },
        {
          tipo: 'num', ini: [3, 2, -4], rnd: () => [nz(-5, 5), nz(-6, 6), nz(-9, 9)],
          make: (a, u, v) => ({
            q: `La paralela a ${rec(a, 1)} que pasa por ${m(par(u, v))} se escribe ${m(`${y} = ${co(a)} + <i>b</i>`)}. ¿Cuánto vale <i>b</i>?`, r: v - a * u,
            pistas: ['La pendiente es la misma. Reemplazá el punto.', m(`${n(v)} = ${n(a)} · ${p(u)} + <i>b</i>`)],
            err: [[1, 'Esa es la de la recta dada. La paralela tiene otra.'], [v + a * u, `Hay que restar ${n(a * u)} en los dos miembros.`]],
            por: `${m(`${n(v)} − ${p(a * u)} = ${n(v - a * u)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [3, -2, 1, 6], rnd: () => { const a = nz(-5, 6), z = nz(-5, 6); let c; do c = nz(-5, 6); while (c === a); const b = azar(-6, 6); return [a, b, c, (a - c) * z + b]; },
          make: (a, b, c, d) => ({
            q: `¿Para qué valor de ${x} se cortan ${rec(a, b)} y ${rec(c, d)}?`, r: (d - b) / (a - c),
            pistas: ['En el corte, las dos salidas son iguales.', m(`${lin(a, b)} = ${lin(c, d)}`)],
            err: [[-(d - b) / (a - c), 'Revisá los signos al juntar términos.']],
            por: `En ${m(`${x} = ${n((d - b) / (a - c))}`)} las dos dan ${n(a * (d - b) / (a - c) + b)}.`
          })
        },
        {
          tipo: 'txt', q: `Las rectas ${rec(2, 1)} y ${m(`${y} = 2,01${x} − 5`)} parecen paralelas en la pantalla. ¿Lo son? ¿Cómo lo sabés sin dibujarlas?`,
          modelo: `No: sus pendientes son distintas, 2 y 2,01. Se cortan una vez, donde ${m(`2${x} + 1 = 2,01${x} − 5`)}. Queda ${m(`6 = 0,01${x}`)}, así que es en 600: muy lejos para la pantalla.`,
          mirar: ['Compara las pendientes.', 'Dice que se cortan una sola vez, aunque sea lejos.']
        }
      ]
    },
    {
      id: 'grafico', t: 'Ceros y comparaciones', sec: 'Secciones 4 y 4.1', pag: '82 a 84', antes: ['puntos'],
      meta: 'Leer en el gráfico cuándo una función vale 0, es positiva o supera a otra.',
      esencial: [
        [`El cero es la entrada donde la salida vale 0.`, 'Ahí la recta corta el eje horizontal.'],
        ['Arriba del eje, la función es positiva. Abajo, negativa.', ''],
        ['Una función supera a otra donde su recta está más arriba.', 'El borde es el punto donde se cortan.'],
        ['En un problema, fijate qué entradas tienen sentido.', 'Un tiempo, por ejemplo, no es negativo.']
      ],
      fig: () => ejes({ ex: [-1, 7, 1], ey: [-2, 8, 2], alto: 190, curvas: [[u => 6 - u], [u => 2 * u - 3]], puntos: [[3, 3, '(3; 3)', 12, 4], [6, 0, '']], textos: [[0.9, 6.3, 'f'], [4.6, 7.2, 'g']], nx: 'x', ny: 'y', rot: 'Las rectas f y g se cortan en (3; 3). Después de 3, g queda arriba. El cero de f es 6' }),
      ejemplo: {
        t: `${m(`<i>f</i>(${x}) = −${x} + 6`)} y ${m(`<i>g</i>(${x}) = 2${x} − 3`)}. ¿Cuál es el cero de <i>f</i>? ¿Cuándo es mayor <i>g</i>?`,
        pasos: [
          [`−${x} + 6 = 0`, 'El cero de la primera es 6.'],
          [`2${x} − 3 > −${x} + 6`, 'Queremos que la segunda supere a la primera.'],
          [`3${x} > 9`, `Sumamos ${x} y 3 a los dos miembros.`],
          [`${x} > 3`, 'Dividimos por 3, positivo. En el gráfico, a la derecha del corte.']
        ]
      },
      cuidado: 'El cero no es la salida en 0. Es la entrada que da 0.',
      videos: [['cual-esta-arriba', '¿Cuál está más arriba?']],
      ej: [
        {
          tipo: 'num', ini: [-4, 28], rnd: () => { const a = nz(-8, 8); return [a, -a * nz(-7, 9)]; },
          make: (a, b) => ({
            q: `¿Cuál es el cero de ${m(`<i>f</i>(${x}) = ${lin(a, b)}`)}?`, r: -b / a,
            pistas: ['¿Con qué entrada la salida es 0?', m(`${lin(a, b)} = 0`)],
            err: [[b, 'Esa es la salida en 0. El cero es la entrada que da 0.'], [b / a, `Revisá el signo: reemplazá y fijate si da 0.`]],
            por: `${m(`${n(a)} · ${p(-b / a)}${mas(b)} = 0`)}.`
          })
        },
        {
          tipo: 'op', ini: [-2, 5], rnd: () => [elegir(-1, 1) * azar(2, 6), nz(-6, 7)],
          make: (a, z) => {
            const ok = a > 0 ? 1 : 0; return {
              q: `El cero de ${m(`<i>f</i>(${x}) = ${lin(a, -a * z)}`)} es ${n(z)}. ¿Dónde es positiva?`, ok, ops: [m(`${x} < ${n(z)}`), m(`${x} > ${n(z)}`), 'En todos los números'],
              pistas: ['¿La recta sube o baja?', `Probá con ${n(z + 1)}.`],
              err: [[1 - ok, `La recta ${a > 0 ? 'sube: es positiva después del cero' : 'baja: es positiva antes del cero'}.`], [2, 'La recta corta el eje: de un lado es negativa.']],
              por: `La pendiente es ${a > 0 ? 'positiva: la recta sube y queda arriba del eje a la derecha del cero' : 'negativa: la recta baja y queda arriba del eje a la izquierda del cero'}.`
            };
          }
        },
        {
          tipo: 'num', ini: [90, 15], rnd: () => { const k = azar(4, 15), h = azar(5, 9); return [k * h, k]; },
          make: (c, k) => ({
            q: `Una batería tiene carga para ${c} km y una bicicleta eléctrica gasta ${k} km por hora de uso. ¿A las cuántas horas se queda sin carga?`, r: c / k,
            pistas: [`La carga es ${m(`${c} − ${k}${x}`)}.`, '¿Con qué entrada da 0?'],
            err: [[c - k, 'Restaste una sola hora.'], [c * k, 'Hay que ver cuántas veces entra el gasto en la carga.']],
            por: `${m(`${c} − ${k} · ${c / k} = 0`)}.`
          })
        },
        {
          tipo: 'num', ini: [6000, 900, 2400, 1500], rnd: () => { const z = azar(4, 9), a = azar(5, 12) * 100, d = azar(2, 6) * 100, c = azar(10, 30) * 100; return [c + d * z, a, c, a + d]; },
          make: (b, a, d, c) => ({
            q: `Una canilla llena un tanque que ya tenía ${n(b)} L, a ${n(a)} L por hora. Otra llena uno que tenía ${n(d)} L, a ${n(c)} L por hora. ¿A las cuántas horas tienen lo mismo?`, r: (b - d) / (c - a), u: 'h',
            pistas: ['Escribí una función para cada tanque e igualalas.', m(`${n(b)} + ${n(a)}${x} = ${n(d)} + ${n(c)}${x}`)],
            err: [[(b + d) / (c + a), 'Los litros iniciales y los ritmos se restan, no se suman.'], [(b - d) / a, 'Usaste un solo ritmo. Importa cuánto le descuenta el segundo por hora.']].filter(e => Math.abs(e[0] * 1e4 - Math.round(e[0] * 1e4)) < 1e-6),
            por: `La diferencia es de ${n(b - d)} L y se achica ${n(c - a)} L por hora. Después, el segundo tiene más.`
          })
        },
        {
          tipo: 'txt', q: 'Dos funciones lineales tienen pendientes distintas. ¿Puede pasar que la primera empiece arriba, quede abajo y vuelva a quedar arriba?',
          modelo: 'No. Dos rectas con pendientes distintas se cortan una sola vez. Antes del corte está arriba una y después, la otra. Para cambiar dos veces tendrían que cortarse dos veces.',
          mirar: ['Usa que se cortan una sola vez.', 'Relaciona cada cambio con un corte.']
        }
      ]
    },
    {
      id: 'inversa', t: 'Proporcionalidad inversa', sec: 'Secciones 5 a 5.2', pag: '85 a 88', antes: [],
      meta: 'Reconocer cuándo se conserva el producto y leer el gráfico.',
      esencial: [
        [`En ${m(`${y} = ${fr(8, x)}`)}, el producto es siempre 8.`, `Por ejemplo, ${m('(2; 4)')} y ${m('(4; 2)')}.`],
        ['Si una cantidad se duplica, la otra se parte por la mitad.', ''],
        ['El gráfico no es una recta: son dos ramas.', 'Una con las dos coordenadas positivas y otra con las dos negativas.'],
        ['No corta los ejes.', 'Si una coordenada fuera 0, el producto sería 0.']
      ],
      fig: () => ejes({ ex: [-8, 8, 2], ey: [-8, 8, 2], alto: 230, curvas: [[u => u < 0 ? 8 / u : NaN], [u => u > 0 ? 8 / u : NaN]], puntos: [[2, 4, '(2; 4)', 8, -6], [4, 2, '(4; 2)', 8, -6], [-2, -4, ''], [-4, -2, '']], nx: 'x', ny: 'y', rot: 'Gráfico de 8 dividido x: dos ramas, una con coordenadas positivas y otra con negativas' }),
      ejemplo: {
        t: 'Un rectángulo tiene 20 cm² de área. ¿Cuánto mide el ancho según el largo?',
        pasos: [
          [`${x}${y} = 20`, 'Largo por ancho da el área.'],
          [`${y} = ${fr(20, x)}`, `Dividimos por ${x}, que no es 0.`],
          ['5 · 4 = 20', 'Con 5 cm de largo, 4 cm de ancho.'],
          ['10 · 2 = 20', 'Con el doble de largo, la mitad de ancho. Solo sirven medidas positivas.']
        ]
      },
      cuidado: 'Que una cantidad suba y la otra baje no alcanza. En la inversa, el producto tiene que ser siempre el mismo.',
      videos: [['producto-constante', 'El producto siempre es 12']],
      ej: [
        {
          tipo: 'num', ini: [24, -6], rnd: () => { const k = elegir(24, 30, 36, 40, 60); return [k, elegir(...divisores(k).slice(1, -1)) * elegir(-1, 1)]; },
          make: (k, u) => ({
            q: `¿Cuánto da ${m(`${y} = ${fr(k, x)}`)} cuando ${x} vale ${n(u)}?`, r: k / u,
            pistas: [`¿Qué número por ${n(u)} da ${k}?`, u < 0 ? 'Los dos tienen que tener el mismo signo.' : 'Dividí.'],
            err: [[-k / u, 'Revisá el signo: el producto tiene que ser positivo.'], [k * u, 'Multiplicaste. Hay que dividir.'], [k - u, 'Restaste. Lo que se conserva es el producto.']],
            por: `${m(`${p(u)} · ${p(k / u)} = ${k}`)}.`
          })
        },
        {
          tipo: 'num', ini: [6, 10, 4], rnd: () => { const [a, b, c] = elegir([4, 15, 6], [8, 9, 6], [5, 12, 10], [3, 20, 4], [6, 14, 7], [10, 6, 12], [9, 4, 6]); return [a, b, c]; },
          make: (a, b, c) => ({
            q: `${a} personas pintan una escuela en ${b} días. Si todas trabajan al mismo ritmo, ¿en cuántos días la pintan ${c}?`, r: a * b / c, u: 'días',
            pistas: ['¿Con más personas se tarda más o menos?', `El trabajo total es ${m(`${a} · ${b} = ${a * b}`)} días de una persona.`],
            err: [[b * c / a, 'Lo trataste como proporcionalidad directa.'], [b + a - c, 'Se conserva el producto, no la suma.']].filter(e => Math.abs(e[0] * 1e4 - Math.round(e[0] * 1e4)) < 1e-6),
            por: `${m(`${a * b} ÷ ${c} = ${a * b / c}`)}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: '¿Qué tabla es de proporcionalidad inversa?', ok: 2, ops: [tabla(null, [['x', 1, 2, 4], ['y', 9, 8, 6]], 'llana'), tabla(null, [['x', 1, 2, 4], ['y', 3, 6, 12]], 'llana'), tabla(null, [['x', 1, 2, 4], ['y', 28, 14, 7]], 'llana')],
            pistas: ['Multiplicá cada par.', '¿En cuál da siempre lo mismo?'],
            err: [[0, 'Se conserva la suma, no el producto: es una función lineal.'], [1, 'Es directa: se conserva el cociente.']],
            por: `${m('1 · 28')}, ${m('2 · 14')} y ${m('4 · 7')} dan 28.`
          })
        },
        {
          tipo: 'op', ini: [15], rnd: () => [elegir(10, 15, 18, 21, 28, 35)],
          make: k => ({
            q: `¿Por qué el gráfico de ${m(`${y} = ${fr(k, x)}`)} no corta el eje vertical?`, ok: 0, ops: [`Porque ningún número por 0 da ${k}`, `Porque lo corta en ${k}`, 'Porque es una recta paralela al eje'],
            pistas: [`En el eje vertical, ${x} vale 0.`, `¿Puede ser ${m(`0 · ${y} = ${k}`)}?`],
            err: [[1, `Con ${x} igual a 0 no se puede dividir.`], [2, 'No es una recta: son dos ramas curvas.']],
            por: `Un producto con un factor 0 da 0, nunca ${k}.`
          })
        },
        {
          tipo: 'txt', q: `¿Por qué no se pueden unir con una regla los puntos ${m('(1; 8)')}, ${m('(2; 4)')} y ${m('(4; 2)')} de ${m(`${y} = ${fr(8, x)}`)}?`,
          modelo: 'Del primero al segundo la pendiente es −4. Del segundo al tercero avanza 2 y baja 2: es −1. En una recta la pendiente es siempre la misma, así que no están alineados: el gráfico es una curva.',
          mirar: ['Compara dos pendientes.', 'Concluye que no es una recta.']
        }
      ]
    },
    {
      id: 'hiperbola', t: 'Asíntotas y corrimientos', sec: 'Sección 5.3', pag: '88 y 89', antes: ['inversa'],
      meta: 'Encontrar el dominio y las asíntotas de una hipérbola corrida.',
      esencial: [
        ['El gráfico de la proporcionalidad inversa se llama hipérbola.', ''],
        ['Una asíntota es una recta a la que la curva se acerca tanto como se quiera, sin tocarla.', `Las de ${m(`${y} = ${fr(10, x)}`)} son los dos ejes.`],
        ['Si se suma un número a la salida, la curva sube.', `La asíntota horizontal de ${m(`${y} = ${fr(10, x)} + 3`)} es ${m(`${y} = 3`)}.`],
        [`Si se le resta un número a ${x}, la curva se corre a la derecha.`, `La asíntota vertical de ${m(`${y} = ${fr(10, `${x} − 2`)}`)} es ${m(`${x} = 2`)}.`],
        ['La entrada que hace 0 el denominador no está en el dominio.', '']
      ],
      fig: () => ejes({ ex: [-8, 12, 2], ey: [-10, 10, 5], alto: 220, curvas: [[u => u < 2 ? 10 / (u - 2) : NaN], [u => u > 2 ? 10 / (u - 2) : NaN]], rectas: [[2, -10, 2, 10, 'eje']], puntos: [[4, 5, '(4; 5)', 9, -4], [7, 2, '(7; 2)', 2, -9]], textos: [[4.3, -8.6, 'x = 2']], nx: 'x', ny: 'y', rot: 'Hipérbola 10 dividido x menos 2. La recta vertical x = 2 es una asíntota; el eje horizontal es la otra' }),
      ejemplo: {
        t: `¿Qué dominio y qué asíntotas tiene ${m(`${y} = ${fr(10, `${x} − 2`)}`)}?`,
        pasos: [
          [`${x} − 2 = 0`, 'No se puede dividir por 0. Eso pasa cuando la entrada es 2.'],
          ['Dominio', 'Todos los números menos el 2.'],
          [`${x} = 2`, 'La asíntota vertical: la curva se corrió 2 a la derecha.'],
          [`${y} = 0`, `La horizontal. Con una entrada muy grande, como 1.002, la salida es ${m('10 ÷ 1.000 = 0,01')}: cerca de 0.`]
        ]
      },
      cuidado: `En ${m(`${fr(10, `${x} − 2`)}`)}, la asíntota vertical es ${m(`${x} = 2`)}, no −2. Buscá qué entrada hace 0 el denominador.`,
      videos: [['curva-que-se-corre', 'La curva que se corre']],
      ej: [
        {
          tipo: 'num', ini: [12, 5, 8], rnd: () => { const k = elegir(12, 18, 20, 24, 30), h = nz(-6, 6); let u; do u = h + elegir(-1, 1) * elegir(...divisores(k).slice(0, 5)); while (!u); return [k, h, u]; },
          make: (k, h, u) => ({
            q: `¿Cuánto da ${m(`${y} = ${fr(k, `${x}${mas(-h)}`)}`)} cuando ${x} vale ${n(u)}?`, r: k / (u - h),
            pistas: ['Primero calculá el denominador.', `El denominador es ${m(`${n(u)}${mas(-h)} = ${n(u - h)}`)}.`],
            err: [[k / u - h, 'Primero se resuelve todo el denominador y después se divide.'], [k / (u + h), 'Revisá el signo del denominador.']].filter(e => Number.isFinite(e[0]) && Math.abs(e[0] * 1e4 - Math.round(e[0] * 1e4)) < 1e-6 && e[0] !== k / (u - h)),
            por: `${m(`${k} ÷ ${p(u - h)} = ${n(k / (u - h))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [8, -3], rnd: () => [azar(2, 15), nz(-9, 9)],
          make: (k, h) => ({
            q: `¿Qué entrada no está en el dominio de ${m(`${y} = ${fr(k, `${x}${mas(-h)}`)}`)}?`, r: h,
            pistas: ['¿Por qué número no se puede dividir?', m(`${x}${mas(-h)} = 0`)],
            err: [[-h, `Con ${n(-h)}, el denominador da ${n(-2 * h)}, no 0.`], [0, `Con 0, el denominador da ${n(-h)}: se puede dividir.`]],
            por: `Con ${n(h)} el denominador es 0.`
          })
        },
        {
          tipo: 'op', ini: [5, -4], rnd: () => [azar(2, 12), nz(-8, 8)],
          make: (k, c) => ({
            q: `¿Cuál es la asíntota horizontal de ${m(`${y} = ${fr(k, x)}${mas(c)}`)}?`, ok: 2, ops: [m(`${x} = ${n(c)}`), m(`${y} = 0`), m(`${y} = ${n(c)}`)],
            pistas: [`Con ${x} muy grande, ¿a qué número se acerca ${m(fr(k, x))}?`, `A cada salida de ${m(fr(k, x))} se le ${c > 0 ? 'suma' : 'resta'} ${abs(c)}.`],
            err: [[0, 'Esa recta es vertical.'], [1, `Esa era la de ${m(fr(k, x))}. Toda la curva se movió ${abs(c)} para ${c > 0 ? 'arriba' : 'abajo'}.`]],
            por: `La fracción se acerca a 0, así que la salida se acerca a ${n(c)}.`
          })
        },
        {
          tipo: 'num', ini: [90000, 3000, 30], rnd: () => [elegir(60000, 90000, 120000), azar(4, 9) * 500, elegir(20, 30, 40, 50, 60)],
          make: (k, c, t) => ({
            q: `Hacer el diseño de una taza cuesta $${n(k)}, y cada taza, $${n(c)}. El diseño se reparte entre todas. Si se hacen ${t}, ¿cuántos pesos cuesta cada una?`, r: k / t + c,
            pistas: [`¿Cuánto del diseño le toca a cada taza?`, m(`${y} = ${fr(k, x)} + ${n(c)}`)],
            err: [[k / t, 'Esa es la parte del diseño. Falta lo que cuesta la taza.'], [(k + c) / t, 'Lo que cuesta cada taza no se reparte.'], [k + c, 'Falta repartir el diseño.']].filter(e => Math.abs(e[0] * 1e4 - Math.round(e[0] * 1e4)) < 1e-6),
            por: `${m(`${n(k / t)} + ${n(c)} = ${n(k / t + c)}`)}. Con más tazas baja, y se acerca a $${n(c)}.`
          })
        },
        {
          tipo: 'txt', q: `¿Por qué el gráfico de ${m(`${y} = ${fr(7, x)} + 3`)} nunca toca la recta ${m(`${y} = 3`)}?`,
          modelo: `Para que la salida sea 3, ${m(fr(7, x))} tendría que valer 0. Pero 7 dividido por un número nunca da 0. La salida se acerca a 3 tanto como se quiera, sin llegar.`,
          mirar: ['Dice que la fracción tendría que valer 0.', 'Explica por qué eso no pasa.']
        }
      ]
    },
    {
      id: 'funcion', t: 'Función, dominio e imagen', sec: 'Sección 1.4', pag: '77 y 78', antes: ['grafico'],
      meta: 'Decidir si una relación es una función y decir su dominio y su imagen.',
      esencial: [
        ['Una función le da a cada entrada una sola salida.', 'Dos entradas sí pueden tener la misma salida.'],
        ['El dominio son las entradas que admite.', ''],
        ['La imagen son las salidas que aparecen.', ''],
        ['Si una vertical corta el gráfico más de una vez, no es una función.', 'Esa entrada tendría más de una salida.'],
        ['Función discreta: puntos sueltos. Continua: se dibuja sin levantar el lápiz.', '']
      ],
      fig: () => ejes({ ex: [-1, 9, 1], ey: [-3, 3, 1], alto: 180, curvas: [[Array.from({ length: 61 }, (_, i) => [(i / 10 - 3) ** 2, i / 10 - 3])]], rectas: [[4, -3, 4, 3, 'eje']], puntos: [[4, 2, '(4; 2)', -8, -9], [4, -2, '(4; −2)', -8, 18]], nx: 'x', ny: 'y', rot: 'Una curva acostada. La vertical por 4 la corta en 2 y en −2: no es una función' }),
      ejemplo: {
        t: `Una combi sale con 60 L y gasta 12 L por hora. ${m(`<i>f</i>(${x}) = 60 − 12${x}`)} da los litros que quedan. ¿Qué dominio y qué imagen tiene?`,
        pasos: [
          ['<i>f</i>(2) = 60 − 24 = 36', 'A las 2 horas quedan 36 L. En cada momento hay una sola cantidad: es una función.'],
          [`60 − 12${x} = 0`, 'El tanque se vacía a las 5 horas.'],
          ['Dominio: de 0 a 5', 'Las horas en que la combi puede andar.'],
          ['Imagen: de 0 a 60', 'Los litros que aparecen. Pasa por todos, así que es continua.']
        ]
      },
      cuidado: 'Que dos entradas tengan la misma salida está permitido. Lo que no puede pasar es que una entrada tenga dos salidas.',
      videos: [['una-sola-salida', 'Una sola salida']],
      ej: [
        {
          tipo: 'num', ini: [-4, 5], rnd: () => [-azar(2, 9), nz(-9, 9)],
          make: (u, b) => ({
            q: `${m(`<i>f</i>(${x}) = ${pot(x, 2)}${mas(b)}`)}. ¿Cuánto es ${m(`<i>f</i>(${n(u)})`)}?`, r: u * u + b,
            pistas: [`Reemplazá ${x} por ${n(u)}, entre paréntesis.`, m(`${pot(u, 2)}${mas(b)}`)],
            err: [[-u * u + b, 'El cuadrado de un negativo es positivo.'], [2 * u + b, 'Elevar al cuadrado no es multiplicar por 2.']].filter(e => e[0] !== u * u + b),
            por: `${m(`${u * u}${mas(b)} = ${n(u * u + b)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 7)],
          make: t => {
            const [a, si] = [['A cada autor, los libros que escribió', 0], ['A cada libro, su cantidad de páginas', 1], ['A cada persona, sus hermanos', 0], ['A cada número, su doble', 1], ['A cada estudiante, su edad en años', 1], ['A cada número positivo, los números que tienen ese valor absoluto', 0], ['A cada día del mes pasado, la temperatura máxima en tu ciudad', 1], ['A cada talle, las personas que lo usan', 0]][t];
            const no = 'Hay entradas que tienen más de una salida.', s = 'Cada entrada tiene una sola salida.'; return {
              q: `¿Es una función? <b>${a}</b>.`, ok: si ? 0 : 1, ops: ['Sí', 'No, porque una entrada puede tener varias salidas', 'No, porque varias entradas pueden tener la misma salida'],
              pistas: ['Elegí una entrada. ¿Cuántas salidas le tocan?', 'Fijate solo en las entradas que tienen más de una salida.'],
              err: [[si ? 1 : 0, si ? s : no], [2, `Eso está permitido. ${si ? s : no}`]], por: si ? s : no
            };
          }
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: '¿Qué tabla es de una función?', ok: 1, ops: [tabla(null, [['x', 1, 2, 2], ['y', 3, 5, 7]], 'llana'), tabla(null, [['x', 1, 2, 3], ['y', 6, 6, 6]], 'llana'), tabla(null, [['x', 4, 4, 9], ['y', -2, 2, 3]], 'llana')],
            pistas: ['Buscá una entrada repetida.', '¿Alguna entrada tiene dos salidas distintas?'],
            err: [[0, 'La entrada 2 tiene dos salidas: 5 y 7.'], [2, 'La entrada 4 tiene dos salidas: −2 y 2.']],
            por: 'Cada entrada tiene una sola salida, aunque sea siempre la misma.'
          })
        },
        {
          tipo: 'num', ini: [-3, 20, 1, 5], rnd: () => { const a = nz(-5, 5), u = azar(1, 3), v = u + azar(2, 4); return [a, (a < 0 ? -a * v : 0) + azar(1, 9), u, v]; },
          make: (a, b, u, v) => ({
            q: `${m(`<i>f</i>(${x}) = ${lin(a, b)}`)} tiene como dominio los números de ${u} a ${v}. ¿Cuál es su imagen?`, r: [Math.min(a * u, a * v) + b, Math.max(a * u, a * v) + b], rot: ['Desde', 'Hasta'],
            pistas: ['¿Qué salida da cada extremo del dominio?', `${m(`<i>f</i>(${u}) = ${n(a * u + b)}`)}.`],
            err: [[[Math.max(a * u, a * v) + b, Math.min(a * u, a * v) + b], 'Son esas dos salidas. Escribí primero la menor.'], [[u, v], 'Ese es el dominio. La imagen son las salidas.']].filter(e => e[0].join() !== [Math.min(a * u, a * v) + b, Math.max(a * u, a * v) + b].join()),
            por: `${m(`<i>f</i>(${u}) = ${n(a * u + b)}`)} y ${m(`<i>f</i>(${v}) = ${n(a * v + b)}`)}. La recta pasa por todas las salidas del medio.`
          })
        },
        {
          tipo: 'txt', q: 'Una función da el costo de una cantidad de lápices de $800. Otra da la altura de una planta en cada momento del día. ¿Cuál se dibuja con puntos sueltos y cuál con una línea? ¿Por qué?',
          modelo: 'La de los lápices, con puntos sueltos: no se compra medio lápiz, así que el dominio son números naturales. Es discreta. La de la planta, con una línea: entre dos momentos siempre hay otros. Es continua.',
          mirar: ['Piensa en qué entradas tienen sentido.', 'Dice cuál es discreta y cuál, continua.']
        }
      ]
    },
    {
      id: 'modulo', t: 'Función valor absoluto', sec: 'Sección 4.2', pag: '84 y 85', antes: ['grafico'],
      meta: 'Reconocer una V, encontrar su vértice y resolver pensando en distancias.',
      esencial: [
        ['El valor absoluto de un número es su distancia al 0.', m('|−5| = 5 y |5| = 5')],
        [`El gráfico de ${m(`${y} = |${x}|`)} es una V.`, 'Son dos semirrectas que salen del origen, con pendientes 1 y −1.'],
        ['Si se suma un número afuera de las barras, la V sube.', `El vértice de ${m(`${y} = |${x}| + 4`)} es ${m('(0; 4)')}.`],
        ['Si se resta un número adentro, la V se corre a la derecha.', `El vértice de ${m(`${y} = |${x} − 1|`)} es ${m('(1; 0)')}.`],
        [`${m(`|${x} − 1|`)} es la distancia entre ${x} y 1.`, 'Sirve para resolver sin hacer cuentas.']
      ],
      fig: () => ejes({ ex: [-4, 6, 1], ey: [0, 5, 1], alto: 170, curvas: [[u => Math.abs(u - 1)]], rectas: [[-4, 3, 6, 3, 'eje']], puntos: [[1, 0, ''], [-2, 3, '(−2; 3)', 9, -7], [4, 3, '(4; 3)', -8, -7]], nx: 'x', ny: 'y', rot: 'V con vértice en (1; 0). A la altura 3 pasa por (−2; 3) y (4; 3); entre esos puntos queda más abajo' }),
      ejemplo: {
        t: `¿Qué números cumplen ${m(`|${x} − 1| < 3`)}?`,
        pasos: [
          [`|${x} − 1|`, `Es la distancia entre ${x} y 1.`],
          ['1 − 3 = −2', 'A distancia 3 del 1, hacia la izquierda.'],
          ['1 + 3 = 4', 'A distancia 3 del 1, hacia la derecha.'],
          [`−2 < ${x} < 4`, 'A menos de 3 están los del medio. En el gráfico, ahí la V queda por debajo de la altura 3.']
        ]
      },
      cuidado: `La V de ${m(`${y} = |${x} − 1|`)} se corre a la derecha, no a la izquierda. El vértice está donde las barras valen 0.`,
      videos: [['distancias-en-v', 'Distancias en forma de V']],
      ej: [
        {
          tipo: 'num', ini: [6, 2], rnd: () => { const h = nz(-8, 8); return [h, h - azar(1, 9)]; },
          make: (h, u) => ({
            q: `¿Cuánto da ${m(`${y} = |${x}${mas(-h)}|`)} cuando ${x} vale ${n(u)}?`, r: h - u,
            pistas: ['Primero calculá lo que está entre barras.', `Es la distancia entre ${n(u)} y ${n(h)}.`],
            err: [[u - h, 'Una distancia no es negativa.'], [Math.abs(u + h), 'Revisá el signo adentro de las barras.']].filter(e => e[0] !== h - u),
            por: `${m(`|${n(u)}${mas(-h)}| = |${n(u - h)}| = ${n(h - u)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [5, -4], rnd: () => { const h = nz(-8, 8); let k; do k = nz(-8, 8); while (k === h); return [h, k]; },
          make: (h, k) => ({
            q: `¿Dónde está el vértice de ${m(`${y} = |${x}${mas(-h)}|${mas(k)}`)}?`, ok: 1, ops: [m(par(-h, k)), m(par(h, k)), m(par(k, h))],
            pistas: ['¿Con qué entrada las barras valen 0?', '¿Qué salida corresponde a esa entrada?'],
            err: [[0, `Con ${n(-h)}, las barras valen ${abs(2 * h)}, no 0.`], [2, 'Están cambiadas las coordenadas.']],
            por: `Con ${n(h)} las barras valen 0 y la salida es ${n(k)}.`
          })
        },
        {
          tipo: 'num', ini: [9, 5], rnd: () => { const h = azar(4, 15); return [h, azar(1, h - 1)]; },
          make: (h, d) => ({
            q: `¿Qué dos números cumplen ${m(`|${x} − ${h}| = ${d}`)}?`, r: [h - d, h + d], rot: ['El menor', 'El mayor'],
            pistas: [`Son los que están a distancia ${d} de ${h}.`, 'Hay uno a cada lado.'],
            err: [[[h + d, h - d], 'Son esos dos. Escribí primero el menor.'], [[d, h], 'Esos son los datos. Buscá a los dos lados.']].filter(e => e[0].join() !== [h - d, h + d].join()),
            por: `${m(`${h} − ${d} = ${h - d}`)} y ${m(`${h} + ${d} = ${h + d}`)}.`
          })
        },
        {
          tipo: 'op', ini: [-3, 2], rnd: () => [nz(-8, 8), azar(1, 6)],
          make: (h, d) => ({
            q: `¿Qué números cumplen ${m(`|${x}${mas(-h)}| < ${d}`)}?`, ok: 0, ops: [m(`${n(h - d)} < ${x} < ${n(h + d)}`), m(`${n(-h - d)} < ${x} < ${n(-h + d)}`), m(`${x} < ${n(h + d)}`)],
            pistas: [`¿Qué número hace 0 las barras?`, `Son los que están a menos de ${d} de ${n(h)}.`],
            err: [[1, `Esos están cerca de ${n(-h)}. Las barras valen 0 con ${n(h)}.`], [2, `Falta el otro lado: ${n(h - d - 5)} está muy lejos de ${n(h)}.`]],
            por: `Son los que están a menos de ${d} de ${n(h)}, para los dos lados.`
          })
        },
        {
          tipo: 'txt', q: `Alguien dice que la V de ${m(`${y} = |${x} + 5|`)} tiene el vértice en 5. ¿Qué le mostrarías?`,
          modelo: `Con 5, la salida es ${m('|5 + 5| = 10')}, así que ahí no toca el eje. El vértice está donde la salida vale 0, y eso pasa con −5: ${m('|−5 + 5| = 0')}. La V se corrió 5 a la izquierda.`,
          mirar: ['Reemplaza 5 y ve que no da 0.', 'Encuentra que el vértice está en −5.']
        }
      ]
    }
  ],

  diag: [
    { t: 'recta', q: `¿Qué pendiente tiene ${rec(-3, 7)}?`, ok: 1, ops: ['7', '−3', '3'], err: { 0: `Esa es la ordenada al origen: la salida cuando ${x} vale 0.`, 2: 'Falta el signo: la recta baja.' } },
    { t: 'recta', q: 'Una planta mide 12 cm y crece 2 cm por semana. ¿Qué función da su altura?', ok: 0, ops: [rec(2, 12), rec(12, 2), rec(14, 0)], err: { 1: 'Están cambiados lo que crece y lo que medía al empezar.', 2: 'Los 12 cm se cuentan una sola vez, no por semana.' } },
    { t: 'inversa', q: 'Un grifo llena un tanque en 6 horas. Con 3 grifos iguales, ¿cuánto se tarda?', ok: 2, ops: ['18 horas', '3 horas', '2 horas'], err: { 0: 'Con más grifos se tarda menos.', 1: 'Con el triple de grifos, la tercera parte del tiempo.' } },
    { t: 'inversa', q: `¿Cómo es el gráfico de ${m(`${y} = ${fr(5, x)}`)}?`, ok: 1, ops: ['Una recta que baja', 'Dos ramas que no tocan los ejes', 'Una recta que pasa por el origen'], err: { 0: 'La pendiente entre sus puntos cambia: no es una recta.', 2: `Con ${x} igual a 0 no hay salida.` } },
    { t: 'puntos', q: `¿Qué pendiente tiene la recta por ${m('(−1; 4)')} y ${m('(1; 10)')}?`, ok: 0, ops: ['3', '6', fr(1, 3)], err: { 1: 'Eso es lo que sube. Falta dividir por lo que avanza, que es 2.', 2: 'Dividiste al revés: la salida va arriba.' } },
    { t: 'puntos', q: `Una recta de pendiente 2 pasa por ${m('(3; 1)')}. ¿Cuál es?`, ok: 2, ops: [rec(2, 1), rec(2, 5), rec(2, -5)], err: { 0: 'Con 3 da 7, no 1.', 1: 'Con 3 da 11. Hay que restar 6, no sumarlo.' } },
    { t: 'paralelas', q: `¿Cuál es paralela a ${rec(5, -2)}?`, ok: 1, ops: [rec(-5, -2), rec(5, 9), rec(2, -5)], err: { 0: 'Tiene otra pendiente. Lo que coincide es la parte fija.', 2: 'La pendiente es 2, no 5.' } },
    { t: 'paralelas', q: `Una recta tiene pendiente ${fr(2, 5)}. ¿Qué pendiente tiene una perpendicular?`, ok: 2, ops: [s(-2, 5), fr(5, 2), s(-5, 2)], err: { 0: 'Falta dar vuelta la fracción.', 1: 'Falta cambiar el signo.' } },
    { t: 'grafico', q: `¿Cuál es el cero de ${m(`<i>f</i>(${x}) = 4${x} − 20`)}?`, ok: 0, ops: ['5', '−20', '−5'], err: { 1: 'Esa es la salida en 0.', 2: 'Con −5 da −40.' } },
    { t: 'grafico', q: `Dos rectas se cortan en ${m('(2; 6)')}. La primera tiene más pendiente. ¿Dónde está arriba?`, ok: 1, ops: ['Antes de 2', 'Después de 2', 'Después de 6'], err: { 0: 'Desde el corte, la de mayor pendiente sube más.', 2: '6 es la salida en el corte. El borde es la entrada.' } },
    { t: 'hiperbola', q: `¿Cuál es la asíntota horizontal de ${m(`${y} = ${fr(3, x)} + 6`)}?`, ok: 0, ops: [m(`${y} = 6`), m(`${y} = 3`), m(`${x} = 6`)], err: { 1: 'La fracción se acerca a 0, no a 3.', 2: 'Esa recta es vertical.' } },
    { t: 'hiperbola', q: `¿Qué entrada no se puede usar en ${m(`${y} = ${fr(9, `${x} − 4`)}`)}?`, ok: 2, ops: ['0', '−4', '4'], err: { 0: 'Con 0, el denominador es −4: se puede dividir.', 1: 'Con −4, el denominador es −8: se puede dividir.' } },
    { t: 'funcion', q: '¿Cuál de estas relaciones no es una función?', ok: 1, ops: ['A cada número, su triple', 'A cada mes, los feriados que tiene', 'A cada persona, su altura de hoy'], err: { 0: 'Cada número tiene un solo triple.', 2: 'Cada persona tiene una sola, aunque dos midan lo mismo.' } },
    { t: 'funcion', q: `${m(`<i>f</i>(${x}) = 3${x} + 2`)}. ¿Cuánto es ${m('<i>f</i>(4)')}?`, ok: 0, ops: ['14', '9', '24'], err: { 1: 'Sumaste todo. El 3 multiplica a la entrada.', 2: 'Al final se suma 2, no se multiplica.' } },
    { t: 'modulo', q: `¿Cómo es el gráfico de ${m(`${y} = |${x}|`)}?`, ok: 1, ops: ['Una recta que pasa por el origen', 'Una V con el vértice en el origen', 'Dos ramas que no tocan los ejes'], err: { 0: 'Para las entradas negativas, la salida también es positiva.', 2: 'Con 0 la salida es 0: toca los dos ejes.' } },
    { t: 'modulo', q: `¿Qué números cumplen ${m(`|${x} − 10| = 4`)}?`, ok: 2, ops: ['4 y −4', 'Solo 14', '6 y 14'], err: { 0: 'Esos están a distancia 4 del 0, no del 10.', 1: 'Hay otro, a la izquierda del 10.' } }
  ],

  examen: [
    {
      temas: ['recta'], q: ['Un buzo está a −4 m y baja 3 m por minuto.', ['Escribí la función que da su posición.', '¿Qué representan los dos números?', '¿Dónde está a los 6 minutos?']],
      res: [`<b>a)</b> ${rec(-3, -4)}.`, '<b>b)</b> −3 es lo que cambia la posición por minuto. −4 es la posición al empezar.', `<b>c)</b> ${m('−3 · 6 − 4 = −22')}: a −22 m.`],
      si: 'Explica los dos números en la situación.', no: 'Escribir 3 como pendiente.'
    },
    {
      temas: ['puntos'], q: ['', [`Escribí la ecuación de la recta que pasa por ${m('(−4; 9)')} y ${m('(2; −3)')}. Comprobala con los dos puntos.`, `Escribí la recta vertical que pasa por ${m('(2; −3)')}.`]],
      res: [`<b>a)</b> ${m(`<i>m</i> = ${fr('−12', 6)} = −2`)}. De ${m('−3 = −2 · 2 + <i>b</i>')} sale ${m('<i>b</i> = 1')}: ${rec(-2, 1)}. Con −4: ${m('−2 · (−4) + 1 = 9')}.`, `<b>b)</b> ${m(`${x} = 2`)}.`],
      si: 'Recorre los dos cambios en el mismo sentido.', no: 'Llegar a pendiente 2.'
    },
    {
      temas: ['paralelas'], q: [`Partí de ${rec(fr(3, 5), -1)}.`, [`Escribí la paralela que pasa por ${m('(5; 6)')}.`, 'Escribí la perpendicular que pasa por el origen.']],
      res: [`<b>a)</b> ${m(`6 = ${fr(3, 5)} · 5 + <i>b</i>`)}: ${m('<i>b</i> = 3')}. Es ${rec(fr(3, 5), 3)}.`, `<b>b)</b> ${m(`${y} = −${fr(5, 3)}${x}`)}, porque ${m(`${fr(3, 5)} · (−${fr(5, 3)}) = −1`)}.`],
      si: 'Comprueba el producto de las pendientes.', no: 'En b, cambiar solo el signo.'
    },
    {
      temas: ['grafico'], q: ['Un gimnasio cobra $15.000 de matrícula y $2.500 por clase. Otro cobra $6.000 y $4.000 por clase.', ['Escribí el costo de cada uno.', '¿Con cuántas clases cuestan lo mismo?', '¿Cuándo conviene el primero? Mostralo en un gráfico.']],
      res: [`<b>a)</b> ${m(`<i>f</i>(${x}) = 2.500${x} + 15.000`)} y ${m(`<i>g</i>(${x}) = 4.000${x} + 6.000`)}.`, `<b>b)</b> ${m(`9.000 = 1.500${x}`)}: con 6 clases, $30.000.`, '<b>c)</b> Con más de 6 clases: a la derecha del corte, su recta queda abajo.'],
      si: 'Relaciona "conviene" con la recta que está abajo.', no: 'Contestar solo 6.'
    },
    {
      temas: ['inversa'], q: ['Se reparten 48 L de jugo en botellas iguales.', ['Escribí cuántos litros lleva cada botella según la cantidad de botellas.', 'Si se usa el triple de botellas, ¿qué pasa con los litros de cada una?', '¿El gráfico es una recta? ¿Por qué?']],
      res: [`<b>a)</b> ${m(`${y} = ${fr(48, x)}`)}.`, '<b>b)</b> Es la tercera parte: el producto tiene que seguir siendo 48.', '<b>c)</b> No: entre (1; 48) y (2; 24) la pendiente es −24, y entre (2; 24) y (3; 16), −8.'],
      si: 'Usa que el producto se conserva.', no: 'En c, decir que baja y por eso es una recta.'
    },
    {
      temas: ['puntos', 'paralelas'], q: [`Los puntos ${m('A = (0; 0)')}, ${m('B = (6; 3)')} y ${m('C = (5; 5)')} forman un triángulo.`, ['Calculá la pendiente de cada lado.', '¿Tiene un ángulo recto? ¿Dónde?']],
      res: [`<b>a)</b> AB: ${fr(1, 2)}. BC: ${m(`${fr('5 − 3', '5 − 6')} = −2`)}. AC: 1.`, `<b>b)</b> Sí, en B: ${m(`${fr(1, 2)} · (−2) = −1`)}, así que AB y BC son perpendiculares.`],
      si: 'Justifica con el producto de las pendientes.', no: 'Decidir a ojo con el dibujo.'
    },
    {
      temas: ['funcion', 'modulo', 'hiperbola'], q: ['', [`En la relación ${m(`|${y}| = ${x}`)}, ¿qué salidas tiene la entrada 7? ¿Es una función?`, `Dibujá ${m(`${y} = |${x} − 6|`)} y resolvé ${m(`|${x} − 6| ≤ 2`)}.`, `¿Qué dominio y qué asíntotas tiene ${m(`${y} = ${fr(8, `${x} + 5`)}`)}?`]],
      res: ['<b>a)</b> 7 y −7. Una entrada tiene dos salidas: no es una función.', `<b>b)</b> Una V con el vértice en (6; 0). Son los que están a distancia 2 o menos de 6: ${m(`4 ≤ ${x} ≤ 8`)}.`, `<b>c)</b> Todos los números menos −5. La vertical es ${m(`${x} = −5`)} y la horizontal, ${m(`${y} = 0`)}.`],
      si: 'En b y en c busca qué entrada da 0.', no: 'Correr la V o la curva para el otro lado.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[6].resumen = {
  recta: [
    ['Función lineal', 'Hay un valor al empezar y un cambio siempre igual en cada paso. El gráfico es una recta.', 'En el dibujo empieza en 1 y sube 2 por cada unidad: {y = 2x + 1}.', '{y = mx + b}', '{m} es la pendiente y {b}, la ordenada al origen.'],
    ['Qué dice la pendiente', 'Es lo que cambia la salida cuando la entrada aumenta 1.', '{y = −2x + 18}: baja 2 en cada paso.', '{m > 0}: sube<br>{m < 0}: baja<br>{m = 0}: horizontal', ''],
    ['Qué dice la ordenada al origen', 'Es la salida cuando la entrada es 0. Ahí la recta corta el eje vertical.', 'En {y = −2x + 18}, corta en 18.', '', 'Si es 0, la función es una proporcionalidad.']
  ],
  puntos: [
    ['Pendiente entre dos puntos', 'Dividí lo que cambia la salida por lo que cambia la entrada, siempre en el mismo sentido.', 'De (−1; 5) a (3; −3): avanza 4 y baja 8.<br>{m = −8 ÷ 4 = −2}', '{m = [y_2 − y_1/x_2 − x_1]}', ''],
    ['Escribir la ecuación', 'Con la pendiente y un punto, reemplazá y buscá la parte que falta.', 'Pendiente −2 y punto (−1; 5):<br>{5 = −2 · (−1) + b}, así que {b = 3}.<br>{y = −2x + 3}', '{y = m · (x − x_0) + y_0}', 'Comprobá con el otro punto.'],
    ['Horizontales y verticales', 'En una horizontal no cambia la salida. En una vertical no cambia la entrada, y no hay pendiente.', '{y = 4} es horizontal. {x = 5} es vertical.', '', '']
  ],
  paralelas: [
    ['Paralelas', 'Tienen la misma inclinación, así que tienen la misma pendiente.', '{y = 5x − 2} y {y = 5x + 9}', 'Rectas distintas con {m_1 = m_2}', 'Si las pendientes son distintas, se cortan una sola vez.'],
    ['Perpendiculares', 'Forman un ángulo recto. Da vuelta la pendiente y cambiale el signo.', '{[1/4]} y {−4}: {[1/4] · (−4) = −1}.', '{m_1 · m_2 = −1}', 'No vale para horizontales y verticales, que también son perpendiculares entre sí.']
  ],
  grafico: [
    ['El cero', 'Es la entrada que da 0. Ahí la recta corta el eje horizontal.', 'En {f(x) = −x + 6}, el cero es 6.', 'Es la solución de {mx + b = 0}.', ''],
    ['Cuál es mayor', 'La función mayor es la que tiene la recta más arriba. Cambian en el punto donde se cortan.', 'En el dibujo se cortan en 3. Después de 3, {g} es mayor que {f}.', '', 'Para encontrar el corte, igualá las dos expresiones.']
  ],
  inversa: [
    ['Proporcionalidad inversa', 'El producto de las dos cantidades es siempre el mismo. Si una se duplica, la otra se parte por la mitad.', '{2 · 4 = 8} y {4 · 2 = 8}.', '{y = [k/x]}, con {k} distinto de 0', ''],
    ['Cómo es su gráfico', 'No es una recta: son dos ramas curvas que se acercan a los ejes y no los tocan.', 'En {y = [8/x]} están (2; 4) y (−2; −4).', '', 'La entrada no puede ser 0.']
  ],
  hiperbola: [
    ['Asíntota', 'Es una recta a la que la curva se acerca tanto como se quiera, sin tocarla.', 'Las de {y = [10/x]} son los dos ejes.', '', 'La curva se llama hipérbola.'],
    ['Subir o correr la curva', 'Un número sumado a la salida la sube. Un número restado a {x} la corre a la derecha. Las asíntotas se mueven con ella.', '{y = [10/x − 2]}: la vertical es {x = 2}.<br>{y = [10/x] + 3}: la horizontal es {y = 3}.', '', 'La entrada que hace 0 el denominador no está en el dominio.']
  ],
  funcion: [
    ['Función', 'A cada entrada le toca una sola salida.', 'El doble de un número: a 5 le toca 10 y nada más.', '', 'Dos entradas sí pueden tener la misma salida.'],
    ['Dominio e imagen', 'El dominio son las entradas. La imagen, las salidas que aparecen.', 'Un tanque de 60 L que gasta 12 L por hora: el dominio va de 0 a 5 y la imagen, de 0 a 60.', '', ''],
    ['Reconocerla en un gráfico', 'Imaginá una recta vertical. Si corta el gráfico más de una vez, no es una función.', 'En el dibujo, la vertical por 4 lo corta en 2 y en −2.', '', '']
  ],
  modulo: [
    ['Función valor absoluto', 'Da la distancia de cada número al 0. El gráfico es una V.', 'A 5 y a −5 les toca 5.', 'Si {x ≥ 0}, {y = x}.<br>Si {x < 0}, {y = −x}.', ''],
    ['Resolver con distancias', 'Lo que está entre barras es la distancia entre dos números. Buscá a los dos lados.', 'A menos de 3 del 1: los números entre −2 y 4. En el dibujo, ahí la V está por debajo de 3.', '', 'El vértice está donde las barras valen 0.']
  ]
};
CAPS[6].figs = { recta: 0, puntos: 0, paralelas: 1, grafico: 1, inversa: 1, hiperbola: 1, funcion: 2, modulo: 1 };
mover(6, 'recta', 'recta', 'Mover la recta');
mover(6, 'modulo', 'valor-absoluto', 'Mover la V');
