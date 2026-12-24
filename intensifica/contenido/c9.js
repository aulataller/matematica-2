// Capítulo 9
CAPS[9] = (() => {
const q4 = v => Math.abs(v * 1e4 - Math.round(v * 1e4)) < 1e-6;                         // da un decimal corto
// Triángulo ABC con DE paralela a BC a una razón k desde A
const tales = (k, { ad = '', db = '', ae = '', ec = '', de = '', bc = '' } = {}) => { const a = [150, 16], b = [70, 150], c = [270, 150], w = (p, q) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k], d = w(a, b), e = w(a, c), M = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], r = (p, dx, dy, t, z) => t ? T(p[0] + dx, p[1] + dy, t, z) : ''; return svg(340, 180, P([a, b, c]) + P([a, d, e], 'g') + L(...d, ...e, 'gr') + T(150, 10, 'A', 'f') + T(58, 160, 'B', 'f') + T(284, 160, 'C', 'f') + T(d[0] - 12, d[1] + 2, 'D', 'f') + T(e[0] + 12, e[1] + 2, 'E', 'f') + r(M(a, d), -10, 0, ad, 'der') + r(M(d, b), -10, 0, db, 'der') + r(M(a, e), 12, 0, ae, 'izq') + r(M(e, c), 12, 0, ec, 'izq') + r(M(d, e), 0, -6, de) + r(M(b, c), 0, 20, bc), 'Triángulo ABC con DE paralela a BC. D está en AB y E, en AC'); };
return {
  num: 9, titulo: 'Teorema de Tales y semejanza', corto: 'Tales y semejanza',
  mapa: [['renglones'], ['tales'], ['lado', 'semejantes'], ['medir', 'areas']],
  fuera: 'Quedan en el libro las pruebas del teorema de Tales con áreas (sección 2, páginas 114 y 115), las construcciones con regla y compás (sección 3.3, páginas 118 y 119) y las cotas de una altura medida con sombras (sección 5, página 124).',
  previo: 'Este capítulo usa los <a href="#8/reconocer">paralelogramos</a> (capítulo 8), las áreas de triángulos y la proporcionalidad de Matemática 1 (capítulos 7 y 11).',
  pregunta: 'tenés una tira de 17 cm y una hoja de renglones. ¿Se puede dividir en 5 partes iguales sin medir?',

  temas: [
    {
      id: 'renglones', t: 'Rectas paralelas y segmentos proporcionales', sec: 'Sección 1', pag: '113 y 114', antes: [],
      meta: 'Partir un segmento en partes iguales o en una razón dada, sin medir.',
      esencial: [
        ['Las paralelas a igual distancia cortan partes iguales.', 'Sirve cualquier inclinación.'],
        ['Para partir en 5, los extremos se apoyan en dos renglones separados por 5 espacios.', ''],
        ['Si un tramo abarca 2 espacios y el otro 3, están en la razón 2 a 3.', ''],
        ['No sirve para toda razón.', 'La del lado y la diagonal de un cuadrado no sale con ninguna hoja.']
      ],
      fig: () => { let s = ''; for (let i = 0; i < 6; i++) s += L(30, 14 + i * 24, 310, 14 + i * 24, 'cua'); s += L(80, 14, 260, 134, 'gr'); for (let i = 0; i < 6; i++) s += C(80 + i * 36, 14 + i * 24, 4.2, 'n'); return svg(340, 150, s, 'Un segmento inclinado sobre seis renglones queda partido en cinco partes iguales'); },
      ejemplo: {
        t: 'Una tira de 21 cm se apoya entre dos renglones separados por 7 espacios. ¿Cuánto mide cada parte? ¿Dónde la partís en la razón 3 a 4?',
        pasos: [
          ['7 partes iguales', 'Los renglones están a la misma distancia.'],
          ['21 ÷ 7 = 3', 'Cada parte mide 3 cm.'],
          ['3 + 4 = 7', 'La razón 3 a 4 usa los 7 espacios.'],
          ['3 · 3 = 9 y 4 · 3 = 12', 'Se corta en el tercer cruce: 9 cm y 12 cm.']
        ]
      },
      cuidado: 'Para partir en 5 hacen falta 5 espacios. Son 6 renglones, no 5.',
      videos: [['hoja-de-renglones', 'La hoja de renglones']],
      ej: [
        {
          tipo: 'num', ini: [6, 14.4], rnd: () => { const k = azar(3, 9); return [k, k * azar(11, 32) / 10]; },
          make: (k, l) => ({
            q: `Una tira de ${n(l)} cm se apoya entre dos renglones separados por ${k} espacios iguales. ¿Cuánto mide cada parte?`, r: +(l / k).toFixed(4), u: 'cm',
            pistas: ['¿En cuántas partes iguales queda?', m(`${n(l)} ÷ ${k}`)],
            err: [[+(l / (k + 1)).toFixed(4), `Contaste los renglones. Las partes son los espacios: ${k}.`]].filter(e => q4(e[0])),
            por: `${m(`${n(l)} ÷ ${k} = ${n(+(l / k).toFixed(4))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [9], rnd: () => [azar(4, 14)],
          make: k => ({
            q: `¿Cuántos renglones seguidos hacen falta para partir un segmento en ${k} partes iguales?`, r: k + 1,
            pistas: ['Cada parte ocupa un espacio entre dos renglones.', 'Contá los dos de los extremos.'],
            err: [[k, 'Esos son los espacios. Los renglones son uno más.'], [k - 1, 'Esos son los de adentro. Faltan los dos de los extremos.']],
            por: `${k} espacios quedan entre ${k + 1} renglones.`
          })
        },
        {
          tipo: 'num', ini: [2, 7, 36], rnd: () => { let a, b; do { a = azar(1, 6); b = azar(2, 7); } while (a >= b || mcd(a, b) > 1); return [a, b, (a + b) * azar(2, 6)]; },
          make: (a, b, l) => ({
            q: `Un segmento de ${l} cm se parte en la razón ${a} a ${b}. ¿Cuánto mide cada pedazo?`, r: [a * l / (a + b), b * l / (a + b)], rot: ['Menor (cm)', 'Mayor (cm)'],
            pistas: [`¿Cuántas partes iguales hay en total?`, `Son ${a + b} partes de ${l / (a + b)} cm.`],
            err: [[[a, b], 'Esa es la razón. Falta ver cuánto mide cada parte.']],
            por: `Cada parte mide ${m(`${l} ÷ ${a + b} = ${l / (a + b)}`)} cm.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: 'Inclinás más la tira, pero sigue apoyada entre los mismos dos renglones, a 4 espacios. ¿Qué pasa con las partes?', ok: 1, ops: ['Dejan de ser iguales', 'Siguen siendo iguales entre sí', 'Hay más partes'],
            pistas: ['¿Cambió la distancia entre renglones?', '¿Cuántos espacios abarca?'],
            err: [[0, 'Los renglones están a la misma distancia: las partes son iguales con cualquier inclinación.'], [2, 'Sigue abarcando 4 espacios.']],
            por: 'El argumento vale para cualquier inclinación.'
          })
        },
        {
          tipo: 'txt', q: '¿Por qué ninguna hoja de renglones sirve para cortar un segmento en la razón del lado y la diagonal de un cuadrado?',
          modelo: `Con renglones, la razón es siempre entre dos cantidades enteras de espacios: una fracción. La diagonal mide ${raiz(2)} veces el lado, y ese número no es una fracción.`,
          mirar: ['Dice que los espacios se cuentan con naturales.', `Usa que ${raiz(2)} no es una fracción.`]
        }
      ]
    },
    {
      id: 'tales', t: 'El teorema de Tales', sec: 'Sección 2', pag: '114 a 116', antes: ['renglones'],
      meta: 'Calcular un tramo que falta cuando hay una paralela a un lado.',
      esencial: [
        ['Una paralela a un lado corta los otros dos en la misma razón.', ''],
        ['La parte de arriba con el lado entero:', m(`${fr('AD', 'AB')} = ${fr('AE', 'AC')}`)],
        ['Las dos partes entre sí:', m(`${fr('AD', 'DB')} = ${fr('AE', 'EC')}`)],
        ['En los dos lados se comparan los mismos tramos.', 'Parte con entero, o parte con parte.']
      ],
      fig: () => tales(.4, { ad: '4', db: '6', ae: '6', ec: '9' }),
      ejemplo: {
        t: 'DE es paralela a BC. AD = 4 cm, DB = 6 cm y AE = 6 cm. ¿Cuánto miden AC y EC?',
        pasos: [
          ['AB = 4 + 6 = 10', 'El lado entero.'],
          [`${fr('AD', 'AB')} = ${fr(4, 10)} = ${fr(2, 5)}`, 'La razón desde A.'],
          [`${fr(6, 'AC')} = ${fr(2, 5)}`, 'Por Tales, en el otro lado es la misma.'],
          ['AC = 15', `Seis es dos quintos de 15.`],
          ['EC = 15 − 6 = 9', `Comprobamos con las partes: ${m(`${fr(4, 6)} = ${fr(6, 9)}`)}.`]
        ]
      },
      cuidado: `No mezcles: ${m(fr('AD', 'DB'))} compara dos partes y ${m(fr('AE', 'AC'))}, una parte con el entero. Esas dos no son iguales.`,
      videos: [['tales-con-areas', 'Tales, con áreas']],
      ej: [
        {
          tipo: 'num', ini: [3, 12, 20], rnd: () => { const [a, b] = elegir([1, 3], [2, 5], [3, 4], [2, 3], [3, 5], [1, 4]), k = azar(2, 4); let q; do q = azar(2, 6); while (q === k); return [a * k, b * k, b * q]; },
          make: (ad, ab, ac) => ({
            q: `DE es paralela a BC. AD = ${ad} cm, AB = ${ab} cm y AC = ${ac} cm. ¿Cuánto mide AE?` + tales(.45), r: ad * ac / ab, u: 'cm',
            pistas: ['¿Qué parte de AB es AD?', `AE es la misma parte de AC: ${m(`${fr(ad, ab)} · ${ac}`)}.`],
            err: [[ac - ad * ac / ab, 'Ese es EC.'], [ac - (ab - ad), 'Se conserva la razón, no la resta.']],
            por: `${m(`${fr(ad, ab)} · ${ac} = ${n(ad * ac / ab)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [6, 9, 8], rnd: () => { const [a, b] = elegir([1, 2], [2, 3], [3, 4], [1, 3], [3, 2], [4, 3], [5, 2]), k = azar(2, 4); let q; do q = azar(2, 6); while (q === k); return [a * k, b * k, a * q]; },
          make: (ad, db, ae) => ({
            q: `DE es paralela a BC. AD = ${ad} cm, DB = ${db} cm y AE = ${ae} cm. ¿Cuánto mide EC?`, r: ae * db / ad, u: 'cm',
            pistas: ['Compará las dos partes de cada lado.', m(`${fr(ad, db)} = ${fr(ae, 'EC')}`)],
            err: [[ae + db - ad, 'Se conserva la razón, no la diferencia.'], [ae * (ad + db) / ad, 'Ese es AC, el lado entero.']],
            por: `${m(`${fr(ad, db)} = ${fr(ae, ae * db / ad)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: 'DE es paralela a BC. ¿Qué igualdad vale siempre?', ok: 2, ops: [m(`${fr('AD', 'DB')} = ${fr('AE', 'AC')}`), m('AD = AE'), m(`${fr('DB', 'AB')} = ${fr('EC', 'AC')}`)],
            pistas: ['¿En los dos lados se comparan los mismos tramos?', 'Fijate cuál es parte y cuál es entero.'],
            err: [[0, 'A la izquierda hay dos partes; a la derecha, una parte y el entero.'], [1, 'Se conserva la razón, no el largo.']],
            por: 'Las dos comparan la parte de abajo con el lado entero.'
          })
        },
        {
          tipo: 'num', ini: [9, 6, 36], rnd: () => { const b = azar(3, 9), h = azar(2, 6); let a; do a = azar(4, 12); while (a === b); return [a, b, a * h]; },
          make: (a, b, s) => ({
            q: `Dos triángulos tienen la misma altura. Sus bases miden ${a} cm y ${b} cm. El área del primero es ${s} cm². ¿Cuál es la del segundo?`, r: b * s / a, u: 'cm²',
            pistas: ['Con la misma altura, las áreas están en la razón de las bases.', m(`${s} · ${fr(b, a)}`)],
            err: [[s + b - a, 'Se conserva la razón, no la diferencia.']],
            por: `${m(`${s} · ${fr(b, a)} = ${n(b * s / a)}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'En un triángulo, AD = 3 cm, AB = 9 cm, AE = 4 cm y AC = 12 cm. ¿DE es paralela a BC? ¿Y si AE midiera 5 cm?',
          modelo: 'Con 4 cm, sí: 3 es la tercera parte de 9 y 4, la tercera parte de 12. Las razones desde A son iguales. Con 5 cm no: 5 de 12 no es un tercio.',
          mirar: ['Compara las dos razones desde A.', 'Dice que en el segundo caso no es paralela.']
        }
      ]
    },
    {
      id: 'lado', t: 'El tercer lado en el teorema de Tales', sec: 'Secciones 3.1, 3.2 y 3.4', pag: '116, 117, 119 y 120', antes: ['tales'],
      meta: 'Calcular el segmento paralelo y usar los puntos medios.',
      esencial: [
        ['El segmento paralelo guarda la misma razón.', m(`${fr('AD', 'AB')} = ${fr('AE', 'AC')} = ${fr('DE', 'BC')}`)],
        ['La razón se mide siempre desde A, con el lado entero.', ''],
        ['Si las razones desde A son iguales, DE es paralela a BC.', 'Es el recíproco de Tales.'],
        ['El segmento que une dos puntos medios es paralelo al tercer lado y mide la mitad.', '']
      ],
      fig: () => tales(.6, { ad: '6', db: '4', de: '9', bc: '15' }),
      ejemplo: {
        t: 'DE es paralela a BC. AD = 6 cm, DB = 4 cm y BC = 15 cm. ¿Cuánto mide DE?',
        pasos: [
          ['AB = 6 + 4 = 10', 'Hace falta el lado entero.'],
          [`${fr('AD', 'AB')} = ${fr(6, 10)} = ${fr(3, 5)}`, 'La razón desde A.'],
          [`DE = ${fr(3, 5)} · 15 = 9`, 'El tercer lado guarda la misma razón.']
        ]
      },
      cuidado: `Para DE no sirve ${m(fr('AD', 'DB'))}. DE se compara con BC, que es un lado entero.`,
      videos: [['paralelogramo-escondido', 'El paralelogramo escondido']],
      ej: [
        {
          tipo: 'num', ini: [6, 2, 20], rnd: () => { const [a, b] = elegir([1, 2], [2, 1], [3, 1], [3, 2], [1, 3], [2, 3]), k = azar(2, 5); return [a * k, b * k, (a + b) * azar(2, 6)]; },
          make: (ad, db, bc) => ({
            q: `DE es paralela a BC. AD = ${ad} cm, DB = ${db} cm y BC = ${bc} cm. ¿Cuánto mide DE?`, r: ad * bc / (ad + db), u: 'cm',
            pistas: [`¿Cuánto mide AB entero?`, `DE es ${m(fr(ad, ad + db))} de BC.`],
            err: [[ad * bc / db, 'Comparaste con DB. Hay que comparar con AB entero.'], [db * bc / (ad + db), 'Usaste la parte de abajo. La razón se mide desde A.']].filter(e => q4(e[0])),
            por: `${m(`${fr(ad, ad + db)} · ${bc} = ${n(ad * bc / (ad + db))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [17], rnd: () => [azar(7, 40)],
          make: a => ({
            q: `M y N son los puntos medios de AB y AC. BC mide ${a} cm. ¿Cuánto mide MN?`, r: a / 2, u: 'cm',
            pistas: ['¿Qué parte de AB es AM?', 'El tercer lado guarda la razón.'],
            err: [[a, 'MN es más corto que BC.'], [2 * a, 'Es la mitad, no el doble.']],
            por: `La razón es un medio: ${m(`${a} ÷ 2 = ${n(a / 2)}`)}. Además es paralela a BC.`
          })
        },
        {
          tipo: 'num', ini: [9, 12, 17], rnd: () => { let a, b, c; do { a = azar(5, 16); b = azar(5, 16); c = azar(5, 16); } while (a + b <= c || a + c <= b || b + c <= a); return [a, b, c]; },
          make: (a, b, c) => ({
            q: `Un triángulo tiene lados de ${a}, ${b} y ${c} cm. Se unen los puntos medios de sus lados. ¿Cuál es el perímetro del triángulo que se forma?`, r: (a + b + c) / 2, u: 'cm',
            pistas: ['Cada lado nuevo es la mitad de uno del grande.', m(`${a} + ${b} + ${c} = ${a + b + c}`)],
            err: [[a + b + c, 'Ese es el perímetro del grande.'], [(a + b + c) / 4, 'Los largos son la mitad, no la cuarta parte.']].filter(e => q4(e[0])),
            por: `Cada lado es la mitad, y el perímetro también: ${m(`${a + b + c} ÷ 2 = ${n((a + b + c) / 2)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [4], rnd: () => [azar(4, 7)],
          make: k => ({
            q: `D está a ${m(fr(1, k))} de AB, desde A. E está a ${m(fr(1, k))} de AC, desde C. ¿DE es paralela a BC?`, ok: 1, ops: [`Sí: las dos razones son ${fr(1, k)}`, 'No: las razones no están medidas desde el mismo vértice', 'Depende del largo de BC'],
            pistas: [`¿Qué razón tiene E desde A?`, `Desde A, E está a ${m(fr(k - 1, k))} de AC.`],
            err: [[0, 'La segunda está medida desde C, no desde A.'], [2, 'Lo que decide es la razón desde A en los dos lados.']],
            por: `Desde A, las razones son ${m(fr(1, k))} y ${m(fr(k - 1, k))}. Son distintas.`
          })
        },
        {
          tipo: 'txt', q: 'Se unen los puntos medios de los lados de un cuadrilátero. ¿Por qué dos lados opuestos de la figura nueva son paralelos? Usá una diagonal.',
          modelo: 'La diagonal parte el cuadrilátero en dos triángulos. En cada uno, el segmento que une los puntos medios es paralelo a la diagonal y mide su mitad. Los dos son paralelos a la misma recta: son paralelos entre sí.',
          mirar: ['Usa los dos triángulos que forma la diagonal.', 'Usa que cada segmento es paralelo a la diagonal.']
        }
      ]
    },
    {
      id: 'semejantes', t: 'Triángulos semejantes', sec: 'Sección 4', pag: '121 a 123', antes: ['tales'],
      meta: 'Reconocer si dos triángulos son semejantes y calcular lados.',
      esencial: [
        ['Dos figuras son semejantes si una es la otra ampliada o reducida.', 'Los ángulos son iguales y los lados se multiplican por un mismo número, la razón.'],
        ['En triángulos alcanza con dos ángulos iguales.', ''],
        ['También alcanza con los tres lados proporcionales.', 'O un ángulo igual y proporcionales los dos lados que lo forman.'],
        ['En cuadriláteros no alcanzan los ángulos.', 'Un cuadrado y un rectángulo largo tienen los mismos ángulos.']
      ],
      fig: () => svg(340, 150, P([[20, 120], [100, 120], [50, 66]], 'g') + P([[140, 120], [300, 120], [200, 12]], 'g') + ang(20, 120, 0, 61, 16) + ang(140, 120, 0, 61, 16) + ang(100, 120, 133, 180, 14) + ang(100, 120, 133, 180, 18) + ang(300, 120, 133, 180, 14) + ang(300, 120, 133, 180, 18) + T(60, 138, '8 cm') + T(220, 138, '16 cm'), 'Dos triángulos con los mismos ángulos: los lados del segundo miden el doble'),
      ejemplo: {
        t: 'Un triángulo tiene ángulos de 50° y 70°, y lados de 6, 7 y 8 cm. Otro tiene los mismos ángulos y su lado más largo mide 12 cm. ¿Cuánto miden los otros?',
        pasos: [
          ['Dos ángulos iguales', 'Los triángulos son semejantes.'],
          [`${fr(12, 8)} = 1,5`, 'El más largo se corresponde con el más largo. Esa es la razón.'],
          ['1,5 · 6 = 9', 'Un lado.'],
          ['1,5 · 7 = 10,5', 'El otro lado.']
        ]
      },
      cuidado: 'Los lados se multiplican por la razón. No se les suma lo mismo a todos.',
      videos: [['misma-forma', '¿Sumar o multiplicar?']],
      ej: [
        {
          tipo: 'num', ini: [4, 6, 7, 2.5], rnd: () => { let a, b, c; do { a = azar(3, 7); b = azar(4, 9); c = azar(5, 11); } while (!(a < b && b < c && a + b > c)); return [a, b, c, elegir(1.5, 2, 2.5, 3, 4)]; },
          make: (a, b, c, k) => ({
            q: `Un triángulo tiene lados de ${a}, ${b} y ${c} cm. Otro es semejante, y su lado más corto mide ${n(a * k)} cm. ¿Cuánto miden los otros dos?`, r: [b * k, c * k], rot: ['Mediano (cm)', 'Más largo (cm)'],
            pistas: ['¿Por qué número se multiplicó el lado más corto?', `La razón es ${m(`${n(a * k)} ÷ ${a} = ${n(k)}`)}.`],
            err: [[[b + a * k - a, c + a * k - a], 'Sumaste lo mismo a cada lado. Hay que multiplicar por la razón.']],
            por: `${m(`${n(k)} · ${b} = ${n(b * k)}`)} y ${m(`${n(k)} · ${c} = ${n(c * k)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [45, 65, 70], rnd: () => { const a = azar(6, 13) * 5, b = azar(6, 13) * 5, t = 180 - a - b; let c = t; if (azar(0, 1)) do c = azar(5, 16) * 5; while (c === t || c === a || b + c > 170); return [a, b, c]; },
          make: (a, b, c) => {
            const t = 180 - a - b, si = c === t, ok = si ? 0 : 1; return {
              q: `Un triángulo tiene ángulos de ${a}° y ${b}°. Otro, de ${b}° y ${c}°. ¿Son semejantes?`, ok, ops: ['Sí', 'No', 'Hay que conocer los lados'],
              pistas: ['¿Cuánto mide el tercer ángulo del primero?', m(`180° − ${a}° − ${b}° = ${t}°`)],
              err: [[1 - ok, si ? `El tercer ángulo del primero mide ${t}°: tienen dos iguales.` : `El tercer ángulo del primero mide ${t}°, no ${c}°.`], [2, 'Con los ángulos alcanza para decidir.']],
              por: si ? `Los dos tienen ángulos de ${b}° y ${t}°.` : `Los del primero son ${a}°, ${b}° y ${t}°. No coinciden.`
            };
          }
        },
        {
          tipo: 'op', ini: [4, 6, 9, 2, 0], rnd: () => { const [a, b, c] = elegir([4, 6, 9], [5, 6, 8], [3, 5, 6], [6, 7, 10]); return [a, b, c, azar(2, 3), azar(0, 1)]; },
          make: (a, b, c, k, t) => ({
            q: `Un triángulo tiene lados de ${a}, ${b} y ${c} cm. Otro, de ${t ? `${a * k}, ${b * k} y ${c * k}` : `${a + k}, ${b + k} y ${c + k}`} cm. ¿Son semejantes?`, ok: t ? 0 : 1, ops: ['Sí', 'No'],
            pistas: ['Dividí cada lado del segundo por el del primero.', '¿Da siempre lo mismo?'],
            err: [[t ? 1 : 0, t ? `Todos los lados se multiplicaron por ${k}.` : `A cada lado se le sumó ${k}. Los cocientes son distintos.`]],
            por: t ? `Los tres lados son proporcionales, con razón ${k}.` : 'Los tres cocientes no son iguales.'
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: '¿Cuáles son siempre semejantes?', ok: 2, ops: ['Dos rectángulos', 'Dos rombos', 'Dos cuadrados'],
            pistas: ['Buscá dos de cada clase que tengan distinta forma.', '¿Los ángulos son iguales? ¿Los lados son proporcionales?'],
            err: [[0, 'Los ángulos son iguales, pero uno puede ser mucho más largo.'], [1, 'Los lados son proporcionales, pero uno puede estar más aplastado.']],
            por: 'Todos los ángulos son rectos y los cuatro lados se multiplican por lo mismo.'
          })
        },
        {
          tipo: 'txt', q: 'Alguien amplía un triángulo de lados 3, 5 y 6 cm sumándole 3 cm a cada lado. ¿Conserva la forma? ¿Cómo lo harías vos, si el lado de 3 pasa a medir 6?',
          modelo: 'No la conserva: 3 se duplica, pero 5 pasa a 8, que no es el doble. Si 3 pasa a 6, la razón es 2, y los otros lados tienen que medir 10 y 12 cm.',
          mirar: ['Compara cocientes, no diferencias.', 'Da 10 y 12 cm.']
        }
      ]
    },
    {
      id: 'medir', t: 'Aplicaciones de la semejanza: alturas', sec: 'Sección 5', pag: '123 y 124', antes: ['semejantes'],
      meta: 'Calcular una altura con sombras.',
      esencial: [
        ['Los rayos del Sol llegan casi paralelos.', 'A la misma hora forman el mismo ángulo con el suelo.'],
        ['Cada objeto y su sombra forman un triángulo rectángulo.', 'Dos ángulos iguales: son semejantes.'],
        ['La altura y la sombra guardan la misma razón en los dos.', ''],
        ['Las dos sombras se miden a la misma hora.', 'Más tarde cambia el ángulo.']
      ],
      fig: () => svg(340, 150, L(10, 124, 330, 124) + P([[40, 124], [40, 96], [82, 124]], 'g') + L(40, 124, 40, 96, 'gr') + P([[140, 124], [140, 20], [296, 124]], 'g') + L(140, 124, 140, 20, 'gr') + recto(40, 124, 7) + recto(140, 124, 8) + T(32, 114, '1 m', 'der') + T(62, 142, '1,5 m') + T(132, 76, '?', 'f der') + T(218, 142, '6 m'), 'Una vara de 1 m con sombra de 1,5 m y un mástil con sombra de 6 m'),
      ejemplo: {
        t: 'Una vara de 1 m da una sombra de 1,5 m. A la misma hora, un mástil da una sombra de 6 m. ¿Cuánto mide?',
        pasos: [
          ['Mismo ángulo con el suelo', 'Los dos triángulos rectángulos son semejantes.'],
          [`${fr('h', 6)} = ${fr(1, '1,5')}`, 'Altura con sombra, en los dos.'],
          ['6 ÷ 1,5 = 4', 'La sombra del mástil es 4 veces la de la vara.'],
          ['4 · 1 = 4', 'El mástil mide 4 m.']
        ]
      },
      cuidado: 'Si las sombras se miden a distinta hora, la cuenta no sirve.',
      videos: [['medir-con-la-sombra', 'Medir con la sombra']],
      ej: [
        {
          tipo: 'num', ini: [2, 5, 35], rnd: () => { const s = azar(3, 7); return [2, s, s * azar(3, 9)]; },
          make: (v, s, g) => ({
            q: `Un palo de ${v} m da una sombra de ${s} m. A la misma hora, un árbol da una sombra de ${g} m. ¿Cuánto mide el árbol?`, r: v * g / s, u: 'm',
            pistas: ['¿Cuántas veces entra una sombra en la otra?', `La sombra del árbol es ${g / s} veces la del palo.`],
            err: [[g + v - s, 'Se conserva la razón, no la diferencia.'], [g / s, `Eso es cuántas veces más grande es. Falta multiplicar por ${v}.`], [s * g / v, 'La razón quedó al revés.']],
            por: `${m(`${g / s} · ${v} = ${v * g / s}`)}.`
          })
        },
        {
          tipo: 'num', ini: [1.5, 1.2, 25], rnd: () => { const h = elegir(1.5, 1.6, 1.8), k = elegir(.5, 2, 1.5); return [h, +(h * k).toFixed(2), azar(5, 20)]; },
          make: (h, s, H) => ({
            q: `Una persona mide ${n(h)} m y su sombra, ${n(s)} m. ¿Cuánto mide a esa hora la sombra de un edificio de ${H} m?`, r: +(H * s / h).toFixed(4), u: 'm',
            pistas: ['¿Qué parte de la altura es la sombra?', `La sombra es ${m(`${n(s)} ÷ ${n(h)} = ${n(+(s / h).toFixed(4))}`)} veces la altura.`],
            err: [[+(H * h / s).toFixed(4), 'La razón quedó al revés.']].filter(e => q4(e[0]) && e[0] !== +(H * s / h).toFixed(4)),
            por: `${m(`${n(+(s / h).toFixed(4))} · ${H} = ${n(+(H * s / h).toFixed(4))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [500, 7], rnd: () => [elegir(200, 500, 1000, 2000), azar(3, 18)],
          make: (e, c) => ({
            q: `En un plano a escala ${m(`1 : ${n(e)}`)}, un camino mide ${c} cm. ¿Cuántos metros mide en la realidad?`, r: c * e / 100, u: 'm',
            pistas: [`Cada centímetro del plano son ${n(e)} cm.`, 'Pasá los centímetros a metros.'],
            err: [[c * e, 'Eso está en centímetros.'], [c * e / 1000, 'Un metro son 100 centímetros.']],
            por: `${m(`${c} · ${n(e)} = ${n(c * e)}`)} cm, que son ${n(c * e / 100)} m.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: 'Se mide la sombra de la vara a las 9 y la del edificio a las 12. ¿Sirve?', ok: 2, ops: ['Sí, porque la altura no cambia', 'Sí, si se mide el mismo día', 'No, porque cambió el ángulo de los rayos'],
            pistas: ['¿Por qué son semejantes los triángulos?', '¿Los rayos forman el mismo ángulo a las 9 y a las 12?'],
            err: [[0, 'La altura no cambia, pero la sombra sí.'], [1, 'En el mismo día el ángulo también cambia.']],
            por: 'Con distinto ángulo, los triángulos no son semejantes.'
          })
        },
        {
          tipo: 'txt', q: '¿Por qué son semejantes el triángulo de la vara con su sombra y el del edificio con la suya?',
          modelo: 'Los dos tienen un ángulo recto, porque la vara y el edificio están derechos. Y los rayos, que son paralelos, forman el mismo ángulo con el suelo. Con dos ángulos iguales, los triángulos son semejantes.',
          mirar: ['Nombra los dos ángulos iguales.', 'Usa que los rayos son paralelos.']
        }
      ]
    },
    {
      id: 'areas', t: 'Áreas al ampliar', sec: 'Sección 5.1', pag: '124 y 125', antes: ['semejantes'],
      meta: 'Saber qué pasa con el perímetro y con el área al ampliar una figura.',
      esencial: [
        ['Si los lados se multiplican por 3, el perímetro también.', ''],
        [`El área se multiplica por ${m('3² = 9')}.`, 'El factor aparece dos veces: en la base y en la altura.'],
        ['Vale para cualquier polígono.', 'Se corta en triángulos.'],
        ['Al reducir pasa lo mismo.', 'Con razón un medio, el área es la cuarta parte.']
      ],
      fig: () => { let z = ''; const k = 38, t = (x0, y0, up) => P(up ? [[x0, y0], [x0 + k, y0], [x0 + k / 2, y0 - 32]] : [[x0, y0 - 32], [x0 + k, y0 - 32], [x0 + k / 2, y0]], up ? 'g' : 'b'); for (let f = 0; f < 3; f++) for (let c = 0; c < 2 * f + 1; c++) z += t(170 + (c - f) * k / 2, 40 + f * 32, c % 2 === 0); return svg(340, 128, t(50, 104, true) + z + T(69, 122, '1') + T(189, 122, '9 copias'), 'Un triángulo y otro con los lados triplicados, formado por nueve copias del primero'); },
      ejemplo: {
        t: 'Un triángulo tiene 14 cm de perímetro y 8 cm² de área. Se amplía con razón 3. ¿Qué perímetro y qué área tiene?',
        pasos: [
          ['3 · 14 = 42', 'El perímetro es un largo: se multiplica por 3.'],
          ['3² = 9', 'En el área, el factor aparece dos veces.'],
          ['9 · 8 = 72', 'El área es de 72 cm².']
        ]
      },
      cuidado: 'Si duplicás los lados, el área no se duplica: se multiplica por 4.',
      videos: [['ampliar-un-triangulo', 'Ampliar un triángulo']],
      ej: [
        {
          tipo: 'num', ini: [5, 7], rnd: () => [azar(2, 6), azar(3, 14)],
          make: (k, a) => ({
            q: `Un polígono de ${a} cm² se amplía con razón ${k}. ¿Cuál es su área nueva?`, r: k * k * a, u: 'cm²',
            pistas: ['¿Cuántas veces aparece el factor en el área?', `El área se multiplica por ${m(`${k}² = ${k * k}`)}.`],
            err: [[k * a, 'Eso vale para el perímetro. En el área, el factor aparece dos veces.'], [2 * k * a, `${k}² es ${k} · ${k}, no ${k} · 2.`]].filter(e => e[0] !== k * k * a),
            por: `${m(`${k}² · ${a} = ${k * k * a}`)}.`
          })
        },
        {
          tipo: 'num', ini: [4, 11, 96], rnd: () => { const k = azar(2, 5); return [k, azar(9, 30), k * k * azar(2, 9)]; },
          make: (k, q, a) => ({
            q: `Un polígono tiene ${q} cm de perímetro y se amplía con razón ${k}. El ampliado tiene ${a} cm² de área. ¿Cuál es el perímetro del ampliado? ¿Y el área del original?`, r: [k * q, a / (k * k)], rot: ['Perímetro (cm)', 'Área (cm²)'],
            pistas: [`El perímetro se multiplica por ${k}. El área, por ${k * k}.`, 'Para volver al original, dividí.'],
            err: [[[k * q, a / k], `El área se divide por ${k * k}.`], [[k * k * q, a / (k * k)], `El perímetro se multiplica por ${k}.`]].filter(e => q4(e[0][1])),
            por: `${m(`${k} · ${q} = ${k * q}`)} y ${m(`${a} ÷ ${k * k} = ${a / (k * k)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [6, 150], rnd: () => { const k = azar(2, 9), a = azar(2, 8); return [a, a * k * k]; },
          make: (a, b) => ({
            q: `Dos triángulos semejantes tienen áreas de ${a} cm² y ${b} cm². ¿Por qué número se multiplicaron los lados?`, r: Math.sqrt(b / a),
            pistas: ['¿Por qué número se multiplicó el área?', `Buscá un número que al cuadrado dé ${b / a}.`],
            err: [[b / a, 'Ese es el factor del área. Falta la raíz cuadrada.'], [b / a / 2, 'Hace falta la raíz cuadrada, no la mitad.']].filter(e => e[0] !== Math.sqrt(b / a)),
            por: `${m(`${b} ÷ ${a} = ${b / a}`)}, y ${m(`${raiz(b / a)} = ${Math.sqrt(b / a)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [100, 25], rnd: () => [elegir(100, 200, 300, 500), azar(2, 9) * 4],
          make: (e, a) => ({
            q: `En un plano a escala ${m(`1 : ${e}`)}, un patio ocupa ${a} cm². ¿Cuántos metros cuadrados tiene?`, r: a * e * e / 1e4, u: 'm²',
            pistas: [`Un centímetro del plano son ${e / 100} m.`, `Un centímetro cuadrado son ${m(`${e / 100}² = ${e * e / 1e4}`)} m².`],
            err: [[a * e / 100, 'Eso vale para los largos. En el área, el factor aparece dos veces.']].filter(q => q[0] !== a * e * e / 1e4),
            por: `${m(`${a} · ${e * e / 1e4} = ${n(a * e * e / 1e4)}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Una pizza cuadrada de 20 cm de lado alcanza para 2 personas. ¿Para cuántas alcanza una de 40 cm de lado, con el mismo espesor?',
          modelo: 'El lado se duplica, así que el área se multiplica por 4: entran cuatro pizzas chicas. Alcanza para 8 personas, no para 4.',
          mirar: ['Usa que el área se multiplica por 4.', 'Contesta 8.']
        }
      ]
    }
  ],

  diag: [
    { t: 'renglones', q: 'Un segmento cruza 8 espacios iguales entre renglones. ¿En cuántas partes iguales queda?', ok: 1, ops: ['9', '8', 'Depende de la inclinación'], err: { 0: 'Son 9 renglones, pero 8 espacios.', 2: 'La inclinación cambia el largo, no la cantidad de partes.' } },
    { t: 'renglones', q: 'Un segmento de 30 cm se parte en la razón 2 a 3. ¿Cuánto mide el pedazo menor?', ok: 0, ops: ['12 cm', '20 cm', '10 cm'], err: { 1: 'Tomaste dos tercios. Son 5 partes en total.', 2: 'Son 5 partes en total, de 6 cm cada una.' } },
    { t: 'tales', q: 'DE es paralela a BC. AD = 2, AB = 8 y AC = 12. ¿Cuánto mide AE?', ok: 0, ops: ['3', '6', '4'], err: { 1: 'Restaste lo mismo en los dos lados. Se conserva la razón.', 2: 'AD es la cuarta parte de AB, no la tercera.' } },
    { t: 'tales', q: '¿Con qué se compara AD para que sea igual a AE sobre AC?', ok: 2, ops: ['Con DB', 'Con AE', 'Con AB'], err: { 0: 'DB es una parte, y AC es un lado entero.', 1: 'Se comparan tramos del mismo lado.' } },
    { t: 'lado', q: 'M y N son los puntos medios de dos lados. El tercer lado mide 18 cm. ¿Cuánto mide MN?', ok: 1, ops: ['18 cm', '9 cm', '6 cm'], err: { 0: 'Es paralelo, pero más corto.', 2: 'La razón es un medio, no un tercio.' } },
    { t: 'lado', q: 'DE es paralela a BC. AD = 3, DB = 6 y BC = 12. ¿Cuánto mide DE?', ok: 2, ops: ['6', '9', '4'], err: { 0: 'Comparaste con DB. La razón es con AB, que mide 9.', 1: 'Restaste. Se conserva la razón.' } },
    { t: 'semejantes', q: 'Un triángulo tiene ángulos de 40° y 80°. Otro, de 80° y 60°. ¿Son semejantes?', ok: 0, ops: ['Sí', 'No', 'Falta conocer un lado'], err: { 1: 'El tercer ángulo del primero mide 60°.', 2: 'Con dos ángulos alcanza.' } },
    { t: 'semejantes', q: 'Dos triángulos son semejantes. Los lados del primero miden 4, 5 y 7. El más corto del segundo mide 8. ¿Cuánto mide el más largo?', ok: 1, ops: ['11', '14', '28'], err: { 0: 'Sumaste 4. Hay que multiplicar por 2.', 2: 'La razón es 2, no 4.' } },
    { t: 'medir', q: 'Una vara de 1 m da una sombra de 2 m. A la misma hora, un poste da una de 10 m. ¿Cuánto mide?', ok: 0, ops: ['5 m', '20 m', '9 m'], err: { 1: 'La sombra es el doble de la altura, no la mitad.', 2: 'Se conserva la razón, no la diferencia.' } },
    { t: 'medir', q: '¿Por qué las sombras se miden a la misma hora?', ok: 2, ops: ['Para que haya más luz', 'Para que midan lo mismo', 'Para que los rayos formen el mismo ángulo'], err: { 0: 'Lo que importa es el ángulo.', 1: 'Las sombras miden distinto: se conserva la razón.' } },
    { t: 'areas', q: 'Los lados de un triángulo se multiplican por 4. ¿Por cuánto se multiplica el área?', ok: 1, ops: ['4', '16', '8'], err: { 0: 'Eso pasa con el perímetro.', 2: '4² es 4 · 4.' } },
    { t: 'areas', q: 'El área de un cuadrado se multiplicó por 9. ¿Por cuánto se multiplicó el lado?', ok: 0, ops: ['3', '9', '4,5'], err: { 1: 'Con 9, el área se multiplicaría por 81.', 2: 'Hace falta la raíz cuadrada, no la mitad.' } }
  ],

  examen: [
    {
      temas: ['renglones'], q: ['Una tira de 24 cm se apoya en una hoja de renglones.', ['¿Cómo la ponés para partirla en 8 partes iguales? ¿Cuánto mide cada una?', '¿Dónde la cortás para que los pedazos estén en la razón 3 a 5?']],
      res: ['<b>a)</b> Con los extremos en dos renglones separados por 8 espacios. Cada parte mide 3 cm.', '<b>b)</b> En el tercer cruce: 9 cm y 15 cm.'],
      si: 'Dice cuántos espacios abarca.', no: 'Usar 8 renglones en lugar de 8 espacios.'
    },
    {
      temas: ['tales', 'lado'], q: ['En ABC, DE es paralela a BC. AD = 8 cm, DB = 4 cm, AE = 10 cm y BC = 21 cm.', ['Calculá EC.', 'Calculá DE.']],
      res: [`<b>a)</b> ${m(`${fr(8, 4)} = ${fr(10, 'EC')}`)}: EC = 5 cm.`, `<b>b)</b> ${m(`${fr(8, 12)} · 21 = 14`)}: DE = 14 cm.`],
      si: 'En b compara con AB entero.', no: 'En b, usar AD sobre DB.'
    },
    {
      temas: ['lado'], q: ['En ABC, D está en AB y E, en AC. AB = 20 cm, AC = 25 cm y AD = 12 cm.', ['¿Dónde tiene que estar E para que DE sea paralela a BC?', 'Alguien pone E a 15 cm de C. ¿Sale paralela?']],
      res: [`<b>a)</b> La razón es ${m(`${fr(12, 20)} = ${fr(3, 5)}`)}. AE es ${m(`${fr(3, 5)} · 25 = 15`)} cm, desde A.`, '<b>b)</b> No: desde A está a 10 cm, que son dos quintos.'],
      si: 'Mide las dos razones desde A.', no: 'En b, contestar que sí porque aparece 15.'
    },
    {
      temas: ['semejantes'], q: ['Un triángulo tiene lados de 6, 9 y 12 cm.', ['¿Es semejante a uno de lados 10, 15 y 20 cm?', '¿Y a uno de lados 9, 12 y 15 cm?', '¿Alcanzan los ángulos para decidir si dos cuadriláteros son semejantes?']],
      res: [`<b>a)</b> Sí: los tres cocientes son ${fr(5, 3)}.`, `<b>b)</b> No: ${m(`${fr(9, 6)} = 1,5`)} y ${m(`${fr(12, 9)} = ${fr(4, 3)}`)}. Se sumó 3 a cada lado.`, '<b>c)</b> No: un cuadrado y un rectángulo largo tienen los ángulos iguales.'],
      si: 'Compara cocientes.', no: 'Aceptar b porque la diferencia es siempre 3.'
    },
    {
      temas: ['medir'], q: ['Un poste de 3 m da una sombra de 4 m. A la misma hora, una torre da una sombra de 60 m.', ['Explicá por qué hay dos triángulos semejantes.', 'Calculá la altura de la torre.']],
      res: ['<b>a)</b> Los dos tienen un ángulo recto, y los rayos forman el mismo ángulo con el suelo.', `<b>b)</b> ${m(`60 · ${fr(3, 4)} = 45`)}: 45 m.`],
      si: 'Justifica la semejanza con dos ángulos.', no: 'Sumar o restar para pasar de un triángulo al otro.'
    },
    {
      temas: ['areas'], q: ['Una bandera de 18 dm² se amplía de modo que cada lado mida 5 veces más.', ['¿Cuánta tela lleva la grande?', '¿Cuántas veces más cinta hace falta para el borde?']],
      res: [`<b>a)</b> ${m('5² · 18 = 450')}: 450 dm².`, '<b>b)</b> 5 veces: el borde es un largo.'],
      si: 'Separa lo que pasa con el área y con el borde.', no: 'En a, contestar 90 dm².'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[9].resumen = {
  renglones: [
    ['Partes iguales con renglones', 'Si los renglones están a la misma distancia, cortan cualquier segmento en partes iguales.', 'En el dibujo hay 5 espacios: 5 partes iguales.', 'Con {m} y {n} espacios, los pedazos están en la razón {m} a {n}.', 'Contá espacios, no renglones.']
  ],
  tales: [
    ['Teorema de Tales', 'Una paralela a un lado del triángulo corta a los otros dos en la misma proporción.', 'En el dibujo, {[4/10] = [6/15]}. Y entre las partes, {[4/6] = [6/9]}.', '{[AD/AB] = [AE/AC]}<br>{[AD/DB] = [AE/EC]}', 'No mezcles: parte con entero en los dos lados, o parte con parte en los dos.']
  ],
  lado: [
    ['El tercer lado', 'El segmento paralelo se achica en la misma proporción que los otros dos lados.', 'AD es 6 y AB es 10. Entonces DE es {[6/10] · 15 = 9}.', '{[AD/AB] = [AE/AC] = [DE/BC]}', ''],
    ['Reconocer una paralela', 'Si desde el mismo vértice las dos proporciones son iguales, el segmento es paralelo.', '3 de 9 y 4 de 12 son un tercio: es paralelo.', 'Si {[AD/AB] = [AE/AC]}, DE es paralela a BC.', 'Se llama recíproco de Tales.'],
    ['Puntos medios', 'Al unir los puntos medios de dos lados sale un segmento paralelo al tercero, que mide la mitad.', 'Si el tercer lado mide 18 cm, mide 9 cm.', '', '']
  ],
  semejantes: [
    ['Figuras semejantes', 'Una es la otra ampliada o reducida: mismos ángulos y todos los lados multiplicados por el mismo número.', 'Lados 6, 7 y 8, con razón 1,5: 9, 10,5 y 12.', '', 'No es sumar lo mismo a cada lado.'],
    ['Cuándo dos triángulos son semejantes', 'No hace falta controlar todo. Alcanza con una de estas condiciones.', '40° y 80° con 80° y 60°: el tercer ángulo del primero es 60°. Son semejantes.', 'Dos ángulos iguales.<br>Los tres lados proporcionales.<br>Un ángulo igual, con los lados que lo forman proporcionales.', 'Vale para triángulos, no para cuadriláteros.']
  ],
  medir: [
    ['Medir con sombras', 'A la misma hora, la altura y la sombra guardan la misma proporción en todos los objetos.', 'Vara de 1 m, sombra de 1,5 m. Con sombra de 6 m, que es 4 veces más, la altura es 4 m.', '{[altura/sombra]} es igual en los dos.', 'Las dos sombras se miden a la misma hora.']
  ],
  areas: [
    ['Área y perímetro al ampliar', 'El perímetro crece como los lados. En el área, el número se multiplica dos veces.', 'Con el triple de lado entran 9 copias: {3^{2} = 9}.', 'Con razón {k}: perímetro por {k}, área por {k^{2}}.', 'Duplicar los lados no duplica el área: la multiplica por 4.']
  ]
};
CAPS[9].figs = { renglones: 0, tales: 0, lado: 0, semejantes: 0, medir: 0, areas: 0 };
