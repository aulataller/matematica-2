// Los 14 capítulos: título, qué capítulos anteriores usa cada uno y, si hay, la segunda parte del título.
const LIBRO = {
  n: 2, titulo: 'Matemática 2',
  bloques: [['Bloque I', 'Números', [1, 2, 3, 4]], ['Bloque II', 'Relaciones entre cantidades', [5, 6, 7]], ['Bloque III', 'Geometría', [8, 9, 10, 11]], ['Bloque IV', 'Datos y azar', [12, 13, 14]]],
  caps: {
    1: ['Números racionales', [], 'Orden, operaciones e inverso'], 2: ['Potencias de exponente entero y notación científica', [1]], 3: ['Primos y decimales', [1], 'Períodos, densidad y redondeo'], 4: ['Raíces, irracionales y teorema de Pitágoras', [1, 3]],
    5: ['Expresiones, ecuaciones e inecuaciones', [1]], 6: ['Función lineal, rectas y proporcionalidad inversa', [5]], 7: ['Sistemas de ecuaciones con dos incógnitas', [5, 6]],
    8: ['Cuadriláteros', [], 'Propiedades, construcción y áreas'], 9: ['Teorema de Tales y semejanza', [8]], 10: ['Circunferencia, círculo y el número π', [9]], 11: ['Cuerpos geométricos', [10], 'Volumen, rectas y planos'],
    12: ['Estadística', [], 'Gráficos, medidas de centro y desvío'], 13: ['Combinatoria', [], 'Permutaciones y combinaciones'], 14: ['Probabilidad', [13], 'Unión, etapas y frecuencia relativa']
  }
};
