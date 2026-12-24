// Capítulo 14
CAPS[14] = (() => {
const pa = a => a * (a - 1) / 2;                                     // pares sin orden entre a
const f = (a, b) => m(fr(a, b));
// Tabla de 36 casillas
const t36 = (en, rot) => { const k = 18, x0 = 116, y0 = 36; let s = T(x0 + 54, 13, 'azul', 'f') + T(x0 - 28, y0 + 58, 'rojo', 'f der'); for (let i = 1; i <= 6; i++) { s += T(x0 + (i - .5) * k, y0 - 5, i) + T(x0 - 11, y0 + (i - .5) * k + 5, i); for (let j = 1; j <= 6; j++) s += R(x0 + (j - 1) * k, y0 + (i - 1) * k, k, k, en(i, j) ? 'g' : 'b'); } return svg(340, 150, s, rot); };
// Árbol de dos etapas con fracciones [num, den]
const arbol = (a, b, [r, z]) => { const h = 176, q = (x, y, t) => T(x, y + 5, t, 'f'), t = a + b; return svg(340, h, C(16, 88, 3.5, 'n') + L(20, 88, 104, 44) + L(20, 88, 104, 132) + q(128, 44, r) + q(128, 132, z) + L(152, 44, 246, 22) + L(152, 44, 246, 66) + L(152, 132, 246, 110) + L(152, 132, 246, 154) + q(272, 22, r) + q(272, 66, z) + q(272, 110, r) + q(272, 154, z) + frs(50, 46, a, t) + frs(50, 122, b, t) + frs(190, 11, a - 1, t - 1) + frs(190, 70, b, t - 1) + frs(190, 100, a, t - 1) + frs(190, 158, b - 1, t - 1), 'Árbol de dos etapas sacando sin devolver'); };
return {
  num: 14, titulo: 'Probabilidad: unión, etapas y frecuencia relativa', corto: 'probabilidad',
  mapa: [['sorteos', 'union'], ['independientes'], ['sindevolver', 'muchos'], ['simular']],
  fuera: 'Quedan en el libro por qué sin orden los pares de dos dados no tienen la misma probabilidad (sección 1, página 193), el conteo de secuencias con muchas tiradas (sección 4.2, páginas 198 y 199) y cómo decidir si un dado está cargado (sección 4.3, página 199).',
  previo: 'Este capítulo usa los <a href="#13/grupos">combinaciones</a> (capítulo 13) y la probabilidad de Matemática 1 (capítulo 14).',
  pregunta: 'en un curso de 25 se sortean 2 entradas. ¿Qué probabilidad hay de que vaya al menos uno de dos amigos?',

  temas: [
    {
      id: 'sorteos', t: 'Sorteos', sec: 'Sección 1', pag: '193 y 194', antes: [],
      meta: 'Calcular una probabilidad contando grupos.',
      esencial: [
        ['Probabilidad: casos favorables sobre casos posibles.', 'Vale si todos tienen la misma chance.'],
        ['En un sorteo sin cargos, contá pares o grupos sin orden.', ''],
        ['Contá igual arriba y abajo.', 'Los dos con orden o los dos sin orden.'],
        ['Si cada grupo da la misma cantidad de listas, las dos cuentas dan lo mismo.', '']
      ],
      fig: () => { const l = ['A', 'B', 'C', 'D', 'E', 'F']; let s = '', i = 0; for (let a = 0; a < 6; a++) for (let b = a + 1; b < 6; b++, i++) { const X = 40 + (i % 5) * 54, Y = 6 + Math.floor(i / 5) * 34; s += R(X, Y, 44, 26, i === 0 ? 'g' : 'b') + T(X + 22, Y + 18, l[a] + l[b], i === 0 ? 'f' : ''); } return svg(340, 108, s, 'Los 15 pares que se pueden formar con 6 personas. El par AB está marcado'); },
      ejemplo: {
        t: 'Entre 6 personas, A, B, C, D, E y F, se sortean 2 lugares. ¿Qué probabilidad hay de que salgan A y B?',
        pasos: [
          [`${fr('6 · 5', 2)} = 15`, 'Los pares posibles, sin orden.'],
          ['1', 'Uno solo es AB.'],
          [fr(1, 15), 'La probabilidad.'],
          [`${fr(2, 30)} = ${fr(1, 15)}`, 'Contando con orden, AB y BA entre 30 listas, da lo mismo.']
        ]
      },
      cuidado: 'No mezcles. Si abajo contás pares sin orden, arriba AB y BA es un solo caso.',
      videos: [['contar-igual-arriba-y-abajo', 'Contar igual arriba y abajo']],
      ej: [
        {
          tipo: 'num', ini: [9], rnd: () => [azar(5, 15)],
          make: a => ({
            q: `Entre ${a} personas se sortean 2 premios iguales. ¿Qué probabilidad hay de que los ganen Ema y Leo?`, r: F(1, pa(a)),
            pistas: ['¿Cuántos pares sin orden hay?', m(`${fr(`${a} · ${a - 1}`, 2)} = ${pa(a)}`)],
            err: [[F(2, pa(a)), 'Mezclaste: abajo contaste sin orden y arriba, con orden.'], [F(1, a * (a - 1)), 'Mezclaste: abajo contaste con orden y arriba, sin orden.'], [F(2, a), 'Esa es la probabilidad de que gane uno de ellos en particular.']],
            por: `Hay ${pa(a)} pares y uno solo es Ema y Leo.`
          })
        },
        {
          tipo: 'num', ini: [8], rnd: () => [azar(5, 14)],
          make: a => ({
            q: `Entre ${a} personas, una es Mora. Se sortean 2 premios iguales. ¿Qué probabilidad tiene Mora de ganar uno?`, r: F(2, a),
            pistas: ['¿Cuántos pares incluyen a Mora?', `Mora con cada una de las otras: ${a - 1} pares, de ${pa(a)}.`],
            err: [[F(1, a), 'Hay dos premios, no uno.'], [F(1, pa(a)), 'Mora aparece en más de un par.']],
            por: `${m(`${fr(a - 1, pa(a))} = ${simple(2, a)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [7], rnd: () => [azar(5, 10)],
          make: a => ({
            q: `De ${a} libros se eligen 3 al azar. ¿Qué probabilidad hay de que salgan justo los 3 que querés?`, r: F(6, a * (a - 1) * (a - 2)),
            pistas: ['Contá los grupos de 3 sin orden.', m(`${fr(`${a} · ${a - 1} · ${a - 2}`, 6)} = ${a * (a - 1) * (a - 2) / 6}`)],
            err: [[F(1, a * (a - 1) * (a - 2)), 'Los tres pueden salir en 6 órdenes.'], [F(3, a), 'Esa es la probabilidad de que salga uno en particular.']],
            por: `Hay ${a * (a - 1) * (a - 2) / 6} grupos y uno solo es el que querés.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: 'Cuatro personas sacan un papel cada una, por turno. Uno solo tiene premio. ¿Quién tiene más chances?', ok: 2, ops: ['La primera', 'La última', 'Todas las mismas'],
            pistas: ['El papel con premio puede caer en cualquier turno.', '¿Algún turno es distinto de otro antes de empezar?'],
            err: [[0, 'Saca con más papeles, pero hay uno solo con premio.'], [1, 'Puede que el premio ya haya salido.']],
            por: 'El premio cae en cualquiera de los 4 turnos con la misma probabilidad.'
          })
        },
        {
          tipo: 'txt', q: 'Entre 5 personas se sortean 2 lugares. Alguien dice: "la probabilidad de que salgan Eva y Juan es 2 sobre 10". ¿Qué se confundió?',
          modelo: 'Los 10 son pares sin orden. Ahí Eva y Juan es un solo par, así que es 1 sobre 10. Con orden serían 2 favorables, pero sobre 20 listas. Mezcló las dos maneras.',
          mirar: ['Dice que se mezcló con orden y sin orden.', 'Llega a un décimo.']
        }
      ]
    },
    {
      id: 'union', t: 'Al menos uno de dos', sec: 'Sección 2', pag: '194 y 195', antes: [],
      meta: 'Calcular la probabilidad de "A o B" sin contar dos veces.',
      esencial: [
        ['"A o B" quiere decir que pasa al menos uno de los dos.', 'También cuenta si pasan los dos.'],
        ['Se suman las dos probabilidades y se resta la de "A y B".', 'Ese caso quedó contado dos veces.'],
        ['Si no pueden pasar a la vez, solo se suman.', ''],
        ['Otro camino: 1 menos la probabilidad de que no pase ninguno.', '']
      ],
      fig: () => t36((i, j) => i <= 2 || j === 1, 'Tabla de 36 casillas. Están marcadas las filas 1 y 2 del dado rojo y la columna 1 del azul: 16 casillas'),
      ejemplo: {
        t: 'Se tiran un dado rojo y uno azul. ¿Qué probabilidad hay de que el rojo sea menor que 3 o el azul sea 1?',
        pasos: [
          [fr(12, 36), 'Rojo 1 o 2: dos filas de 6 casillas.'],
          [fr(6, 36), 'Azul 1: una columna.'],
          [fr(2, 36), 'Las dos cosas: (1; 1) y (2; 1). Se contaron dos veces.'],
          [`${fr('12 + 6 − 2', 36)} = ${fr(16, 36)} = ${fr(4, 9)}`, 'Restamos una vez lo repetido.']
        ]
      },
      cuidado: 'Antes de sumar, fijate si los dos sucesos pueden pasar a la vez.',
      videos: [['contado-dos-veces', 'Contado dos veces']],
      ej: [
        {
          tipo: 'num', ini: [28, 14, 9, 5], rnd: () => { let t, a, b, c; do { t = azar(20, 35); a = azar(6, 16); b = azar(6, 16); c = azar(2, 5); } while (a + b - c >= t); return [t, a, b, c]; },
          make: (t, a, b, c) => ({
            q: `En un curso de ${t}, ${a} van en bici, ${b} van caminando y ${c} de ellos hacen las dos cosas, según el día. Se elige a alguien al azar. ¿Qué probabilidad hay de que vaya en bici o caminando?`, r: F(a + b - c, t),
            pistas: [`¿Cuántas veces quedan contados los ${c} que hacen las dos cosas?`, m(`${a} + ${b} − ${c} = ${a + b - c}`)],
            err: [[F(a + b, t), `Los ${c} que hacen las dos cosas quedaron contados dos veces.`], [F(a + b - 2 * c, t), 'Los que hacen las dos cosas también cumplen: se restan una sola vez.']],
            por: `Son ${a + b - c} de ${t}.`
          })
        },
        {
          tipo: 'num', ini: [0.5, 0.4, 0.2], rnd: () => { let a, b, c; do { a = azar(3, 7); b = azar(2, 6); c = azar(1, 3); } while (a + b - c > 9 || c >= a || c >= b); return [a / 10, b / 10, c / 10]; },
          make: (a, b, c) => ({
            q: `La probabilidad de que llueva hoy es ${n(a)}; la de que haya viento, ${n(b)}, y la de que pasen las dos cosas, ${n(c)}. ¿Qué probabilidad hay de que llueva o haya viento?`, r: +(a + b - c).toFixed(4),
            pistas: ['¿Qué caso se cuenta dos veces al sumar?', m(`${n(a)} + ${n(b)} − ${n(c)}`)],
            err: [[+(a + b).toFixed(4), 'Falta restar el caso en que pasan las dos.'], [+(a * b).toFixed(4), 'Eso no corresponde: se pide que pase al menos una.']].filter(e => e[0] !== +(a + b - c).toFixed(4)),
            por: `${m(`${n(a)} + ${n(b)} − ${n(c)} = ${n(+(a + b - c).toFixed(4))}`)}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 3)],
          make: t => {
            const [q, ok, por] = [['Se tira un dado. A: sale par. B: sale 3.', 0, 'El 3 no es par: no pueden pasar a la vez.'], ['Se tira un dado. A: sale par. B: sale mayor que 3.', 1, 'El 4 y el 6 cumplen las dos cosas.'], ['Se saca una carta. A: es de copas. B: es un as.', 1, 'El as de copas cumple las dos cosas.'], ['Se elige un número. A: termina en 5. B: termina en 0.', 0, 'Un número no termina en 5 y en 0 a la vez.']][t];
            return { q: `${q} Para calcular "A o B", ¿alcanza con sumar?`, ok, ops: ['Sí, no pueden pasar a la vez', 'No, hay que restar los que cumplen las dos'], pistas: ['Buscá un resultado que cumpla las dos.', 'Si no hay ninguno, no se cuenta nada dos veces.'], err: [[1 - ok, por]], por };
          }
        },
        {
          tipo: 'num', ini: [2, 5], rnd: () => [azar(1, 5), azar(1, 6)],
          make: (a, b) => ({
            q: `Se tiran un dado rojo y uno azul. ¿Qué probabilidad hay de que el rojo sea ${a === 1 ? '1' : `${a} o menos`} o el azul sea ${b}?`, r: F(6 * a + 6 - a, 36),
            pistas: ['Pensá en la tabla de 36 casillas.', `Son ${m(`${6 * a} + 6 − ${a}`)} casillas.`],
            err: [[F(6 * a + 6, 36), 'Las casillas donde se cruzan quedaron contadas dos veces.']],
            por: `${m(`${fr(6 * a + 6 - a, 36)}`)}${mcd(5 * a + 6, 36) > 1 ? `, que es ${m(simple(5 * a + 6, 36))}` : ''}.`
          })
        },
        {
          tipo: 'txt', q: 'Alguien suma dos probabilidades, 0,7 y 0,6, y dice que "A o B" tiene probabilidad 1,3. ¿Qué pasó?',
          modelo: 'Una probabilidad no puede ser mayor que 1. Que la suma se pase quiere decir que A y B pueden pasar a la vez, y ese caso quedó contado dos veces. Hay que restarlo.',
          mirar: ['Dice que no puede pasar de 1.', 'Dice que hay casos contados dos veces.']
        }
      ]
    },
    {
      id: 'independientes', t: 'Ensayos independientes', sec: 'Sección 3', pag: '195 y 196', antes: [],
      meta: 'Multiplicar probabilidades cuando un ensayo no influye en el otro.',
      esencial: [
        ['Dos ensayos son independientes si uno no cambia las probabilidades del otro.', 'Dados, monedas o sacar devolviendo.'],
        ['Entonces, la probabilidad de que pasen las dos cosas es el producto.', ''],
        ['Con tres ensayos o más, se sigue multiplicando.', ''],
        ['Para "al menos una vez", usá el contrario.', '1 menos la probabilidad de que no pase ninguna.']
      ],
      fig: () => { const X = 110, Y = 8, k = 120; let s = R(X, Y, k, k, 'b') + R(X, Y, k / 6 * 2, k / 2, 'g'); for (let i = 1; i < 6; i++) s += L(X + i * k / 6, Y, X + i * k / 6, Y + k); s += L(X, Y + k / 2, X + k, Y + k / 2); for (let i = 1; i <= 6; i++) s += T(X + (i - .5) * k / 6, Y + k + 17, i); return svg(340, 152, s + T(X - 12, Y + 36, 'cara', 'der') + T(X - 12, Y + 96, 'ceca', 'der'), 'Cuadrado partido en seis columnas, por el dado, y dos filas, por la moneda. Están marcados 1 y 2 con cara'); },
      ejemplo: {
        t: 'Se tiran un dado y una moneda. ¿Qué probabilidad hay de sacar menos de 3 y cara?',
        pasos: [
          [`${fr(2, 6)} = ${fr(1, 3)}`, 'Sacar 1 o 2 en el dado.'],
          [fr(1, 2), 'Sacar cara. El dado no influye en la moneda.'],
          [`${fr(1, 3)} · ${fr(1, 2)} = ${fr(1, 6)}`, 'La mitad de un tercio. En el dibujo, 2 de 12 partes.']
        ]
      },
      cuidado: 'Para que pasen las dos cosas se multiplica. El resultado es menor que cada probabilidad.',
      videos: [['una-parte-de-otra-parte', 'Que pasen las dos cosas']],
      ej: [
        {
          tipo: 'num', ini: [1, 4, 2, 3], rnd: () => { const b = azar(3, 6), d = azar(3, 6); return [azar(1, b - 1), b, azar(1, d - 1), d]; },
          make: (a, b, c, d) => ({
            q: `En una ruleta, la probabilidad de ganar es ${f(a, b)}. En otra, ${f(c, d)}. Girás las dos. ¿Qué probabilidad hay de ganar en ambas?`, r: F(a * c, b * d),
            pistas: ['¿Una ruleta influye en la otra?', m(`${fr(a, b)} · ${fr(c, d)}`)],
            err: [[F(a * d + c * b, b * d), 'Sumaste. Para que pasen las dos cosas se multiplica.'], [F(a + c, b + d), 'Las fracciones se multiplican, no se juntan así.']],
            por: `${m(`${fr(a, b)} · ${fr(c, d)} = ${fr(a * c, b * d)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [4], rnd: () => [azar(2, 7)],
          make: k => ({
            q: `Se tira una moneda ${k} veces. ¿Qué probabilidad hay de que salgan todas caras?`, r: F(1, 2 ** k),
            pistas: ['Cada tiro es independiente de los otros.', `Multiplicá ${m(fr(1, 2))} por sí mismo ${k} veces.`],
            err: [[F(1, 2 * k), `${m(`2<sup>${k}</sup>`)} es 2 multiplicado ${k} veces, no 2 · ${k}.`], [F(k, 2), 'Las probabilidades se multiplican, no se suman.'], [F(1, 2), 'Esa es la probabilidad de un solo tiro.']].filter(e => e[0].a * 2 ** k !== e[0].b),
            por: `${m(`2<sup>${k}</sup> = ${2 ** k}`)}: una secuencia entre ${2 ** k}.`
          })
        },
        {
          tipo: 'num', ini: [3, 2], rnd: () => { const [b, k] = elegir([3, 2], [4, 2], [5, 2], [3, 3], [2, 3], [2, 4], [2, 5], [6, 2], [4, 3]); return [b, k]; },
          make: (b, k) => ({
            q: `En cada tiro, la probabilidad de acertar es ${f(1, b)}, siempre la misma. ¿Qué probabilidad hay de acertar al menos una vez en ${k} tiros?`, r: F(b ** k - (b - 1) ** k, b ** k),
            pistas: ['¿Qué probabilidad hay de no acertar ninguna vez?', `No acertar ninguna: ${m(`${fr((b - 1) ** k, b ** k)}`)}.`],
            err: [[F((b - 1) ** k, b ** k), 'Esa es la de no acertar nunca. Falta restarla de 1.'], [F(k, b), 'Al sumar, los casos con más de un acierto se cuentan varias veces.'], [F(1, b ** k), 'Esa es la de acertar siempre.']].filter(e => e[0].a * b ** k !== e[0].b * (b ** k - (b - 1) ** k)),
            por: `${m(`1 − ${fr((b - 1) ** k, b ** k)} = ${fr(b ** k - (b - 1) ** k, b ** k)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 3)],
          make: t => {
            const [q, ok, por] = [['Tirar dos veces un mismo dado', 0, 'El dado no recuerda lo que salió.'], ['Sacar dos cartas sin devolver la primera', 1, 'La primera cambia lo que queda en el mazo.'], ['Sacar una bolita, devolverla y sacar otra', 0, 'Al devolverla, la bolsa queda como al principio.'], ['Repartir dos premios distintos sin que una persona gane los dos', 1, 'Quien ganó el primero ya no participa del segundo.']][t];
            return { q: `${q}. ¿Son ensayos independientes?`, ok, ops: ['Sí', 'No'], pistas: ['¿Lo que sale primero cambia las chances de lo segundo?', '¿Queda todo igual que al principio?'], err: [[1 - ok, por]], por };
          }
        },
        {
          tipo: 'txt', q: '¿Por qué la probabilidad de sacar 5 en un dado y ceca en una moneda es más chica que la de sacar 5?',
          modelo: 'Sacar 5 pasa un sexto de las veces. De esas, solo en la mitad sale además ceca. Queda la mitad de un sexto: un doceavo.',
          mirar: ['Dice que se toma una parte de otra parte.', 'Llega a un doceavo.']
        }
      ]
    },
    {
      id: 'sindevolver', t: 'Extracciones sin devolución', sec: 'Sección 3.1', pag: '196 a 198', antes: ['independientes'],
      meta: 'Usar un árbol cuando lo primero cambia lo que queda.',
      esencial: [
        ['Al sacar sin devolver, cambia lo que queda.', 'Hay uno menos en total y, quizás, uno menos del que buscás.'],
        ['Por un camino del árbol se multiplica.', 'Cada fracción, con lo que queda en ese momento.'],
        ['Si sirven varios caminos, se suman.', ''],
        ['Todos los caminos juntos suman 1.', 'Sirve para controlar.']
      ],
      fig: () => arbol(5, 3, ['roja', 'azul']),
      ejemplo: {
        t: 'Una bolsa tiene 5 fichas rojas y 3 azules. Se sacan dos sin devolver. ¿Qué probabilidad hay de que sean de distinto color?',
        pasos: [
          [`${fr(5, 8)} · ${fr(3, 7)} = ${fr(15, 56)}`, 'Roja y después azul: quedan 7 fichas, 3 azules.'],
          [`${fr(3, 8)} · ${fr(5, 7)} = ${fr(15, 56)}`, 'Azul y después roja: quedan 5 rojas entre 7.'],
          [`${fr(15, 56)} + ${fr(15, 56)} = ${fr(30, 56)}`, 'Sirven los dos caminos: se suman.'],
          [fr(15, 28), 'Simplificamos.']
        ]
      },
      cuidado: 'En la segunda extracción cambia el denominador. Y si salió del que buscás, también el numerador.',
      videos: [['sacar-sin-devolver', 'Sacar sin devolver']],
      ej: [
        {
          tipo: 'num', ini: [6, 4], rnd: () => { let a, b; do { a = azar(3, 8); b = azar(2, 7); } while (a === 4 && b < 4); return [a, b]; },
          make: (a, b) => ({
            q: `Una caja tiene ${a} lápices con punta y ${b} sin punta. Se sacan dos sin devolver. ¿Qué probabilidad hay de que los dos tengan punta?`, r: F(a * (a - 1), (a + b) * (a + b - 1)),
            pistas: ['Si el primero tiene punta, ¿qué queda en la caja?', m(`${fr(a, a + b)} · ${fr(a - 1, a + b - 1)}`)],
            err: [[F(a * a, (a + b) ** 2), 'Eso vale si se devuelve el primero.'], [F(a * a, (a + b) * (a + b - 1)), 'Queda también un lápiz con punta menos.'], [F(a * (a - 1), (a + b) ** 2), 'También queda un lápiz menos en total.']],
            por: `${m(`${fr(a, a + b)} · ${fr(a - 1, a + b - 1)} = ${fr(a * (a - 1), (a + b) * (a + b - 1))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [6, 3], rnd: () => { let a, b; do { a = azar(2, 7); b = azar(2, 6); } while (a === 5 && b === 3); return [a, b]; },
          make: (a, b) => ({
            q: `En una bolsa hay ${a} caramelos de menta y ${b} de frutilla. Se sacan dos sin devolver. ¿Qué probabilidad hay de que salga uno de cada gusto?`, r: F(2 * a * b, (a + b) * (a + b - 1)),
            pistas: ['¿Cuántos caminos del árbol sirven?', `Menta y frutilla, o frutilla y menta. Cada uno: ${f(a * b, (a + b) * (a + b - 1))}.`],
            err: [[F(a * b, (a + b) * (a + b - 1)), 'Contaste un solo camino. También sirve al revés.'], [F(2 * a * b, (a + b) ** 2), 'Eso vale si se devuelve el primero.']],
            por: `Dos caminos de ${f(a * b, (a + b) * (a + b - 1))}.`
          })
        },
        {
          tipo: 'op', ini: [7, 2], rnd: () => { const b = azar(2, 5); return [b + azar(2, 6), b]; },
          make: (t, b) => ({
            q: `De ${t} cartas, ${b} son comodines. La primera que sacás es un comodín y no la devolvés. ¿Qué probabilidad hay de que la segunda también lo sea?`, ok: 2, ops: [f(b, t), f(b, t - 1), f(b - 1, t - 1)],
            pistas: ['¿Cuántas cartas quedan?', '¿Cuántos comodines quedan?'],
            err: [[0, 'Eso vale si devolvés la primera.'], [1, 'También queda un comodín menos.']],
            por: `Quedan ${t - 1} cartas y ${b - 1 === 1 ? 'un comodín' : `${b - 1} comodines`}.`
          })
        },
        {
          tipo: 'num', ini: [7, 3], rnd: () => { const b = azar(2, 4); return [b + azar(2, 6), b]; },
          make: (t, b) => ({
            q: `De ${t} pilas, ${b} están gastadas. Se eligen dos al azar. ¿Qué probabilidad hay de que haya al menos una gastada?`, r: F(t * (t - 1) - (t - b) * (t - b - 1), t * (t - 1)),
            pistas: ['¿Qué probabilidad hay de que ninguna esté gastada?', `Ninguna gastada: ${m(`${fr(t - b, t)} · ${fr(t - b - 1, t - 1)}`)}.`],
            err: [[F((t - b) * (t - b - 1), t * (t - 1)), 'Esa es la de que ninguna esté gastada. Falta restarla de 1.'], [F(b * (b - 1), t * (t - 1)), 'Esa es la de que las dos estén gastadas.']].filter(e => e[0].a !== t * (t - 1) - (t - b) * (t - b - 1)),
            por: `${m(`1 − ${fr((t - b) * (t - b - 1), t * (t - 1))} = ${fr(t * (t - 1) - (t - b) * (t - b - 1), t * (t - 1))}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Una bolsa tiene 2 fichas blancas y 2 negras. Querés sacar dos blancas. ¿Te conviene devolver la primera o no? Explicá.',
          modelo: 'Conviene devolverla. Así es un medio por un medio: un cuarto. Sin devolver, si la primera es blanca queda 1 blanca entre 3: un medio por un tercio, que es un sexto.',
          mirar: ['Calcula las dos probabilidades.', 'Explica qué queda en la bolsa.']
        }
      ]
    },
    {
      id: 'muchos', t: 'Muchos tiros', sec: 'Sección 4', pag: '198 a 200', antes: ['independientes'],
      meta: 'Saber qué se puede esperar de la frecuencia con pocos y con muchos tiros.',
      esencial: [
        ['La moneda no tiene memoria.', 'Después de cinco caras seguidas, cara y ceca siguen mitad y mitad.'],
        ['La frecuencia relativa es las veces que pasó sobre el total de tiros.', ''],
        ['Con pocos tiros, puede quedar lejos de la probabilidad.', ''],
        ['Con muchos tiros, casi siempre queda cerca.', 'Nunca se puede asegurar.'],
        ['Una frecuencia rara en pocos tiros no prueba que el dado esté cargado.', '']
      ],
      fig: () => columnas([['0', 1], ['1', 5], ['2', 10], ['3', 10], ['4', 5], ['5', 1]], { max: 12, paso: 4, alto: 96, titulo: 'secuencias de 5 tiros, según las caras', rot: 'Cantidad de secuencias de cinco tiros con 0, 1, 2, 3, 4 y 5 caras: 1, 5, 10, 10, 5 y 1' }),
      ejemplo: {
        t: 'Se tira una moneda 5 veces. ¿Es más probable sacar 5 caras o sacar 2 o 3?',
        pasos: [
          ['2 · 2 · 2 · 2 · 2 = 32', 'Las secuencias posibles. Todas tienen la misma probabilidad.'],
          [fr(1, 32), 'Hay una sola con 5 caras.'],
          ['10 + 10 = 20', 'Hay 20 con 2 o 3 caras. En el dibujo son las columnas del medio.'],
          [`${fr(20, 32)} = ${fr(5, 8)}`, 'Lo del medio se arma de muchas más maneras.']
        ]
      },
      cuidado: 'Que con muchos tiros la frecuencia se acerque no quiere decir que la moneda compense lo que salió antes.',
      videos: [['moneda-sin-memoria', 'La moneda no tiene memoria'], ['cada-vez-mas-cerca', 'Cada vez más cerca']],
      ej: [
        {
          tipo: 'op', ini: [6], rnd: () => [azar(3, 9)],
          make: k => ({
            q: `Una moneda pareja cayó ceca ${k} veces seguidas. ¿Qué probabilidad hay de que ahora salga cara?`, ok: 1, ops: ['Más de un medio, porque tiene que compensar', 'Un medio', 'Menos de un medio, porque viene saliendo ceca'],
            pistas: ['¿La moneda sabe lo que salió antes?', 'Los tiros son independientes.'],
            err: [[0, 'La moneda no compensa: no tiene memoria.'], [2, 'Lo que salió antes no influye.']],
            por: 'Cada tiro es independiente de los anteriores.'
          })
        },
        {
          tipo: 'num', ini: [40, 26], rnd: () => { const t = elegir(20, 25, 40, 50, 80, 200); return [t, Math.round(t * azar(35, 68) / 100)]; },
          make: (t, c) => ({
            q: `En ${t} tiros salieron ${c} caras. ¿Cuál es la frecuencia relativa de cara, en decimal?`, r: +(c / t).toFixed(4),
            pistas: ['Son las veces que salió sobre el total.', m(`${c} ÷ ${t}`)],
            err: [[+((t - c) / t).toFixed(4), 'Esa es la de ceca.'], [.5, 'Esa es la probabilidad. La frecuencia sale de los tiros.']].filter(e => e[0] !== +(c / t).toFixed(4)),
            por: `${m(`${c} ÷ ${t} = ${n(+(c / t).toFixed(4))}`)}.`
          })
        },
        {
          tipo: 'op', ini: [8, 800], rnd: () => { const a = elegir(6, 8, 10); return [a, a * elegir(50, 100, 200)]; },
          make: (a, b) => ({
            q: `¿Qué es más difícil de creer con una moneda pareja?`, ok: 1, ops: [`${a * 3 / 4 === Math.round(a * 3 / 4) ? a * 3 / 4 : a - 2} caras en ${a} tiros`, `${n(b * 3 / 4)} caras en ${n(b)} tiros`, 'Las dos cosas igual'],
            pistas: ['¿Con cuántos tiros la frecuencia suele quedar cerca de un medio?', 'Con pocos tiros, un resultado así es bastante común.'],
            err: [[0, 'Con tan pocos tiros, pasa seguido.'], [2, 'Con muchos tiros, la frecuencia casi siempre queda cerca de un medio.']],
            por: 'Con muchos tiros, una frecuencia de 0,75 sería rarísima.'
          })
        },
        {
          tipo: 'num', ini: [2], rnd: () => [azar(0, 6)],
          make: k => ({
            q: `En 6 tiros de una moneda hay 64 secuencias. Con 0, 1, 2, 3, 4, 5 y 6 caras hay 1, 6, 15, 20, 15, 6 y 1. ¿Qué probabilidad hay de sacar exactamente ${k} ${k === 1 ? 'cara' : 'caras'}?`, r: F([1, 6, 15, 20, 15, 6, 1][k], 64),
            pistas: ['¿Cuántas secuencias sirven?', `Son ${[1, 6, 15, 20, 15, 6, 1][k]} de 64.`],
            err: [[F(1, 7), 'Los siete casos no tienen la misma probabilidad.'], [F(k, 6), 'Esa es la frecuencia de caras, no la probabilidad de que pase.']].filter(e => e[0].a * 64 !== e[0].b * [1, 6, 15, 20, 15, 6, 1][k]),
            por: `${f([1, 6, 15, 20, 15, 6, 1][k], 64)}.`
          })
        },
        {
          tipo: 'txt', q: 'Alguien juega siempre a un número que "hace mucho que no sale", porque "ya le toca". ¿Qué le respondés?',
          modelo: 'El sorteo no recuerda los resultados anteriores. En cada sorteo, ese número tiene la misma probabilidad que los demás. Con muchos sorteos las frecuencias se parecen, pero no porque uno compense a otro.',
          mirar: ['Dice que los sorteos son independientes.', 'Dice que el número no tiene más probabilidad.']
        }
      ]
    },
    {
      id: 'simular', t: 'Simular con cifras al azar', sec: 'Sección 4.4', pag: '200', antes: ['muchos'],
      meta: 'Imitar un experimento con cifras al azar y estimar una probabilidad.',
      esencial: [
        ['Simular es imitar un experimento con cifras elegidas al azar.', 'Sirve cuando repetirlo de verdad lleva mucho tiempo.'],
        ['Cada cifra del 0 al 9 aparece con probabilidad un décimo.', ''],
        ['A cada resultado se le dan tantas cifras como pide su probabilidad.', 'Para 0,4 hacen falta 4 cifras de las 10: por ejemplo, 0, 1, 2 y 3.'],
        ['Cada cifra de la lista imita un intento.', ''],
        ['Con muchas repeticiones, la frecuencia estima la probabilidad.', 'Con pocas puede quedar lejos.']
      ],
      fig: () => { const l = [3, 8, 0, 5, 9, 2, 2, 7, 1, 6]; return svg(340, 62, l.map((c, i) => R(20 + i * 30, 4, 30, 30, c < 4 ? 'g' : 'b') + T(35 + i * 30, 25, c, 'f')).join('') + T(170, 54, 'sombreadas, las cifras 0, 1, 2 y 3'), 'Lista 3, 8, 0, 5, 9, 2, 2, 7, 1, 6. Las cifras menores que 4 están sombreadas: son cinco'); },
      ejemplo: {
        t: 'Una arquera ataja un penal con probabilidad 0,4. Simular 10 penales con la lista 3 8 0 5 9 2 2 7 1 6',
        pasos: [
          ['0, 1, 2 y 3: ataja', 'Son 4 cifras de 10, como pide la probabilidad.'],
          ['De 4 a 9: no ataja', 'Son las otras 6.'],
          ['3, 0, 2, 2 y 1', 'En la lista hay 5 atajadas.'],
          ['5 ÷ 10 = 0,5', 'La frecuencia de esta tanda. Con muchas más, se acerca a 0,4.']
        ]
      },
      cuidado: 'Decidí qué cifras son acierto antes de mirar la lista, y no las cambies después.',
      videos: [['cifras-al-azar', 'Imitar con cifras al azar']],
      ej: [
        {
          tipo: 'num', ini: [7], rnd: () => [elegir(1, 2, 4, 6, 7, 8, 9)],
          make: k => ({
            q: `Un colectivo llega a horario con probabilidad 0,${k}. Para simularlo con cifras del 0 al 9, ¿cuántas cifras le das a "llega a horario"?`, r: k,
            pistas: ['Cada cifra tiene probabilidad un décimo.', `0,${k} son ${k} ${k === 1 ? 'décimo' : 'décimos'}.`],
            err: [[10 - k, 'Esas son las de "no llega a horario".'], [1, 'Con una sola cifra, la probabilidad sería 0,1.']].filter(e => e[0] !== k),
            por: `${k} de 10 cifras: ${m(`${k} ÷ 10 = 0,${k}`)}.`
          })
        },
        {
          tipo: 'num', ini: [4, '2907715468'], rnd: () => { let k, l, c; do { k = elegir(2, 3, 4, 6, 7); l = Array.from({ length: 10 }, () => azar(0, 9)).join(''); c = [...l].filter(d => +d < k).length; } while (c === 5 || c === k); return [k, l]; },
          make: (k, l) => {
            const c = [...l].filter(d => +d < k).length; return {
              q: `Las cifras de 0 a ${k - 1} son acierto y las demás, no. ¿Cuántos aciertos hay en esta tanda de 10? <br>${m([...l].join(' '))}`, r: c,
              pistas: ['Recorré la lista y marcá los aciertos.', 'El 0 también cuenta. Una cifra repetida cuenta cada vez.'],
              err: [[10 - c, 'Contaste los que no son acierto.'], [k, 'Esa es la cantidad de cifras elegidas, no los aciertos de la lista.']],
              por: `Son ${[...l].filter(d => +d < k).join(', ') || 'ninguna'}.`
            };
          }
        },
        {
          tipo: 'num', ini: [200, 46], rnd: () => { const t = elegir(100, 200, 400, 500, 1000); return [t, t * azar(11, 44) / 100]; },
          make: (t, c) => ({
            q: `Se simularon ${n(t)} partidos y en ${n(c)} ganó la visita. ¿Qué probabilidad se estima, en decimal?`, r: +(c / t).toFixed(4),
            pistas: ['Es la frecuencia relativa.', m(`${n(c)} ÷ ${n(t)}`)],
            err: [[+((t - c) / t).toFixed(4), 'Esa es la de que no gane la visita.']],
            por: `${m(`${n(c)} ÷ ${n(t)} = ${n(+(c / t).toFixed(4))}`)}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: 'Querés simular tiros de una moneda pareja con cifras al azar. ¿Qué reparto sirve?', ok: 1, ops: ['0 es cara; del 1 al 9, ceca', 'Par es cara; impar, ceca', 'Del 0 al 5, cara; del 6 al 9, ceca'],
            pistas: ['¿Qué probabilidad tiene cada lado?', 'Contá cuántas cifras le tocan a cada uno.'],
            err: [[0, 'Cara tendría probabilidad 0,1.'], [2, 'Del 0 al 5 hay seis cifras: cara tendría 0,6.']],
            por: 'Hay 5 pares (0, 2, 4, 6 y 8) y 5 impares.'
          })
        },
        {
          tipo: 'txt', q: 'Dos estudiantes simulan 10 veces el mismo juego, que se gana con probabilidad 0,3. A una le da 0,1 y al otro, 0,5. ¿Alguien se equivocó? ¿Cómo conseguirían una estimación mejor?',
          modelo: 'No hace falta que haya un error: con 10 repeticiones, la frecuencia puede quedar lejos de la probabilidad. Conviene repetir muchas veces más, o juntar las tandas de todo el curso.',
          mirar: ['Dice que con pocas repeticiones puede variar mucho.', 'Propone hacer muchas más.']
        }
      ]
    }
  ],

  diag: [
    { t: 'sorteos', q: 'Entre 4 personas se sortean 2 lugares iguales. ¿Qué probabilidad hay de que salgan Ana y Beto?', ok: 0, ops: [f(1, 6), f(2, 6), f(1, 12)], err: { 1: 'Hay 6 pares sin orden, y Ana y Beto son uno solo.', 2: 'Hay 12 listas con orden, pero ahí los favorables son 2.' } },
    { t: 'sorteos', q: 'De 7 papeles, 1 tiene premio. Cada persona saca uno. ¿Conviene sacar primero?', ok: 2, ops: ['Sí', 'No, conviene último', 'Da lo mismo'], err: { 0: 'El premio puede estar en cualquier turno.', 1: 'El premio puede estar en cualquier turno.' } },
    { t: 'union', q: 'De 20 personas, 9 tocan la guitarra, 6 cantan y 2 hacen las dos cosas. ¿Cuántas hacen al menos una?', ok: 1, ops: ['15', '13', '11'], err: { 0: 'Las 2 que hacen las dos cosas quedaron contadas dos veces.', 2: 'Las 2 se restan una sola vez: también cumplen.' } },
    { t: 'union', q: 'Se tira un dado. ¿Qué probabilidad hay de que salga 1 o 6?', ok: 0, ops: [f(2, 6), f(1, 36), f(1, 6)], err: { 1: 'Se pide uno u otro, no los dos: se suma.', 2: 'Hay dos resultados que sirven.' } },
    { t: 'independientes', q: 'Se tira un dado dos veces. ¿Qué probabilidad hay de sacar 5 las dos veces?', ok: 1, ops: [f(2, 6), f(1, 36), f(1, 12)], err: { 0: 'Para que pasen las dos cosas se multiplica.', 2: 'Un sexto por un sexto es 1 sobre 36.' } },
    { t: 'independientes', q: 'Se tiran 3 monedas. ¿Qué probabilidad hay de sacar al menos una ceca?', ok: 2, ops: [f(3, 2), f(1, 8), f(7, 8)], err: { 0: 'Una probabilidad no puede ser mayor que 1.', 1: 'Esa es la de no sacar ninguna. Falta restarla de 1.' } },
    { t: 'sindevolver', q: 'Hay 3 fichas verdes y 2 rojas. Sacás una verde y no la devolvés. ¿Qué probabilidad hay de que la segunda sea verde?', ok: 0, ops: [f(2, 4), f(3, 5), f(3, 4)], err: { 1: 'Eso vale si la devolvés.', 2: 'También queda una verde menos.' } },
    { t: 'sindevolver', q: 'En un árbol, dos caminos distintos sirven para lo que pide el problema. ¿Qué se hace con sus probabilidades?', ok: 1, ops: ['Se multiplican', 'Se suman', 'Se elige la mayor'], err: { 0: 'Se multiplica a lo largo de un camino. Entre caminos, se suma.', 2: 'Los dos cumplen: hay que contar los dos.' } },
    { t: 'muchos', q: 'Una moneda cayó cara 4 veces seguidas. ¿Qué es más probable ahora?', ok: 2, ops: ['Ceca', 'Cara', 'Las dos igual'], err: { 0: 'La moneda no compensa.', 1: 'Lo que salió antes no influye.' } },
    { t: 'muchos', q: '¿Dónde es más probable que la frecuencia de cara quede lejos de un medio?', ok: 0, ops: ['En 10 tiros', 'En 1.000 tiros', 'Es igual en los dos'], err: { 1: 'Con muchos tiros, casi siempre queda cerca.', 2: 'La cantidad de tiros importa.' } },
    { t: 'simular', q: 'Algo pasa con probabilidad 0,6. Para simularlo con cifras del 0 al 9, ¿cuáles elegís?', ok: 2, ops: ['Solo el 6', 'Del 0 al 6', 'Del 0 al 5'], err: { 0: 'Una sola cifra tiene probabilidad 0,1.', 1: 'Son siete cifras, porque el 0 también cuenta.' } },
    { t: 'simular', q: '¿Qué simulación estima mejor una probabilidad?', ok: 0, ops: ['Una de 1.000 repeticiones', 'Una de 10 repeticiones', 'Las dos igual'], err: { 1: 'Con pocas, la frecuencia puede quedar lejos.', 2: 'Con muchas, la frecuencia casi siempre queda cerca.' } }
  ],

  examen: [
    {
      temas: ['sorteos'], q: ['Entre 9 estudiantes se sortean 2 viajes iguales.', ['¿Qué probabilidad hay de que ganen Nico y Sol?', '¿Qué probabilidad hay de que gane Sol?']],
      res: [`<b>a)</b> Hay ${m(`${fr('9 · 8', 2)} = 36`)} pares: ${f(1, 36)}.`, `<b>b)</b> Sol está en 8 pares: ${m(`${fr(8, 36)} = ${fr(2, 9)}`)}.`],
      si: 'Cuenta igual arriba y abajo.', no: 'En a, poner 2 sobre 36.'
    },
    {
      temas: ['union'], q: ['Se tiran un dado rojo y uno azul.', ['¿Qué probabilidad hay de que el rojo sea impar o el azul sea mayor que 4?', 'Comprobalo con el contrario.']],
      res: [`<b>a)</b> ${m(`${fr(18, 36)} + ${fr(12, 36)} − ${fr(6, 36)} = ${fr(24, 36)}`)}, que es ${f(2, 3)}.`, `<b>b)</b> Rojo par y azul 4 o menos: ${m('3 · 4 = 12')} casillas. ${m('36 − 12 = 24')}.`],
      si: 'Explica qué se contó dos veces.', no: 'Contestar 30 sobre 36.'
    },
    {
      temas: ['independientes'], q: [`Una jugadora convierte un penal con probabilidad ${f(4, 5)}, siempre la misma. Patea dos.`, ['¿Qué probabilidad hay de que convierta los dos?', '¿Y de que convierta al menos uno?']],
      res: [`<b>a)</b> ${m(`${fr(4, 5)} · ${fr(4, 5)} = ${fr(16, 25)}`)}.`, `<b>b)</b> Ninguno: ${m(`${fr(1, 5)} · ${fr(1, 5)} = ${fr(1, 25)}`)}. Al menos uno: ${f(24, 25)}.`],
      si: 'En b, usa el contrario.', no: 'En b, sumar las dos probabilidades.'
    },
    {
      temas: ['sindevolver'], q: ['Una caja tiene 6 bombones de leche y 3 amargos. Se sacan dos sin devolver.', ['Dibujá el árbol con sus fracciones.', '¿Qué probabilidad hay de que los dos sean del mismo tipo?']],
      res: [`<b>a)</b> Primero, ${f(6, 9)} y ${f(3, 9)}. Después de uno de leche, ${f(5, 8)} y ${f(3, 8)}. Después de uno amargo, ${f(6, 8)} y ${f(2, 8)}.`, `<b>b)</b> ${m(`${fr(30, 72)} + ${fr(6, 72)} = ${fr(36, 72)}`)}: un medio.`],
      si: 'Multiplica por cada camino y suma los que sirven.', no: 'Dejar los novenos en la segunda etapa.'
    },
    {
      temas: ['muchos'], q: ['Un dado se tiró 12 veces y el 6 salió 4.', ['¿Cuál es la frecuencia relativa? ¿Y la probabilidad, si el dado es parejo?', '¿Alcanza para decir que está cargado?', '¿Y si en 12.000 tiros saliera 4.000 veces?']],
      res: [`<b>a)</b> ${f(1, 3)} y ${f(1, 6)}.`, '<b>b)</b> No: con pocos tiros, la frecuencia puede quedar lejos.', '<b>c)</b> Ahí sí hay motivo para dudar: con muchos tiros casi siempre queda cerca de un sexto.'],
      si: 'Relaciona la respuesta con la cantidad de tiros.', no: 'Decidir en b solo porque un tercio es más que un sexto.'
    },
    {
      temas: ['sorteos', 'union'], q: ['De 8 personas se eligen 2 al azar. Dos de ellas son Ana y Beto.', ['¿Qué probabilidad hay de que salga al menos uno de los dos?', 'Resolvelo de otra manera y compará.']],
      res: [`<b>a)</b> ${m(`${fr(7, 28)} + ${fr(7, 28)} − ${fr(1, 28)} = ${fr(13, 28)}`)}: cada uno está en 7 pares y los dos juntos, en uno.`, `<b>b)</b> Ninguno: pares de las otras 6 personas, 15. ${m('28 − 15 = 13')}.`],
      si: 'Llega por dos caminos.', no: 'Olvidar el par que se cuenta dos veces.'
    },
    {
      temas: ['simular', 'independientes'], q: ['Una impresora se traba en cada hoja con probabilidad 0,2. Se quiere saber qué pasa al imprimir 4 hojas.', ['¿Qué cifras del 0 al 9 usarías para "se traba"?', `Con esas cifras, cada grupo imita 4 hojas: ${m('4170')}, ${m('8826')}, ${m('1935')}, ${m('7042')}, ${m('6583')}. ¿En qué parte de los grupos se traba al menos una vez?`, 'Calculá esa probabilidad y compará.']],
      res: ['<b>a)</b> Dos cualesquiera, por ejemplo 0 y 1.', '<b>b)</b> Con 0 y 1, en 4170, 1935 y 7042: 3 de 5, que es 0,6.', `<b>c)</b> No se traba nunca: ${m('0,8 · 0,8 · 0,8 · 0,8 = 0,4096')}. Al menos una vez: ${m('1 − 0,4096 = 0,5904')}. Quedó cerca, pero con 5 grupos podría haber quedado lejos.`],
      si: 'Dice que 5 grupos son pocos.', no: 'Sumar 0,2 cuatro veces.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[14].resumen = {
  sorteos: [
    ['Probabilidad en un sorteo', 'Contá en cuántos grupos pasa lo que querés, entre todos los grupos posibles.', 'Que salgan A y B entre 6: hay 15 pares y uno solo es AB. Es {[1/15]}.', 'probabilidad = {[favorables/posibles]}', 'Contá igual arriba y abajo: con orden o sin orden.']
  ],
  union: [
    ['Que pase una cosa o la otra', 'Sumá las dos probabilidades y restá la de que pasen juntas, porque quedó contada dos veces.', 'En el dibujo: {[12/36] + [6/36] − [2/36] = [16/36]}.', 'P(A o B) =<br>P(A) + P(B) − P(A y B)', 'Si no pueden pasar juntas, no se resta nada.']
  ],
  independientes: [
    ['Que pasen las dos cosas', 'Si una no influye en la otra, multiplicá.', 'Menos de 3 en un dado y cara: {[1/3] · [1/2] = [1/6]}.', 'P(A y B) = P(A) · P(B), si son independientes', ''],
    ['Al menos una vez', 'Calculá la probabilidad de que no pase nunca y restala de 1.', 'Al menos una ceca en 3 monedas: {1 − [1/8] = [7/8]}.', 'P(al menos una) =<br>1 − P(ninguna)', '']
  ],
  sindevolver: [
    ['Sacar sin devolver', 'Después de sacar uno, contá de nuevo lo que queda. Por cada camino del árbol se multiplica.', 'Roja y azul: {[5/8] · [3/7] = [15/56]}.', '', 'Cambia el total y puede cambiar lo que buscás.'],
    ['Si sirven varios caminos', 'Sumá sus probabilidades.', 'De distinto color: {[15/56] + [15/56] = [30/56]}.', '', '']
  ],
  muchos: [
    ['La moneda no tiene memoria', 'Lo que salió antes no cambia lo que puede salir ahora.', 'Después de 5 caras, la probabilidad de cara sigue siendo {[1/2]}.', '', ''],
    ['Pocos tiros y muchos tiros', 'Con pocos tiros puede pasar cualquier cosa. Con muchos, casi siempre la frecuencia queda cerca de la probabilidad.', 'De las 32 secuencias de 5 tiros, 20 tienen 2 o 3 caras y una sola tiene 5.', '', 'Es casi seguro, pero nunca seguro del todo.']
  ],
  simular: [
    ['Simular', 'Imitá el experimento con cifras al azar. Dale a cada resultado tantas cifras como pide su probabilidad.', 'Para 0,4 elegí 4 de las 10 cifras: 0, 1, 2 y 3. En el dibujo salieron 5 aciertos en 10.', '', 'Elegí las cifras antes de mirar la lista.'],
    ['Estimar', 'La frecuencia de muchas repeticiones se parece a la probabilidad.', '46 veces en 200: {46 ÷ 200 = 0,23}.', '', 'Con pocas repeticiones puede quedar lejos.']
  ]
};
CAPS[14].figs = { sorteos: 0, union: 0, independientes: 0, sindevolver: 0, muchos: 1, simular: 0 };
