// Los 14 capítulos: título, bloque y qué capítulos anteriores usa cada uno.
const LIBRO = {
  n: 2, titulo: 'Matemática 2',
  bloques: [['Bloque I', 'Números', [1, 2, 3, 4]], ['Bloque II', 'Relaciones entre cantidades', [5, 6, 7]], ['Bloque III', 'Geometría', [8, 9, 10, 11]], ['Bloque IV', 'Datos y azar', [12, 13, 14]]],
  caps: {
    1: ['Números racionales', []], 2: ['Potencias y notación científica', [1]], 3: ['Decimales periódicos y error', [1]], 4: ['Raíces e irracionales', [1, 3]],
    5: ['Expresiones, ecuaciones e inecuaciones', [1]], 6: ['Función lineal y rectas', [5]], 7: ['Sistemas de ecuaciones', [5, 6]],
    8: ['Cuadriláteros', []], 9: ['Tales y semejanza', [8]], 10: ['Circunferencia, círculo y π', [9]], 11: ['Pirámides y cuerpos redondos', [10]],
    12: ['Estadística', []], 13: ['Contar', []], 14: ['Probabilidad', [13]]
  }
};
