// Capítulo 13
CAPS[13] = (() => {
const fact = k => k < 2 ? 1 : k * fact(k - 1), baja = (a, k) => Array.from({ length: k }, (_, i) => a - i), prod = l => l.reduce((a, b) => a * b, 1), comb = (a, k) => prod(baja(a, k)) / fact(k);
const cta = (a, k) => baja(a, k).join(' · '), pal = ['', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez'];
// Árbol: ramas[i] = continuaciones de la rama i; nombres opcionales
const arbol = (ramas, noms, rot) => { const tot = ramas.reduce((a, b) => a + b, 0), k = 22, H = tot * k; let s = '', y = 6; const x0 = 40; ramas.forEach((c, i) => { const yc = y + c * k / 2; s += L(x0, 6 + H / 2, 140, yc); for (let j = 0; j < c; j++) s += L(176, yc, 250, y + (j + .5) * k) + C(250, y + (j + .5) * k, 3.2, 'n'); s += T(158, yc + 5, noms[i], 'f'); y += c * k; }); return svg(340, H + 12, C(x0, 6 + H / 2, 3.5, 'n') + s, rot); };
return {
  num: 13, titulo: 'Combinatoria: permutaciones y combinaciones', corto: 'contar sin hacer la lista',
  mapa: [['etapas'], ['contrario', 'ordenar'], ['grupos']],
  fuera: 'Queda en el libro por qué la cuenta de grupos con repetición no se resuelve dividiendo (sección 3.1, páginas 180 y 181).',
  previo: 'Este capítulo usa los árboles y las tablas de Matemática 1 (capítulo 14).',
  pregunta: 'un candado tiene cuatro ruedas con los dígitos del 0 al 9. ¿Cuántas claves hay si los cuatro dígitos son distintos?',

  temas: [
    {
      id: 'etapas', t: 'Principio de multiplicación y diagrama de árbol', sec: 'Sección 1', pag: '176 y 177', antes: [],
      meta: 'Decidir cuándo se multiplica y cuándo se suma para contar.',
      esencial: [
        ['Armá el resultado paso a paso.', 'Cada paso es una etapa del árbol.'],
        ['Si en cada etapa todos los caminos tienen la misma cantidad de opciones, se multiplica.', 'Los bloques son iguales.'],
        ['Si no, se cuenta cada grupo y se suma.', 'Los grupos no se tienen que superponer.']
      ],
      fig: () => arbol([3, 3], ['papel', 'tela'], 'Árbol con dos ramas, papel y tela. De cada una salen tres'),
      ejemplo: {
        t: 'Una bolsa de regalo se elige de papel o de tela, en 3 tamaños y con 4 moños distintos. ¿Cuántas hay?',
        pasos: [
          ['2 opciones', 'El material.'],
          ['2 · 3 = 6', 'Con cada material, los mismos 3 tamaños. Es el árbol del dibujo.'],
          ['6 · 4 = 24', 'Con cada una de esas 6, los mismos 4 moños.'],
          ['Se multiplica', 'En cada etapa, todos los caminos tienen la misma cantidad de opciones.']
        ]
      },
      cuidado: 'Si la bolsa de tela viniera en un solo tamaño, los bloques no serían iguales y habría que sumar: 3 + 1.',
      videos: [['bloques-iguales', 'Bloques iguales']],
      ej: [
        {
          tipo: 'num', ini: [5, 4, 3], rnd: () => [azar(2, 7), azar(2, 6), azar(2, 5)],
          make: (a, b, c) => ({
            q: `Hay ${a} remeras, ${b} pantalones y ${c} pares de zapatillas. ¿Cuántos conjuntos de una remera, un pantalón y un par se pueden armar?`, r: a * b * c,
            pistas: ['¿Con cada remera se puede usar cualquier pantalón?', m(`${a} · ${b} · ${c}`)],
            err: [[a + b + c, 'Eso cuenta las prendas, no los conjuntos.'], [a * b, 'Faltan las zapatillas.']].filter(e => e[0] !== a * b * c),
            por: `Los bloques son iguales: ${m(`${a} · ${b} · ${c} = ${a * b * c}`)}.`
          })
        },
        {
          tipo: 'num', ini: [6, 2, 5], rnd: () => { let a, b, c; do { a = azar(1, 7); b = azar(1, 7); c = azar(1, 7); } while (a === b && b === c); return [a, b, c]; },
          make: (a, b, c) => ({
            q: `Una marca vende tres modelos de mochila. El chico viene en ${a} ${a > 1 ? 'colores' : 'color'}, el mediano en ${b} y el grande en ${c}. ¿Cuántas mochilas distintas hay?`, r: a + b + c,
            pistas: ['¿Cada modelo tiene la misma cantidad de colores?', 'Cada mochila es de un solo modelo.'],
            err: [[a * b * c, 'Una mochila es de un solo modelo: los grupos se suman.'], [3 * a, 'No todos los modelos vienen en la misma cantidad de colores.']].filter(e => e[0] !== a + b + c),
            por: `Los grupos no se superponen: ${m(`${a} + ${b} + ${c} = ${a + b + c}`)}.`
          })
        },
        {
          tipo: 'num', ini: [5, 3], rnd: () => { const [a, k] = elegir([5, 3], [4, 3], [6, 2], [3, 4], [2, 6], [7, 2], [8, 3], [2, 5], [6, 3]); return [a, k]; },
          make: (a, k) => ({
            q: `Una clave tiene ${pal[k]} lugares, y en cada uno va una de ${a} figuras. Se pueden repetir. ¿Cuántas claves hay?`, r: a ** k,
            pistas: ['¿Cuántas opciones hay en cada lugar?', m(Array(k).fill(a).join(' · '))],
            err: [[a * k, 'Con cada figura del primer lugar hay otra vez todas las opciones: se multiplica.'], [k ** a, 'Las etapas son los lugares, no las figuras.']].filter(e => e[0] !== a ** k),
            por: `${m(`${a}<sup>${k}</sup> = ${n(a ** k)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [4, 3], rnd: () => { let a, b; do { a = azar(2, 6); b = azar(3, 6); } while (a * b === a + b); return [a, b]; },
          make: (a, b) => ({
            q: `En una biblioteca hay ${a} novelas y ${b} cómics. Te podés llevar un solo libro. ¿Cuántas opciones tenés?`, ok: 1, ops: [`${a * b}`, `${a + b}`, `${Math.max(a, b)}`],
            pistas: ['¿Te llevás una novela y un cómic, o una de las dos cosas?', 'Una sola etapa, dos grupos.'],
            err: [[0, 'Eso cuenta los pares de novela y cómic. Te llevás uno solo.'], [2, 'También podés elegir del otro grupo.']],
            por: `Es uno solo, de un grupo o del otro: ${m(`${a} + ${b} = ${a + b}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Un bar ofrece café o té. El café viene en 3 tamaños y el té, en 2. Alguien cuenta 2 · 3 = 6 opciones. ¿Qué le respondés?',
          modelo: 'No todos los caminos tienen la misma cantidad de opciones: el café tiene 3 y el té, 2. Los bloques no son iguales, así que se suma: 3 + 2 = 5.',
          mirar: ['Dice que los bloques no son iguales.', 'Llega a 5.']
        }
      ]
    },
    {
      id: 'contrario', t: 'Contar por el complemento', sec: 'Sección 1.1', pag: '177', antes: ['etapas'],
      meta: 'Usar el total cuando es más fácil contar los que no cumplen.',
      esencial: [
        ['A veces es más fácil contar los que no cumplen.', 'Sobre todo si el enunciado dice "al menos uno".'],
        ['Los que cumplen son el total menos los que no.', ''],
        ['Lo contrario de "al menos uno" es "ninguno".', 'No es "todos" ni "uno solo".']
      ],
      fig: () => svg(340, 74, R(30, 10, 180, 36, 'b') + R(210, 10, 100, 36, 'g') + T(120, 33, 'ninguno: 64') + T(260, 33, 'al menos uno') + T(170, 66, 'todas: 125', 'f'), 'Una barra con las 125 claves: 64 sin ninguna estrella y el resto con al menos una'),
      ejemplo: {
        t: 'Una clave tiene 3 lugares, con 5 figuras posibles en cada uno. ¿Cuántas tienen al menos una estrella?',
        pasos: [
          ['5³ = 125', 'Todas las claves.'],
          ['4³ = 64', 'Sin ninguna estrella: en cada lugar quedan 4 figuras.'],
          ['125 − 64 = 61', 'Las demás tienen al menos una.']
        ]
      },
      cuidado: 'Lo que se resta son las que no tienen ninguna. Si restás las que tienen una sola, el resultado no sirve.',
      videos: [['al-menos-un-triangulo', 'Contar lo contrario']],
      ej: [
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 2)],
          make: t => {
            const [q, w] = [['Al menos un hermano', 'hermano'], ['Al menos un 5', '5'], ['Al menos una vocal', 'vocal']][t], f = t === 2; return {
              q: `¿Qué es lo contrario de "${q.toLowerCase()}"?`, ok: 0, ops: [f ? `Ninguna ${w}` : `Ningún ${w}`, `Exactamente ${f ? 'una' : 'un'} ${w}`, f ? 'Todas vocales' : t ? 'Todos 5' : 'Muchos hermanos'],
              pistas: ['"Al menos uno" quiere decir uno o más.', '¿Qué cantidad queda afuera?'],
              err: [[1, 'Uno ya cumple "al menos uno".'], [2, 'Ese caso también cumple "al menos uno".']],
              por: 'Uno o más cumplen. Solo queda afuera el 0.'
            };
          }
        },
        {
          tipo: 'num', ini: [6, 2], rnd: () => { const [a, k] = elegir([6, 2], [4, 3], [6, 3], [7, 2], [3, 4], [8, 2], [5, 2], [3, 3], [9, 2], [2, 6]); return [a, k]; },
          make: (a, k) => ({
            q: `Una clave tiene ${pal[k]} lugares y en cada uno va una de ${a} letras, que se pueden repetir. ¿Cuántas claves tienen al menos una A, si la A es una de las letras?`, r: a ** k - (a - 1) ** k,
            pistas: ['Contá las que no tienen ninguna A.', `${m(`${a}<sup>${k}</sup> − ${a - 1}<sup>${k}</sup>`)}`],
            err: [[(a - 1) ** k, 'Esas son las que no tienen ninguna.'], [a ** k, 'Ese es el total.'], [k * a ** (k - 1), 'Las que tienen más de una A quedaron contadas varias veces.']].filter(e => e[0] !== a ** k - (a - 1) ** k),
            por: `${m(`${n(a ** k)} − ${n((a - 1) ** k)} = ${n(a ** k - (a - 1) ** k)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [32, 9], rnd: () => { const t = azar(20, 40); return [t, azar(4, 15)]; },
          make: (t, c) => ({
            q: `En un curso de ${t} estudiantes, ${c} no tienen mascota. ¿Cuántos tienen al menos una?`, r: t - c,
            pistas: ['¿Quiénes no cumplen "al menos una"?', m(`${t} − ${c}`)],
            err: [[c, 'Esos son los que no tienen ninguna.']],
            por: `${m(`${t} − ${c} = ${t - c}`)}.`
          })
        },
        {
          tipo: 'num', ini: [6], rnd: () => [azar(3, 8)],
          make: k => ({
            q: `Se tira ${k} veces una moneda y se anota la secuencia de caras y cecas. ¿Cuántas secuencias tienen al menos una cara?`, r: 2 ** k - 1,
            pistas: [`En total hay ${m(`2<sup>${k}</sup>`)} secuencias.`, '¿Cuántas no tienen ninguna cara?'],
            err: [[2 ** k, 'Falta restar la que tiene todas cecas.'], [k, 'Esas son las que tienen una sola cara.']],
            por: `Una sola no tiene caras: ${m(`${2 ** k} − 1 = ${2 ** k - 1}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Para contar los números de dos cifras con al menos un 4, ¿qué contarías primero? Explicalo sin olvidar que la primera cifra no puede ser 0.',
          modelo: 'Los que no tienen ningún 4. La primera cifra puede ser 1, 2, 3, 5, 6, 7, 8 o 9: 8 opciones. La segunda, 9. Son 72. En total hay 90, así que quedan 18.',
          mirar: ['Cuenta los que no tienen ningún 4.', 'Usa 8 opciones para la primera cifra.']
        }
      ]
    },
    {
      id: 'ordenar', t: 'Permutaciones y variaciones', sec: 'Sección 2', pag: '177 a 179', antes: ['etapas'],
      meta: 'Contar de cuántas maneras se ordenan elementos distintos.',
      esencial: [
        ['Para el primer lugar están todos. Para el segundo queda uno menos.', 'Y así, uno menos cada vez.'],
        ['Se multiplica igual.', 'Cambia quiénes quedan, pero no cuántos.'],
        ['Ordenar todos: se baja hasta 1.', `${m('4! = 4 · 3 · 2 · 1 = 24')}. Se lee "cuatro factorial".`],
        ['Ordenar solo algunos: tantos factores como lugares.', '']
      ],
      fig: () => arbol([2, 2, 2], ['A', 'B', 'C'], 'Árbol para ordenar A, B y C: tres opciones para el primero y dos para el segundo'),
      ejemplo: {
        t: 'Hay 7 canciones. ¿De cuántas maneras se pueden elegir la primera, la segunda y la tercera de una lista?',
        pasos: [
          ['7 opciones', 'Para la primera.'],
          ['6 opciones', 'Para la segunda, porque una ya se usó.'],
          ['5 opciones', 'Para la tercera.'],
          ['7 · 6 · 5 = 210', 'Tres lugares, tres factores.']
        ]
      },
      cuidado: 'Si no se puede repetir, los factores bajan. Si se puede repetir, son todos iguales.',
      videos: [['cinco-corredores', 'Cinco corredores']],
      ej: [
        {
          tipo: 'num', ini: [4], rnd: () => [azar(3, 7)],
          make: k => ({
            q: `¿De cuántas maneras se pueden acomodar ${k} libros distintos en un estante?`, r: fact(k),
            pistas: ['¿Cuántas opciones hay para el primer lugar? ¿Y para el segundo?', m(cta(k, k))],
            err: [[k * k, 'Un libro no puede estar en dos lugares: las opciones bajan.'], [k ** k, 'Un libro no puede estar en dos lugares: las opciones bajan.'], [k * (k + 1) / 2, 'Se multiplica, no se suma.']].filter(e => e[0] !== fact(k)),
            por: `${m(`${k}! = ${cta(k, k)} = ${n(fact(k))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [9, 2], rnd: () => { const k = azar(2, 3); return [azar(5, 12), k]; },
          make: (a, k) => ({
            q: `En un concurso hay ${a} participantes. Se entregan ${k === 2 ? 'el primer y el segundo premio' : 'el primer, el segundo y el tercer premio'}, a personas distintas. ¿Cuántos resultados hay?`, r: prod(baja(a, k)),
            pistas: ['¿Puede una persona ganar dos premios?', m(cta(a, k))],
            err: [[a ** k, 'Una persona no gana dos veces: las opciones bajan.'], [comb(a, k), 'Los premios son distintos: el orden importa.'], [a * k, 'Se multiplica por las opciones que quedan, no por la cantidad de premios.']].filter(e => e[0] !== prod(baja(a, k))),
            por: `${m(`${cta(a, k)} = ${n(prod(baja(a, k)))}`)}.`
          })
        },
        {
          tipo: 'op', ini: [6, 4], rnd: () => [azar(5, 9), azar(3, 4)],
          make: (a, k) => ({
            q: `Con ${a} letras distintas se arman claves de ${k} letras sin repetir ninguna. ¿Qué cuenta sirve?`, ok: 1, ops: [m(Array(k).fill(a).join(' · ')), m(cta(a, k)), m(`${a} · ${k}`)],
            pistas: ['¿Cuántas letras quedan para el segundo lugar?', `Son ${k} lugares: ${k} factores.`],
            err: [[0, 'Así se pueden repetir letras.'], [2, 'Hace falta un factor por cada lugar.']],
            por: 'Los factores bajan de a uno, porque no se repite.'
          })
        },
        {
          tipo: 'num', ini: [5], rnd: () => [azar(4, 7)],
          make: k => ({
            q: `${k} personas se sientan en fila. Una quiere el primer asiento sí o sí. ¿De cuántas maneras se pueden sentar?`, r: fact(k - 1),
            pistas: ['El primer lugar ya está decidido.', `Quedan ${k - 1} personas para ${k - 1} lugares.`],
            err: [[fact(k), 'Ahí el primer lugar no está fijo.'], [k - 1, 'Falta ordenar a los demás.']],
            por: `${m(`${k - 1}! = ${n(fact(k - 1))}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Para ordenar 4 fotos, las que quedan para el segundo lugar dependen de la que se puso primero. ¿Por qué igual se puede multiplicar?',
          modelo: 'Porque siempre quedan 3, sea cual sea la primera. El principio pide que haya la misma cantidad de opciones en todos los caminos, no que sean las mismas. Son 4 · 3 · 2 · 1 = 24.',
          mirar: ['Distingue cuántas quedan de cuáles quedan.', 'Llega a 24.']
        }
      ]
    },
    {
      id: 'grupos', t: 'Combinaciones y número combinatorio', sec: 'Sección 3', pag: '179 a 181', antes: ['ordenar'],
      meta: 'Contar grupos en los que no importa el orden.',
      esencial: [
        ['Antes de contar, preguntate si el orden importa.', 'Un podio, sí. Un equipo sin cargos, no.'],
        ['Primero contá las listas con orden.', ''],
        ['Después dividí por las maneras de ordenar cada grupo.', 'Cada grupo de 3 aparece 6 veces, porque 3! = 6.'],
        ['Se escribe C(n; k).', m(`C(5; 2) = ${fr('5 · 4', '2')} = 10`)]
      ],
      fig: () => { const o = [100, 74], pt = [0, 1, 2, 3, 4].map(i => { const g = (90 + 72 * i) * Math.PI / 180; return [+(o[0] + 56 * Math.cos(g)).toFixed(1), +(o[1] - 56 * Math.sin(g)).toFixed(1)]; }); let s = ''; for (let i = 0; i < 5; i++) for (let j = 0; j < i; j++) s += L(...pt[i], ...pt[j]); return svg(340, 142, s + pt.map(q => C(...q, 5, 'n')).join('') + T(186, 54, '5 · 4 = 20 listas', 'izq') + T(186, 78, 'cada par, dos veces', 'izq') + T(186, 102, '10 pares', 'f izq'), 'Cinco puntos unidos de a dos: hay diez segmentos'); },
      ejemplo: {
        t: 'De 8 personas se eligen 3 para una comisión, sin cargos. ¿Cuántas comisiones hay?',
        pasos: [
          ['8 · 7 · 6 = 336', 'Las listas con orden.'],
          ['3! = 6', 'Cada comisión aparece 6 veces: es el mismo grupo en otro orden.'],
          ['336 ÷ 6 = 56', 'Hay 56 comisiones: C(8; 3).']
        ]
      },
      cuidado: 'Se divide por las maneras de ordenar el grupo: por 2 si son 2, por 6 si son 3. No se divide siempre por la cantidad.',
      videos: [['grupos-de-tres', '¿Cuántos grupos de tres?'], ['apretones-de-manos', 'Los apretones del Conejo']],
      ej: [
        {
          tipo: 'num', ini: [10, 2], rnd: () => [azar(5, 11), azar(2, 3)],
          make: (a, k) => ({
            q: `¿Cuántos grupos de ${k} personas se pueden elegir entre ${a}, sin cargos?`, r: comb(a, k),
            pistas: ['Contá primero las listas con orden.', `Son ${m(`${cta(a, k)} = ${prod(baja(a, k))}`)}. ¿Cuántas veces aparece cada grupo?`],
            err: [[prod(baja(a, k)), `Cada grupo quedó contado ${fact(k)} veces.`], [prod(baja(a, k)) / 3, 'Tres personas se ordenan de 6 maneras, no de 3.'], [a * k, 'Empezá por las listas con orden.']].filter(e => e[0] !== comb(a, k) && Number.isInteger(e[0])),
            por: `${m(`${prod(baja(a, k))} ÷ ${fact(k)} = ${comb(a, k)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [8], rnd: () => [azar(4, 14)],
          make: a => ({
            q: `En un campeonato hay ${a} equipos y todos juegan contra todos, una vez. ¿Cuántos partidos se juegan?`, r: a * (a - 1) / 2,
            pistas: [`Cada equipo juega ${a - 1} partidos.`, '¿Cuántas veces quedó contado cada partido?'],
            err: [[a * (a - 1), 'Cada partido quedó contado dos veces, una por equipo.'], [a * a, 'Un equipo no juega contra sí mismo, y cada partido se cuenta una vez.']],
            por: `${m(`${a} · ${a - 1} ÷ 2 = ${a * (a - 1) / 2}`)}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 4)],
          make: t => {
            const [q, ok, por] = [['Elegir a quienes van a llevar la bandera y las dos escoltas, primera y segunda', 0, 'Los tres lugares son distintos.'], ['Elegir 3 gustos para un pote de helado', 1, 'Los mismos gustos en otro orden son el mismo pote.'], ['Elegir 4 figuritas para regalar', 1, 'El regalo es el mismo, en cualquier orden.'], ['Armar una clave de 4 letras', 0, 'Con las letras en otro orden, es otra clave.'], ['Elegir 2 capitanes con la misma tarea', 1, 'Los dos hacen lo mismo: el par es el mismo.']][t];
            return { q: `${q}. ¿Importa el orden?`, ok, ops: ['Sí', 'No'], pistas: ['Cambiá el orden. ¿Sale otro resultado?', '¿Los lugares son distintos?'], err: [[1 - ok, por]], por };
          }
        },
        {
          tipo: 'num', ini: [210, 3], rnd: () => { const k = elegir(2, 3); return [prod(baja(azar(5, 10), k)), k]; },
          make: (l, k) => ({
            q: `Hay ${n(l)} listas ordenadas de ${k} personas de un grupo. ¿Cuántos grupos de ${k} hay, sin orden?`, r: l / fact(k),
            pistas: ['¿Cuántas listas da cada grupo?', m(`${k}! = ${fact(k)}`)],
            err: [[l / 3, 'Tres personas se ordenan de 6 maneras.'], [l, 'Esas son las listas. Cada grupo aparece varias veces.']].filter(e => e[0] !== l / fact(k)),
            por: `${m(`${n(l)} ÷ ${fact(k)} = ${l / fact(k)}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'De 7 personas se eligen 2. En un caso son presidente y vice. En el otro, dos ayudantes iguales. ¿Cuántas maneras hay en cada uno? ¿Por qué son distintas?',
          modelo: 'Con cargos, 7 · 6 = 42, porque Eva y Juan no es lo mismo que Juan y Eva. Con dos ayudantes iguales, cada par aparece dos veces entre esas 42. Son 21.',
          mirar: ['Da 42 y 21.', 'Explica que cada par quedó contado dos veces.']
        }
      ]
    }
  ],

  diag: [
    { t: 'etapas', q: 'Hay 4 tapas de cuaderno y 3 tipos de hoja, y todas se combinan. ¿Cuántos cuadernos distintos hay?', ok: 2, ops: ['7', '4', '12'], err: { 0: 'Con cada tapa van las 3 hojas: se multiplica.', 1: 'Falta contar los tipos de hoja.' } },
    { t: 'etapas', q: 'Hay 5 postres con chocolate y 4 sin chocolate. Elegís uno. ¿Cuántas opciones hay?', ok: 0, ops: ['9', '20', '5'], err: { 1: 'Elegís uno solo, no uno de cada grupo.', 2: 'También podés elegir de los otros.' } },
    { t: 'contrario', q: '¿Qué hay que restar del total para contar las claves con al menos un 3?', ok: 1, ops: ['Las que tienen un solo 3', 'Las que no tienen ningún 3', 'Las que tienen todos 3'], err: { 0: 'Esas cumplen: tienen al menos uno.', 2: 'Esas también cumplen.' } },
    { t: 'contrario', q: 'De 100 claves, 81 no tienen ningún 0. ¿Cuántas tienen al menos un 0?', ok: 2, ops: ['81', '20', '19'], err: { 0: 'Esas son las que no cumplen.', 1: 'La que tiene dos ceros quedó contada dos veces.' } },
    { t: 'ordenar', q: '¿De cuántas maneras se ordenan 3 personas en fila?', ok: 0, ops: ['6', '9', '3'], err: { 1: 'Una persona no puede ocupar dos lugares.', 2: 'Esas son las opciones para el primer lugar.' } },
    { t: 'ordenar', q: 'De 6 atletas, ¿de cuántas maneras pueden quedar el primero y el segundo?', ok: 1, ops: ['36', '30', '12'], err: { 0: 'El mismo atleta no puede quedar en los dos puestos.', 2: 'Para el segundo quedan 5, no 2.' } },
    { t: 'grupos', q: 'De 6 personas se eligen 2 ayudantes con la misma tarea. ¿Cuántas maneras hay?', ok: 2, ops: ['30', '12', '15'], err: { 0: 'Cada par quedó contado dos veces.', 1: 'Primero contá las listas: 6 · 5.' } },
    { t: 'grupos', q: 'Para contar grupos de 3 sin orden, ¿por cuánto se dividen las listas ordenadas?', ok: 0, ops: ['6', '3', '2'], err: { 1: 'Tres elementos se ordenan de 3 · 2 · 1 maneras.', 2: 'Eso vale para grupos de 2.' } }
  ],

  examen: [
    {
      temas: ['etapas'], q: ['Un local arma ensaladas con 4 bases, 6 ingredientes y 3 aderezos.', ['¿Cuántas ensaladas hay con una base, un ingrediente y un aderezo?', 'Una de las bases va siempre sin aderezo. ¿Cuántas hay ahora?']],
      res: [`<b>a)</b> ${m('4 · 6 · 3 = 72')}.`, `<b>b)</b> Los bloques ya no son iguales. Las otras tres bases dan ${m('3 · 6 · 3 = 54')}, y esa, 6. En total, 60.`],
      si: 'Explica cuándo multiplica y cuándo suma.', no: 'En b, seguir multiplicando todo.'
    },
    {
      temas: ['contrario'], q: ['Una clave tiene 3 dígitos del 1 al 6, que se pueden repetir.', ['¿Cuántas claves hay?', '¿Cuántas tienen al menos un 6?']],
      res: [`<b>a)</b> ${m('6³ = 216')}.`, `<b>b)</b> Sin ningún 6 hay ${m('5³ = 125')}. Con al menos uno, ${m('216 − 125 = 91')}.`],
      si: 'Cuenta las que no tienen ningún 6.', no: 'Contestar 3 · 36 = 108.'
    },
    {
      temas: ['ordenar'], q: ['En una obra hay 6 actores.', ['¿De cuántas maneras pueden salir a saludar, de a uno?', '¿Y si la protagonista sale siempre última?', '¿De cuántas maneras se reparten tres papeles distintos?']],
      res: [`<b>a)</b> ${m('6! = 720')}.`, `<b>b)</b> ${m('5! = 120')}.`, `<b>c)</b> ${m('6 · 5 · 4 = 120')}.`],
      si: 'Explica por qué los factores bajan.', no: 'Usar 6 · 6.'
    },
    {
      temas: ['grupos'], q: ['De un grupo de 12 personas se eligen 2.', ['¿Cuántas maneras hay si una cocina y la otra lava?', '¿Y si las dos hacen lo mismo?', 'Explicá la relación entre las dos respuestas.']],
      res: [`<b>a)</b> ${m('12 · 11 = 132')}.`, `<b>b)</b> ${m('132 ÷ 2 = 66')}.`, '<b>c)</b> Cada par sin orden aparece dos veces entre las listas con orden.'],
      si: 'Justifica por qué divide.', no: 'Dar la misma respuesta en a y b.'
    },
    {
      temas: ['grupos'], q: ['Se marcan 8 puntos sobre una circunferencia.', ['¿Cuántos segmentos unen dos de esos puntos?', '¿Cuántos triángulos tienen sus tres vértices en esos puntos?']],
      res: [`<b>a)</b> ${m(`${fr('8 · 7', 2)} = 28`)}.`, `<b>b)</b> Son grupos de 3 sin orden: ${m(`${fr('8 · 7 · 6', 6)} = 56`)}.`],
      si: 'Divide por las maneras de ordenar cada grupo.', no: 'En a, contestar 56.'
    },
    {
      temas: ['ordenar', 'grupos'], q: ['Con 10 fichas numeradas del 1 al 10, decidí qué cuenta corresponde a cada caso y calculá.', ['Se sacan 3 y se ponen en fila.', 'Se sacan 3 y se guardan en una bolsa.', 'Se saca una, se anota y se devuelve, tres veces.']],
      res: [`<b>a)</b> Con orden y sin repetir: ${m('10 · 9 · 8 = 720')}.`, `<b>b)</b> Sin orden: ${m('720 ÷ 6 = 120')}.`, `<b>c)</b> Con orden y con repetición: ${m('10³ = 1.000')}.`],
      si: 'Decide primero si importa el orden y si se repite.', no: 'Usar la misma cuenta en los tres.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[13].resumen = {
  etapas: [
    ['Cuándo multiplicar', 'Armás el resultado por pasos y, en cada paso, siempre tenés la misma cantidad de opciones.', '2 materiales y 3 tamaños: {2 · 3 = 6}.', 'Se multiplican las opciones de cada etapa.', 'Se llama principio multiplicativo.'],
    ['Cuándo sumar', 'El resultado está en un grupo o en otro, sin repetirse.', '3 bolsas de papel y 1 de tela: {3 + 1 = 4}.', 'Se suman las cantidades de cada grupo.', 'Sirve cuando las ramas del árbol no son iguales.']
  ],
  contrario: [
    ['Contar lo contrario', 'Si cuesta contar los que cumplen, contá los que no y restalos del total.', 'Al menos una estrella: {5^{3} − 4^{3} = 125 − 64}, que es 61.', 'cumplen = total − no cumplen', 'Lo contrario de "al menos uno" es "ninguno".']
  ],
  ordenar: [
    ['Ordenar todos', 'Para cada lugar queda una opción menos que para el anterior.', '3 personas en fila: {3 · 2 · 1 = 6}.', '{n! = n · (n − 1) · … · 1}', 'Se lee "n factorial".'],
    ['Ordenar algunos', 'Es lo mismo, pero se corta cuando se terminan los lugares.', '7 canciones para 3 lugares: {7 · 6 · 5 = 210}.', 'Tantos factores como lugares, de a uno para abajo.', 'Si se puede repetir, los factores no bajan: {7 · 7 · 7}.']
  ],
  grupos: [
    ['Elegir sin orden', 'Contá las listas con orden. Después dividí por las veces que se repite cada grupo.', '2 entre 5: {[5 · 4/2] = 10}.', '{C(n; k)} = listas de {k} divididas por {k!}', ''],
    ['¿Importa el orden?', 'Cambiá el orden de los elegidos. Si sale otro resultado, importa.', 'Primer y segundo premio: importa. Dos ayudantes iguales: no importa.', '', 'Preguntate también si se puede repetir.']
  ]
};
CAPS[13].figs = { etapas: 0, contrario: 0, ordenar: 0, grupos: 0 };
