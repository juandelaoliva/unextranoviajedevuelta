# Un extraño viaje de vuelta

Web de la banda: <https://unextranoviajedevuelta.com>

Es una sola página en HTML, CSS y unas pocas líneas de JavaScript. No hay que instalar ni compilar nada: lo que hay en la rama `main` es lo que se publica.

```
index.html          la página
css/site.css        estilos (colores y tipografía de la marca, arriba del todo)
js/site.js          cambia textos según la fecha (pre-save → escuchar, ocultar conciertos pasados)
assets/brand/       logotipo, sello e isotipo en SVG, favicon
assets/img/         fotos optimizadas (AVIF + JPG)
assets/fonts/       Fraunces e Inter, las de Perdido Godot (licencia OFL)
assets/docs/        dossier de prensa en PDF
CNAME               dominio para GitHub Pages
```

## Añadir un capítulo nuevo

Cada canción es un capítulo, y cada capítulo es un bloque `<article class="capitulo">` dentro de `index.html`.

1. Prepara la portada en cuadrado y guárdala dos veces en `assets/img/`: `capitulo-2-1200.jpg` y `capitulo-2-600.jpg`. Si puedes, guarda también las versiones `.avif`; si no, quita la línea `<source type="image/avif" …>` del bloque.
2. Copia el bloque `<article class="capitulo" id="capitulo-1" …> … </article>` y pégalo encima del anterior, para que el más nuevo salga primero.
3. En la copia, cambia:
   - `id="capitulo-2"` y `aria-labelledby="capitulo-2-titulo"`, y el `id` del título igual;
   - `data-estreno="AAAA-MM-DDT00:00:00+01:00"`: fecha de salida;
   - el número (`Capítulo II`), el título y la línea de la letra;
   - el enlace del botón (pre-save o smart link);
   - las rutas de las imágenes y el texto `alt`.

Hasta la fecha de estreno el botón dice «Hacer pre-save». Desde ese día cambia solo a «Escuchar», y la frase de la fecha cambia por la de `data-despues`.

## La portada

La portada es una escena que se queda fija mientras se hace scroll: primero el logotipo grande sobre la foto del viajero; al bajar, el logotipo sube y entran los músicos (primero batería y guitarra, luego voz y guitarra); después sigue la página. Todo está en `css/site.css`, en los apartados «Portada» y «Recorrido con el scroll»:

- Largo del recorrido: `.recorrido .portada { height: 280svh }` (móvil) y `250svh` (escritorio). Más alto = más lento.
- Cuándo entra cada músico: `--a` en `.recorrido .musico--1` … `--4` (0 = arriba del todo, 1 = fin del recorrido).
- Dónde queda cada músico: `--cx` (horizontal) y `--s` (tamaño) en `.musico--1` … `--4`, con una versión para móvil y otra para escritorio.

Si el sistema pide reducir el movimiento, se ve directamente la escena final, sin recorrido.

## Conciertos

El bloque `<section class="directo" data-hasta="…">` desaparece solo cuando pasa la fecha de `data-hasta`. Para anunciar otro concierto, cambia la fecha, la sala, el enlace de entradas y `data-hasta`.

## Probar fechas

Añade `?fecha=2026-12-24` a la dirección para ver la página como se verá ese día. Funciona en local y en la web publicada.

## Ver la página en local

Abre `index.html` en el navegador, o desde esta carpeta:

```sh
python3 -m http.server 8000
```

y entra en <http://localhost:8000>.

## Publicación (GitHub Pages)

1. En el repositorio: **Settings → Pages → Build and deployment**: *Deploy from a branch*, rama `main`, carpeta `/ (root)`.
2. En **Custom domain** escribe `unextranoviajedevuelta.com` (el archivo `CNAME` ya lo lleva).
3. En el proveedor del dominio, DNS:
   - Registros `A` para `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Registros `AAAA` para `@` (opcional): `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - Registro `CNAME` para `www` → `juandelaoliva.github.io`
4. Cuando GitHub verifique el dominio, marca **Enforce HTTPS**.
5. Recomendado: verifica el dominio en la configuración de tu cuenta de GitHub (**Settings → Pages → Verified domains**) para que nadie más pueda usarlo en otro repositorio.

## Créditos

Identidad visual y fotografía de portada: diseñador de la banda. Fotos en directo: archivo de la banda. Tipografía: Fraunces (Undercase Type) e Inter (Rasmus Andersson), ambas con SIL Open Font License (ver `assets/fonts/OFL-Fraunces.txt` y `assets/fonts/OFL-Inter.txt`).
