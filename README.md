# Reels de Matemática 2 · Ediciones del Aula Taller

Microvideos verticales que acompañan el libro *Matemática 2*. Cada reel tiene una
página propia, y los códigos QR del libro apuntan a esas páginas:

    https://aperisse.com.ar/matematica-2/r/<slug>/

| Reel | Libro | Dirección |
|---|---|---|
| Reflejar da vuelta el orden | C1 §1.1 | `orden-de-los-negativos` |
| Sumar con pasos iguales | C1 §2 | `sumar-sextos` |
| ¿Se conserva el orden? | C1 §3.2 | `orden-al-multiplicar` |
| La máquina que deshace | C1 §4 | `maquina-inversa` |
| Bajar la escalera de las potencias | C2 §1 | `escalera-de-potencias` |
| Correr la coma | C2 §2 | `correr-la-coma` |
| Cada exponente, su franja | C2 §2.1 | `franjas-de-potencias` |
| Del virus al Sol | C2 §3 | `ordenes-de-magnitud` |
| Dos árboles, los mismos primos | C3 §1 | `arboles-de-factores` |
| De un decimal periódico a una fracción | C3 §3 | `periodico-a-fraccion` |
| 0,999… es igual a 1 | C3 §4 | `cero-coma-nueve` |
| ¿Cuánto mide de verdad la placa? | C3 §6.1 | `placa-y-franja` |
| El cuadrado junta, el cubo no | C4 §1 | `lado-y-arista` |
| La raíz de una suma | C4 §2 | `raiz-de-una-suma` |
| Un 3 sin pareja | C4 §4 | `raiz-de-tres` |
| La espiral de las raíces | C4 §5 | `espiral-de-raices` |
| ¿Qué resto deja −17? | C5 §2 | `resto-de-un-negativo` |
| El cuadrado de un impar | C5 §2.1 | `cuadrado-de-un-impar` |
| La solución que se pierde | C5 §3.3 | `solucion-perdida` |
| ¿Qué números cumplen? | C5 §4 | `inecuacion-y-orden` |
| De la proporcionalidad a la recta | C6 §1 | `proporcional-y-recta` |
| ¿Paralelas o casi? | C6 §2 | `casi-paralelas` |
| Un giro de 90° | C6 §3 | `giro-de-una-recta` |
| ¿Cuál está más arriba? | C6 §4.1 | `cual-esta-arriba` |
| El producto siempre es 12 | C6 §5 | `producto-constante` |
| Una, ninguna o infinitas | C7 §2 | `una-ninguna-infinitas` |
| El punto exacto | C7 §3 | `punto-exacto` |
| La suma y la diferencia | C7 §3.2 | `suma-y-diferencia` |
| Las 80 empanadas | C7 §4 | `ochenta-empanadas` |
| Cuatro tiras que se mueven | C8 §1.1 | `cuatro-tiras` |
| Dos varillas deciden la forma | C8 §2 | `dos-varillas` |
| Deslizar un vértice | C8 §4 | `deslizar-un-vertice` |
| El barrilete del Conejo | C8 §4.2 | `barrilete` |
| La hoja de renglones | C9 §1 | `hoja-de-renglones` |
| Tales, con áreas | C9 §2 | `tales-con-areas` |
| El paralelogramo escondido | C9 §3.4 | `paralelogramo-escondido` |
| Medir con la sombra | C9 §5 | `medir-con-la-sombra` |
| Ampliar un triángulo | C9 §5.1 | `ampliar-un-triangulo` |
| Encerrar a π | C10 §2 | `encerrar-a-pi` |
| La soga alrededor de la Tierra | C10 §2.2 | `soga-en-la-tierra` |
| El área del círculo | C10 §3 | `area-del-circulo` |
| Tres puntos y una circunferencia | C10 §5 | `tres-puntos` |
| Inclinar una pila | C11 §1 | `inclinar-una-pila` |
| Un cubo en tres pirámides | C11 §2.1 | `cubo-en-piramides` |
| Del sector al cono | C11 §3.1 | `sector-y-cono` |
| La esfera, corte por corte | C11 §4 | `esfera-por-cortes` |
| Cómo nace una pelota | C11 §6.1 | `nace-una-pelota` |
| ¿Dónde va la parada? | C12 §1.1 | `parada-y-mediana` |
| El punto de equilibrio | C12 §1.2 | `punto-de-equilibrio` |
| El área también cuenta | C12 §2.1 | `area-del-histograma` |
| Sumar desde abajo | C12 §3 | `sumar-desde-abajo` |
| Bloques iguales | C13 §1 | `bloques-iguales` |
| Cinco corredores | C13 §2 | `cinco-corredores` |
| ¿Cuántos grupos de tres? | C13 §3 | `grupos-de-tres` |
| Los apretones del Conejo | C13 §3 | `apretones-de-manos` |
| Contado dos veces | C14 §2 | `contado-dos-veces` |
| Sacar sin devolver | C14 §3.1 | `sacar-sin-devolver` |
| La moneda no tiene memoria | C14 §4.1 | `moneda-sin-memoria` |
| Cada vez más cerca | C14 §4.2 | `cada-vez-mas-cerca` |

## Estructura

- `videos/<slug>.mp4`: el video (9:16).
- `reels.json`: catálogo (título, capítulo, sección, tema, segundo del cuadro de portada).
- `r/<slug>/index.html`: página que abre el QR (generada).
- `qr/<slug>.svg` y `.png`: QR en una sola tinta, para la maquetación (generados).
- `posters/<slug>.jpg`: cuadro de portada (generado).
- `tools/generar.py`: arma páginas, QR, portadas e índice desde `reels.json`.

## Agregar o reemplazar un reel

1. Copiar el MP4 a `videos/<slug>.mp4` (slug corto, en minúsculas, por tema y no por
   número de capítulo, para que no cambie si el libro se renumera).
2. Agregar o editar su entrada en `reels.json`.
3. Correr `python3 tools/generar.py` (necesita `pip install "qrcode[pil]"` y `ffmpeg`).
4. Subir los cambios a `main`. GitHub Pages publica en uno o dos minutos.

Para reemplazar un video ya impreso en el libro se sobrescribe el MP4 con el mismo
slug: el QR sigue funcionando. Nunca cambiar ni borrar un slug que ya está en un QR impreso.

## Actividades para mover figuras

Páginas propias que acompañan los recuadros del libro con programas de geometría o graficadores. Se abren desde Intensificá.

| Actividad | Libro | Dirección |
|---|---|---|
| Dos números que mueven una recta | C6 §1.3 | `/g/recta/` |
| Mover la V | C6 §4.2 | `/g/valor-absoluto/` |
| Un paralelogramo que se mueve | C8 §3 | `/g/paralelogramo/` |
| Un vértice que recorre la circunferencia | C10 §5.1 | `/g/inscripto/` |
| Cortes en la pantalla | C11 §5.2 | `/g/cortes/` |

`g/g.js` y `g/g.css` son comunes a todas, e iguales en Matemática 2 y 3; cada carpeta tiene su `actividad.js`. No usan programas ni servicios externos, salvo las letras de Google Fonts.

## Ejercicios

`ejercicios/N/` tiene los ejercicios con gráficos del capítulo N: la página, la hoja para imprimir y las respuestas.
El QR de la primera página de cada capítulo del libro abre `https://aperisse.com.ar/matematica-2/ejercicios/N/`:
esas direcciones van impresas y no se cambian.
La última serie, "Problema con video", usa `video.mp4` (el enunciado), `final.mp4` y sus portadas `.jpg`, en la misma carpeta.
