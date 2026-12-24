// Capítulo 7
CAPS[7] = (() => {
const y = '<i>y</i>', nz = (a, b) => { let v; do v = azar(a, b); while (!v); return v; };
const co = (a, l = x) => a === 1 ? l : a === -1 ? `−${l}` : `${n(a)}${l}`;
const lin = (a, b) => !a ? n(b) : `${co(a)}${b ? mas(b) : ''}`;
const dos = (a, b, c) => `${co(a)}${b < 0 ? ' − ' : ' + '}${co(Math.abs(b), y)} = ${n(c)}`;            // 2x + 3y = 12
const sis = (a, b) => `<div style="display:flex;align-items:center;justify-content:center;margin:12px 0"><div style="border-left:2.5px solid;border-radius:8px;padding:2px 0 2px 10px"><div style="margin:3px 0">${m(a)}</div><div style="margin:3px 0">${m(b)}</div></div></div>`;
const par = (a, b) => m(`(${n(a)}; ${n(b)})`);
return {
  num: 7, titulo: 'Sistemas de ecuaciones con dos incógnitas', corto: 'sistemas de ecuaciones', neg: true,
  mapa: [['incognitas'], ['cuantas', 'igualacion'], ['problemas']],
  fuera: 'Queda en el libro la prueba de que al igualar no se pierden ni se agregan soluciones (sección 3.1, páginas 97 y 98).',
  previo: 'Este capítulo usa las <a href="#5/soluciones">ecuaciones</a> (capítulo 5) y las <a href="#6/paralelas">rectas paralelas</a> (capítulo 6).',
  pregunta: 'cuatro cartucheras cuestan $8.000 más que tres lapiceras. ¿Hay una sola respuesta para los precios?',

  temas: [
    {
      id: 'incognitas', t: 'Una ecuación con dos incógnitas', sec: 'Sección 1', pag: '93 a 95', antes: [],
      meta: 'Encontrar pares que cumplen una ecuación y dejar sola una incógnita.',
      esencial: [
        ['Una solución es un par de números.', `${par(2, 5)} cumple ${m(`${x} + ${y} = 7`)}, porque ${m('2 + 5 = 7')}.`],
        ['Hay infinitas soluciones y forman una recta.', ''],
        [`Despejar ${y} es dejarla sola en un miembro.`, `De ${m(`${x} + ${y} = 7`)} sale ${m(`${y} = 7 − ${x}`)}.`],
        [`Si no aparece ${y}, la recta es vertical.`, `${m(`3${x} = 12`)}: la primera incógnita es 4 y la segunda puede ser cualquiera.`]
      ],
      fig: () => ejes({ ex: [-2, 6, 1], ey: [-2, 6, 1], alto: 200, curvas: [[u => 4 - u]], puntos: [[1, 3, '(1; 3)'], [4, 0, '(4; 0)'], [5, -1, '(5; −1)', 10, 4]], nx: 'x', ny: 'y', rot: 'Recta x + y = 4 con los puntos (1; 3), (4; 0) y (5; −1)' }),
      ejemplo: {
        t: `Despejar ${y} en ${m(`6${x} + 2${y} = 10`)} y buscar una solución`,
        pasos: [
          [`2${y} = 10 − 6${x}`, `Restamos ${m(`6${x}`)} a los dos miembros.`],
          [`${y} = 5 − 3${x}`, 'Dividimos por 2 los dos términos.'],
          ['5 − 3 · 4 = −7', 'Elegimos 4 para la primera: la segunda es −7.'],
          ['6 · 4 + 2 · (−7) = 10', 'Comprobamos el par (4; −7) en la ecuación original.']
        ]
      },
      cuidado: `Al dividir, se dividen todos los términos. De ${m(`2${y} = 10 − 6${x}`)} no sale ${m(`${y} = 5 − 6${x}`)}.`,
      videos: [['pares-en-una-recta', 'Una solución es un par']],
      ej: [
        {
          tipo: 'num', ini: [3, 2, 16, 4], rnd: () => { const a = azar(2, 6), b = azar(2, 5), u = nz(-4, 5), v = nz(-4, 6); return [a, b, a * u + b * v, u]; },
          make: (a, b, c, u) => ({
            q: `En ${m(dos(a, b, c))}, si ${x} vale ${n(u)}, ¿cuánto vale ${y}?`, r: (c - a * u) / b,
            pistas: [`Reemplazá ${x} por ${n(u)}.`, `Queda ${m(`${n(a * u)} + ${b}${y} = ${n(c)}`)}.`],
            err: [[c - a * u, `Falta dividir por ${b}.`], [(c + a * u) / b, `Hay que restar ${n(a * u)} en los dos miembros.`]],
            por: `${m(`${b}${y} = ${n(c - a * u)}`)}, así que vale ${n((c - a * u) / b)}.`
          })
        },
        {
          tipo: 'op', ini: [2, 5, 3, 1], rnd: () => { let a, b, u, v; do { a = azar(2, 6); b = azar(2, 6); u = azar(1, 6); v = azar(1, 6); } while (a === b || u === v); return [a, b, u, v]; },
          make: (a, b, u, v) => ({
            q: `¿Qué par es solución de ${m(dos(a, -b, a * u - b * v))}?`, ok: 1, ops: [par(v, u), par(u, v), par(u, -v)],
            pistas: [`La primera coordenada reemplaza a ${x} y la segunda, a ${y}.`, 'Probá cada par en la ecuación.'],
            err: [[0, `Da ${n(a * v - b * u)}. Fijate en el orden de las coordenadas.`], [2, `Da ${n(a * u + b * v)}.`]],
            por: `${m(`${a} · ${u} − ${b} · ${v} = ${n(a * u - b * v)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [3, 2, 5], rnd: () => { let k, a, c; do { k = azar(2, 5); a = azar(2, 6); c = azar(2, 9); } while (a === c); return [k, a, c]; },
          make: (k, a, c) => ({
            q: `Despejá ${y} en ${m(`${k * a}${x} + ${k}${y} = ${k * c}`)}.`, ok: 0, ops: [m(`${y} = ${c} − ${a}${x}`), m(`${y} = ${c} + ${a}${x}`), m(`${y} = ${c} − ${k * a}${x}`)],
            pistas: [`Primero restá ${m(`${k * a}${x}`)}.`, `Después dividí todo por ${k}.`],
            err: [[1, `Al restar ${m(`${k * a}${x}`)} en los dos miembros, queda restando.`], [2, `Falta dividir ${m(`${k * a}${x}`)} por ${k}.`]],
            por: `${m(`${k}${y} = ${k * c} − ${k * a}${x}`)}, y se divide cada término por ${k}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: `¿Cuántas soluciones tiene ${m(`${x} − ${y} = 6`)}?`, ok: 2, ops: ['Una: 6 y 0', 'Ninguna, falta un dato', 'Infinitas'],
            pistas: [`¿Y ${par(7, 1)}?`, `Podés elegir cualquier número para ${x}.`],
            err: [[0, 'Esa es una. Buscá otra: 10 y 4.'], [1, 'Que falte un dato hace que haya muchas, no ninguna.']],
            por: `Para cada valor de ${x} hay uno de ${y}. Forman una recta.`
          })
        },
        {
          tipo: 'txt', q: `Con billetes de $1.000 y de $2.000 se pagan $9.000. Escribí la ecuación. ¿Todos los puntos de la recta sirven para el problema?`,
          modelo: `${m(`1.000${x} + 2.000${y} = 9.000`)}. No todos: las cantidades de billetes son enteras y no pueden ser negativas. Sirven, por ejemplo, 1 y 4, o 9 y 0, pero no 2 y 3,5.`,
          mirar: ['Escribe la ecuación.', 'Dice qué valores tienen sentido.']
        }
      ]
    },
    {
      id: 'cuantas', t: 'Una, ninguna o infinitas', sec: 'Sección 2', pag: '95 y 96', antes: ['incognitas'],
      meta: 'Anticipar cuántas soluciones tiene un sistema mirando las rectas.',
      esencial: [
        ['Un sistema pide que las dos ecuaciones se cumplan a la vez.', 'Su solución es el punto que está en las dos rectas.'],
        ['Pendientes distintas: una sola solución.', 'Las rectas se cortan una vez.'],
        ['Misma pendiente y distinta parte fija: ninguna.', 'Son paralelas.'],
        ['La misma recta: infinitas.', 'Una ecuación sale de la otra multiplicando por un número.']
      ],
      fig: () => { const g = (X, l, t) => R(X, 6, 96, 84, 'b') + l.map(([a, b, c, d]) => L(X + a, 6 + b, X + c, 6 + d, 'gr')).join('') + t.split('|').map((z, i) => T(X + 48, 108 + 16 * i, z)).join(''); return svg(340, 134, g(10, [[8, 76, 88, 14], [8, 18, 88, 66]], 'se cortan:|una') + C(55.3, 45.4, 4.5, 'n') + g(122, [[8, 60, 88, 14], [8, 78, 88, 32]], 'paralelas:|ninguna') + g(234, [[8, 70, 88, 16]], 'la misma:|infinitas'), 'Tres casos: dos rectas que se cortan, dos paralelas y dos que son la misma'); },
      ejemplo: {
        t: `¿Cuántas soluciones tiene ${m(`${y} = 2${x} + 5`)} con ${m(`4${x} − 2${y} = 6`)}?`,
        pasos: [
          [`−2${y} = 6 − 4${x}`, `Despejamos ${y} en la segunda.`],
          [`${y} = −3 + 2${x}`, 'Dividimos por −2 los dos términos.'],
          ['Pendientes: 2 y 2', 'Son iguales.'],
          ['Partes fijas: 5 y −3', 'Son distintas: las rectas son paralelas. No hay solución.']
        ]
      },
      cuidado: 'Tener dos ecuaciones y dos incógnitas no asegura que haya una solución. Hay que mirar las pendientes.',
      videos: [['una-ninguna-infinitas', 'Una, ninguna o infinitas']],
      ej: [
        {
          tipo: 'op', ini: [4, -1, 6, 0], rnd: () => { const b = nz(-6, 6); let c; do c = nz(-7, 7); while (c === b); return [nz(-6, 6), b, c, azar(0, 1)]; },
          make: (a, b, c, t) => {
            const d = t ? a : a + (a === -1 ? 2 : 1), ok = t ? 0 : 1; return {
              q: `¿Cuántas soluciones tiene?${sis(`${y} = ${lin(a, b)}`, `${y} = ${lin(d, c)}`)}`, ok, ops: ['Ninguna', 'Una', 'Infinitas'],
              pistas: ['Compará las pendientes.', `Son ${n(a)} y ${n(d)}.`],
              err: [[1 - ok, t ? 'Las pendientes son iguales: no se cortan.' : 'Las pendientes son distintas: se cortan una vez.'], [2, 'Para eso las dos rectas tienen que ser la misma.']],
              por: t ? 'Misma pendiente y distinta parte fija: paralelas.' : 'Pendientes distintas: se cortan una sola vez.'
            };
          }
        },
        {
          tipo: 'op', ini: [3, 5, 2, 1], rnd: () => [azar(2, 6), azar(2, 9), azar(2, 5), azar(0, 1)],
          make: (a, c, k, t) => ({
            q: `¿Cuántas soluciones tiene?${sis(dos(a, 1, c), dos(k * a, k, k * c + (t ? 0 : 1)))}`, ok: t ? 2 : 0, ops: ['Ninguna', 'Una', 'Infinitas'],
            pistas: [`Dividí la segunda por ${k} y compará.`, `De la primera sale ${m(`${y} = ${c} − ${co(a)}`)}.`],
            err: [[1, 'Las pendientes son iguales: no se cortan una sola vez.'], t ? [0, `La segunda es la primera multiplicada por ${k}: es la misma recta.`] : [2, `La segunda no es la primera multiplicada por ${k}: ${k} por ${c} no da ${k * c + 1}.`]],
            por: t ? 'Es la misma recta escrita de dos maneras.' : 'Misma pendiente y distinta parte fija.'
          })
        },
        {
          tipo: 'num', ini: [-6, 2, 9], rnd: () => { let b, c; do { b = nz(-9, 9); c = nz(-9, 9); } while (b === c); return [nz(-9, 9), b, c]; },
          make: (a, b, c) => ({
            q: `¿Con qué valor de <i>k</i> no tiene solución?${sis(`${y} = <i>k</i>${x}${mas(b)}`, `${y} = ${lin(a, c)}`)}`, r: a,
            pistas: ['¿Cómo tienen que ser las rectas para no cortarse?', 'Paralelas: misma pendiente.'],
            err: [[-a, 'Con ese las pendientes son distintas y se cortan.'], [c, 'Esa es la parte fija. Lo que tiene que coincidir es la pendiente.']],
            por: 'Con la misma pendiente y distinta parte fija, son paralelas.'
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: `¿Qué par es la solución?${sis(`${x} + ${y} = 3`, `${x} − ${y} = 7`)}`, ok: 0, ops: [par(5, -2), par(1, 2), par(8, 1)],
            pistas: ['Tiene que cumplir las dos.', 'Probá cada par en las dos ecuaciones.'],
            err: [[1, 'Cumple la primera, pero la diferencia da −1.'], [2, 'Cumple la segunda, pero la suma da 9.']],
            por: `${m('5 + (−2) = 3')} y ${m('5 − (−2) = 7')}.`
          })
        },
        {
          tipo: 'txt', q: '¿Puede un sistema de dos ecuaciones de primer grado tener exactamente dos soluciones? Explicá con rectas.',
          modelo: 'No. Cada solución es un punto común a las dos rectas. Si comparten dos puntos, son la misma recta, porque por dos puntos pasa una sola, y entonces comparten todos: hay infinitas.',
          mirar: ['Relaciona las soluciones con los puntos comunes.', 'Usa que por dos puntos pasa una sola recta.']
        }
      ]
    },
    {
      id: 'igualacion', t: 'Método de igualación', sec: 'Sección 3', pag: '96 a 99', antes: ['incognitas'],
      meta: 'Encontrar la solución exacta de un sistema.',
      esencial: [
        ['Despejá la misma incógnita en las dos ecuaciones.', ''],
        ['Igualá las dos expresiones.', 'Las dos valen lo mismo: esa incógnita.'],
        ['Resolvé la ecuación que queda.', 'Tiene una sola incógnita.'],
        ['Reemplazá para encontrar la otra.', ''],
        ['Comprobá en las dos ecuaciones.', '']
      ],
      ejemplo: {
        t: `Resolver ${m(`${y} = 3${x} − 7`)} con ${m(`2${x} + ${y} = 8`)}`,
        pasos: [
          [`${y} = 8 − 2${x}`, 'Despejamos en la segunda.'],
          [`3${x} − 7 = 8 − 2${x}`, 'Igualamos las dos expresiones.'],
          [`5${x} = 15`, `Sumamos ${m(`2${x}`)} y 7 a los dos miembros. La primera incógnita es 3.`],
          ['3 · 3 − 7 = 2', 'Reemplazamos: la segunda es 2.'],
          ['2 · 3 + 2 = 8', 'Comprobamos en la otra ecuación. La solución es (3; 2).']
        ]
      },
      cuidado: `La solución es un par. Si encontraste solo ${x}, falta la mitad.`,
      videos: [['punto-exacto', 'El punto exacto'], ['suma-y-diferencia', 'La suma y la diferencia']],
      ej: [
        {
          tipo: 'num', ini: [4, -9, -1, 6], rnd: () => { let a, c, u, b; do { a = nz(-5, 6); c = nz(-5, 6); u = azar(1, 6); b = azar(-9, 9); } while (a === c || a * u + b < 0 || a * u + b === u); return [a, b, c, (a - c) * u + b]; },
          make: (a, b, c, d) => {
            const u = (d - b) / (a - c), v = a * u + b; return {
              q: `Resolvé el sistema.${sis(`${y} = ${lin(a, b)}`, `${y} = ${lin(c, d)}`)}`, r: [u, v], rot: ['x', 'y'],
              pistas: [m(`${lin(a, b)} = ${lin(c, d)}`), `${m(`${co(a - c)} = ${n(d - b)}`)}. Después reemplazá.`],
              err: [[[v, u], 'Están cambiadas las dos incógnitas.']],
              por: `${m(`${x} = ${n(u)}`)}, y ${m(`${n(a)} · ${p(u)}${mas(b)} = ${n(v)}`)}.`
            };
          }
        },
        {
          tipo: 'num', ini: [23, 9], rnd: () => { let a, b; do { a = azar(5, 40); b = azar(2, 30); } while (a <= b); return [a + b, a - b]; },
          make: (S, D) => ({
            q: `Dos números suman ${S} y su diferencia es ${D}. ¿Cuáles son?`, r: [(S + D) / 2, (S - D) / 2], rot: ['Mayor', 'Menor'],
            pistas: [`${m(`${x} + ${y} = ${S}`)} y ${m(`${x} − ${y} = ${D}`)}. Despejá ${y} en las dos.`, m(`${S} − ${x} = ${x} − ${D}`)],
            err: [[[(S - D) / 2, (S + D) / 2], 'Están al revés.'], [[S + D, S - D], 'Falta dividir por 2.']],
            por: `${m(`2${x} = ${S + D}`)}, así que el mayor es ${(S + D) / 2}. El otro es ${m(`${S} − ${(S + D) / 2} = ${(S - D) / 2}`)}.`
          })
        },
        {
          tipo: 'num', ini: [2, 1, 3, 4], rnd: () => { let a, c, u, v; do { a = azar(1, 4); c = azar(1, 5); u = azar(1, 6); v = azar(1, 9); } while (a === c || u === v); return [a, c, u, v]; },
          make: (a, c, u, v) => ({
            q: `Resolvé el sistema.${sis(dos(a, 1, a * u + v), dos(c, -1, c * u - v))}`, r: [u, v], rot: ['x', 'y'],
            pistas: [`Despejá ${y}: ${m(`${y} = ${n(a * u + v)} − ${co(a)}`)} en la primera.`, `En la segunda, ${m(`${y} = ${lin(c, -(c * u - v))}`)}.`],
            err: [[[v, u], 'Están cambiadas las dos incógnitas.']],
            por: `${m(`${a + c}${x} = ${n((a + c) * u)}`)}, así que ${m(`${x} = ${n(u)}`)} e ${m(`${y} = ${n(v)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [7, 4], rnd: () => { const a = azar(2, 9); return [a, a + azar(1, 5)]; },
          make: (a, b) => ({
            q: `Al igualar, alguien llega a ${m(`${a} = ${b}`)}. ¿Qué quiere decir?`, ok: 1, ops: ['Que se equivocó seguro', 'Que el sistema no tiene solución', `Que la solución es (${a}; ${b})`],
            pistas: ['¿Qué pasó con la incógnita?', 'Queda una igualdad falsa, con cualquier número.'],
            err: [[0, 'Puede estar bien: pasa cuando las rectas son paralelas.'], [2, 'Esos números no son valores de las incógnitas.']],
            por: 'Ningún número la cumple: las rectas son paralelas.'
          })
        },
        {
          tipo: 'txt', q: 'Alguien dibuja las dos rectas y lee la solución en el gráfico: (1,3; 2,6). ¿Cómo comprobás si es exacta? ¿Y si no lo es?',
          modelo: 'Reemplazo el par en las dos ecuaciones. Si alguna no se cumple justo, la lectura es aproximada. Para el valor exacto, igualo las dos expresiones y resuelvo.',
          mirar: ['Prueba el par en las dos ecuaciones.', 'Propone resolver para tener el valor exacto.']
        }
      ]
    },
    {
      id: 'problemas', t: 'Problemas con sistemas de ecuaciones', sec: 'Sección 4', pag: '99 a 101', antes: ['igualacion'],
      meta: 'Pasar un problema a un sistema y decidir si la solución sirve.',
      esencial: [
        ['Primero, nombrá las dos incógnitas.', 'Escribí qué cuenta cada letra.'],
        ['Cada dato da una ecuación.', ''],
        ['Resolvé el sistema.', ''],
        ['Hacé dos controles.', 'Que se cumplan las ecuaciones y que los números tengan sentido en el problema.']
      ],
      ejemplo: {
        t: 'En una granja hay 25 animales, entre gallinas y conejos. Se cuentan 64 patas. ¿Cuántos hay de cada uno?',
        pasos: [
          ['<i>g</i> + <i>c</i> = 25', 'Las gallinas y los conejos son 25.'],
          ['2<i>g</i> + 4<i>c</i> = 64', 'Dos patas por gallina y cuatro por conejo.'],
          ['25 − <i>c</i> = 32 − 2<i>c</i>', 'Despejamos las gallinas en las dos e igualamos.'],
          ['<i>c</i> = 7', `Entonces las gallinas son ${m('25 − 7 = 18')}.`],
          ['2 · 18 + 4 · 7 = 64', 'Comprobamos. Son enteros positivos: sirven.']
        ]
      },
      cuidado: 'Si el sistema da 7,5 conejos, la cuenta puede estar bien, pero el problema no tiene solución.',
      videos: [['ochenta-empanadas', 'Las 80 empanadas']],
      ej: [
        {
          tipo: 'op', ini: [30, 6, 4, 146], rnd: () => { const t = azar(20, 40), a = azar(5, 8), b = azar(2, 4), k = azar(5, t - 5); return [t, a, b, a * k + b * (t - k)]; },
          make: (t, a, b, s) => ({
            q: `En ${t} mesas, unas de ${a} lugares y otras de ${b}, entran ${s} personas. Si ${x} son las mesas de ${a} e ${y} las de ${b}, ¿qué sistema sirve?`, ok: 2,
            ops: [sis(`${x} + ${y} = ${s}`, `${a}${x} + ${b}${y} = ${t}`), sis(`${x} + ${y} = ${t}`, `${a + b}(${x} + ${y}) = ${s}`), sis(`${x} + ${y} = ${t}`, `${a}${x} + ${b}${y} = ${s}`)],
            pistas: ['Una ecuación cuenta mesas. La otra cuenta personas.', `Las mesas de ${a} aportan ${m(`${a}${x}`)} personas.`],
            err: [[0, 'Están cambiados el total de mesas y el de personas.'], [1, 'No todas las mesas tienen la misma cantidad de lugares.']],
            por: 'La primera cuenta mesas y la segunda, personas.'
          })
        },
        {
          tipo: 'num', ini: [35, 94], rnd: () => { const g = azar(5, 25), c = azar(4, 20); return [g + c, 2 * g + 4 * c]; },
          make: (t, pt) => ({
            q: `En una bicicletería hay ${t} vehículos, entre bicicletas (2 ruedas) y cuatriciclos (4 ruedas). Son ${pt} ruedas. ¿Cuántos hay de cada uno?`, r: [(4 * t - pt) / 2, (pt - 2 * t) / 2], rot: ['Bicicletas', 'Cuatriciclos'],
            pistas: [`${m(`${x} + ${y} = ${t}`)} y ${m(`2${x} + 4${y} = ${pt}`)}.`, `Si fueran todas bicicletas habría ${2 * t} ruedas. ¿Cuántas sobran?`],
            err: [[[(pt - 2 * t) / 2, (4 * t - pt) / 2], 'Están al revés.']],
            por: `Sobran ${pt - 2 * t} ruedas, de a 2 por cuatriciclo: son ${(pt - 2 * t) / 2}. El resto, ${(4 * t - pt) / 2}, son bicicletas.`
          })
        },
        {
          tipo: 'num', ini: [2, 11000, 5, 20000], rnd: () => { const j = azar(3, 9) * 500, a = azar(3, 9) * 1000, k = azar(2, 4), l = k + azar(1, 3); return [k, k * j + a, l, l * j + a]; },
          make: (k, c, l, d) => ({
            q: `${k} jugos y un sándwich cuestan $${n(c)}. ${l} jugos y un sándwich, $${n(d)}. ¿Cuánto cuesta cada cosa?`, r: [(d - c) / (l - k), c - k * (d - c) / (l - k)], rot: ['Jugo ($)', 'Sándwich ($)'],
            pistas: ['El sándwich es el mismo. ¿Qué se agregó en la segunda compra?', `${l - k > 1 ? `${l - k} jugos cuestan` : 'Un jugo cuesta'} $${n(d - c)}.`],
            err: [[[c - k * (d - c) / (l - k), (d - c) / (l - k)], 'Están al revés.'], [[d - c, c - k * (d - c)], `Esa diferencia es de ${l - k} jugos, no de uno.`]],
            por: `${m(`${l - k > 1 ? l - k : ''}${x} = ${n(d - c)}`)}: el jugo cuesta $${n((d - c) / (l - k))} y el sándwich, $${n(c - k * (d - c) / (l - k))}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: 'En un micro viajan 41 personas, adultos y chicos. Los adultos son 6 más que los chicos. ¿Cuántos chicos hay?', ok: 1, ops: ['17,5', 'No tiene solución: los datos no pueden ser así', '18'],
            pistas: [`${m(`${x} + ${y} = 41`)} y ${m(`${x} − ${y} = 6`)}.`, 'El sistema da 17,5. ¿Tiene sentido?'],
            err: [[0, 'Es la solución del sistema, pero no puede haber medio chico.'], [2, 'Con 18 chicos y 24 adultos son 42. No se redondea.']],
            por: 'El sistema tiene solución, pero el problema no.'
          })
        },
        {
          tipo: 'txt', q: `Inventá un problema que se resuelva con ${m(`${x} + ${y} = 15`)} y ${m(`${x} = 2${y}`)}. ¿Cuál es la solución?`,
          modelo: `Por ejemplo: "Entre dos hermanos tienen 15 figuritas. Uno tiene el doble que el otro. ¿Cuántas tiene cada uno?". Reemplazando, ${m(`3${y} = 15`)}: tienen 10 y 5.`,
          mirar: ['Los dos datos del enunciado dan esas ecuaciones.', 'La solución es 10 y 5, y tiene sentido.']
        }
      ]
    }
  ],

  diag: [
    { t: 'incognitas', q: `¿Qué par cumple ${m(`3${x} − ${y} = 5`)}?`, ok: 2, ops: [par(1, 3), par(4, 3), par(3, 4)], err: { 0: 'Da 0. Reemplazá primero la primera coordenada.', 1: 'Da 9. Son los números correctos en el otro orden.' } },
    { t: 'incognitas', q: `¿Cómo queda ${y} despejada en ${m(`4${x} + 2${y} = 14`)}?`, ok: 0, ops: [m(`${y} = 7 − 2${x}`), m(`${y} = 7 − 4${x}`), m(`${y} = 14 − 2${x}`)], err: { 1: `También hay que dividir por 2 el término con ${x}.`, 2: 'También hay que dividir el 14 por 2.' } },
    { t: 'cuantas', q: `¿Cuántas soluciones tiene?${sis(`${y} = 5${x} + 1`, `${y} = 5${x} − 4`)}`, ok: 1, ops: ['Una', 'Ninguna', 'Infinitas'], err: { 0: 'Tienen la misma pendiente: no se cortan.', 2: 'Las partes fijas son distintas: no son la misma recta.' } },
    { t: 'cuantas', q: '¿Cuándo tiene un sistema una sola solución?', ok: 2, ops: ['Siempre que haya dos ecuaciones', 'Cuando las rectas tienen la misma pendiente', 'Cuando las rectas tienen pendientes distintas'], err: { 0: 'Pueden ser paralelas o la misma recta.', 1: 'En ese caso son paralelas o la misma recta.' } },
    { t: 'igualacion', q: `¿Cuál es la solución?${sis(`${y} = 2${x} + 1`, `${y} = ${x} + 4`)}`, ok: 0, ops: [par(3, 7), par(7, 3), par(5, 11)], err: { 1: `Están cambiadas: ${x} es 3.`, 2: 'Al pasar el 1 hay que restarlo, no sumarlo.' } },
    { t: 'igualacion', q: 'Dos números suman 20 y su diferencia es 4. ¿Cuáles son?', ok: 1, ops: ['16 y 4', '12 y 8', '24 y 16'], err: { 0: 'Suman 20, pero la diferencia es 12.', 2: 'Falta dividir por 2.' } },
    { t: 'problemas', q: `Se compran 3 lápices y 2 gomas por $4.100. Si ${x} es el precio del lápiz e ${y} el de la goma, ¿qué ecuación sirve?`, ok: 0, ops: [m(`3${x} + 2${y} = 4.100`), m(`5(${x} + ${y}) = 4.100`), m(`2${x} + 3${y} = 4.100`)], err: { 1: 'No son 5 de cada uno.', 2: 'Están cambiadas las cantidades.' } },
    { t: 'problemas', q: 'Un sistema da 6,5 autos y 3 motos. ¿Qué conclusión sacás?', ok: 2, ops: ['Hay 7 autos', 'Seguro hay un error de cuentas', 'El problema no tiene solución con esos datos'], err: { 0: 'Con 7 no se cumplen las ecuaciones.', 1: 'La cuenta puede estar bien. Lo que falla es el sentido.' } }
  ],

  examen: [
    {
      temas: ['incognitas'], q: [`Partí de ${m(`5${x} + ${y} = 9`)}.`, [`Despejá ${y}.`, 'Encontrá tres soluciones, una con un número negativo.', '¿Qué forman todas las soluciones en un gráfico?']],
      res: [`<b>a)</b> ${m(`${y} = 9 − 5${x}`)}.`, `<b>b)</b> Por ejemplo, ${par(0, 9)}, ${par(1, 4)} y ${par(2, -1)}.`, '<b>c)</b> Una recta, de pendiente −5.'],
      si: 'Comprueba los pares en la ecuación.', no: 'Decir que tiene una sola solución.'
    },
    {
      temas: ['cuantas'], q: ['Sin resolver, decidí cuántas soluciones tiene cada sistema. Justificá.', [`${m(`${y} = 3${x} − 8`)} con ${m(`${y} = −3${x} + 8`)}`, `${m(`${x} + ${y} = 6`)} con ${m(`5${x} + 5${y} = 30`)}`, `${m(`${y} = 4${x} + 2`)} con ${m(`8${x} − 2${y} = 1`)}`]],
      res: ['<b>a)</b> Una: las pendientes son 3 y −3.', '<b>b)</b> Infinitas: la segunda es la primera multiplicada por 5.', `<b>c)</b> Ninguna: en la segunda, ${m(`${y} = 4${x} − 0,5`)}. Misma pendiente y distinta parte fija.`],
      si: 'Compara pendientes y partes fijas.', no: 'Contestar "una" en las tres porque hay dos ecuaciones.'
    },
    {
      temas: ['igualacion'], q: ['Resolvé por igualación y comprobá en las dos ecuaciones.', [`${m(`${y} = 6${x} − 5`)} con ${m(`${y} = 2${x} + 7`)}`, `${m(`3${x} + ${y} = 4`)} con ${m(`${x} − ${y} = 8`)}`]],
      res: [`<b>a)</b> ${m(`4${x} = 12`)}: ${par(3, 13)}. ${m('6 · 3 − 5 = 13')} y ${m('2 · 3 + 7 = 13')}.`, `<b>b)</b> ${m(`4 − 3${x} = ${x} − 8`)}: ${par(3, -5)}. ${m('3 · 3 + (−5) = 4')} y ${m('3 − (−5) = 8')}.`],
      si: 'Da el par completo y lo comprueba.', no: `Dar solo el valor de ${x}.`
    },
    {
      temas: ['problemas'], q: ['Un cine vendió 90 combos: chicos, a $3.500, y grandes, a $5.000. Recaudó $375.000.', ['Nombrá las incógnitas y escribí el sistema.', 'Resolvelo y contestá.']],
      res: [`<b>a)</b> ${x}: combos chicos; ${y}: grandes. ${m(`${x} + ${y} = 90`)} y ${m(`3.500${x} + 5.000${y} = 375.000`)}.`, `<b>b)</b> 50 chicos y 40 grandes: ${m('3.500 · 50 + 5.000 · 40 = 175.000 + 200.000 = 375.000')}.`],
      si: 'Aclara qué cuenta cada letra y comprueba.', no: 'Llegar a los números probando, sin explicar.'
    },
    {
      temas: ['problemas', 'igualacion'], q: ['Una canilla pierde agua en un balde que ya tiene 2 L y suma 0,5 L por hora. Otro balde tiene 8 L y pierde 1 L por hora.', ['Escribí una ecuación para cada balde.', '¿Cuándo tienen la misma cantidad? ¿Cuánta?']],
      res: [`<b>a)</b> ${m(`${y} = 0,5${x} + 2`)} e ${m(`${y} = −${x} + 8`)}.`, `<b>b)</b> ${m(`1,5${x} = 6`)}: a las 4 horas, con 4 L cada uno.`],
      si: 'Interpreta las dos coordenadas del corte.', no: 'Contestar solo "4".'
    },
    {
      temas: ['cuantas', 'problemas'], q: ['Dos amigas compran en el mismo puesto. Una paga $9.000 por 2 pulseras y 1 collar. La otra, $18.000 por 4 pulseras y 2 collares.', ['¿Se puede saber cuánto cuesta cada cosa?', 'Agregá un dato para que la respuesta sea única.']],
      res: ['<b>a)</b> No: la segunda compra es el doble de la primera. Es la misma ecuación, y hay infinitos pares que la cumplen.', '<b>b)</b> Por ejemplo, que un collar cuesta $1.500 más que una pulsera: la pulsera sale $2.500 y el collar, $4.000.'],
      si: 'Reconoce que las dos ecuaciones son equivalentes.', no: 'Inventar un precio y dar por terminado a.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[7].resumen = {
  incognitas: [
    ['Qué es una solución', 'Es un par de números que cumple la ecuación. El primero es {x} y el segundo, {y}.', '(1; 3) cumple {x + y = 4}, porque {1 + 3 = 4}.', '', 'El orden importa.'],
    ['Cuántas hay', 'Infinitas, y en el gráfico forman una recta.', 'También cumplen (4; 0) y (5; −1).', '{ax + by = c}, si {a} y {b} no son los dos 0', ''],
    ['Despejar', 'Es dejar sola una letra. Hacé lo mismo en los dos miembros.', '{6x + 2y = 10}<br>{2y = 10 − 6x}<br>{y = 5 − 3x}', '', 'Al dividir, se dividen todos los términos.']
  ],
  cuantas: [
    ['Qué es un sistema', 'Son dos ecuaciones que se tienen que cumplir a la vez. La solución es el punto que está en las dos rectas.', '(5; −2) cumple {x + y = 3} y también {x − y = 7}.', '', ''],
    ['Cuántas soluciones tiene', 'Si las rectas se cortan, una. Si son paralelas, ninguna. Si son la misma, infinitas.', '{y = 2x + 5} y {y = 2x − 3} son paralelas: ninguna.', 'Pendientes distintas: una.<br>Misma pendiente y distinta parte fija: ninguna.<br>Todo igual: infinitas.', '']
  ],
  igualacion: [
    ['Resolver por igualación', 'Despejá la misma letra en las dos ecuaciones y poné un igual entre lo que quedó.', '{y = 3x − 7} con {y = 8 − 2x}<br>{3x − 7 = 8 − 2x}<br>{5x = 15}, así que {x = 3}.<br>{y = 3 · 3 − 7 = 2}', '', 'Falta poco: comprobá el par en las dos ecuaciones.'],
    ['Si la letra se va', 'Una igualdad falsa quiere decir que no hay solución. Una verdadera, que hay infinitas.', '{4 = 9}: ninguna.<br>{4 = 4}: infinitas.', '', '']
  ],
  problemas: [
    ['Del problema al sistema', 'Escribí qué cuenta cada letra. Después, una ecuación por cada dato.', '25 animales, gallinas y conejos, y 64 patas:<br>{g + c = 25}<br>{2g + 4c = 64}', '', ''],
    ['Controlar la respuesta', 'Fijate dos cosas: que se cumplan las dos ecuaciones y que los números tengan sentido.', '18 gallinas y 7 conejos: {18 + 7 = 25} y {36 + 28 = 64}.', '', 'Si da 7,5 conejos, el problema no tiene solución.']
  ]
};
CAPS[7].figs = { incognitas: 1, cuantas: 1 };
