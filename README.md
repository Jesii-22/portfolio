# Jesi Marz — Still becoming

Portfolio web de **Jesica Marzeniuk**, diseñadora multimedial (Lic. en Tecnología Multimedial, Universidad Maimónides).
Reúne mi trabajo en gráfica, redes y video, diseño web y UX/UI, identidad de marca e impresión 3D.

**Sitio publicado:** https://porfoliojmarz.vercel.app

---

## Cómo cumple la consigna

| Requisito | Cómo se resolvió | Dónde está |
|---|---|---|
| **AstroJS como base** | Astro 5. Cada página es un archivo `.astro`, y las partes interactivas son componentes de React que Astro carga solo cuando hacen falta ("islas"). | `src/pages/`, `astro.config.mjs` |
| **Mínimo 3 componentes de una UI Library** | **DaisyUI 5**, con 3 componentes: **modal** (ver fotos en grande), **badge** (etiquetas) y **card** (tarjetas, incluida la variante horizontal `card-side`). | Ver la tabla de abajo |
| **Responsive con Tailwind** | Tailwind CSS v4 en todo el sitio, con breakpoints `sm` / `md` / `lg`. En el celular cambian la navegación (menú hamburguesa), las grillas y la disposición de cada sección. | Todos los componentes, `src/styles/global.css` |
| **Al menos una API externa** | En la versión que presenté en el final, la "carta cósmica" usaba dos APIs: la del Museo de Arte de Cleveland (una obra según el signo) y The Color API (una paleta). Después del final la saqué para dejar el portfolio más profesional. | — |
| **Libertad de diseño** | Diseño propio, colorido y con animaciones: entrada con scroll, secciones que aparecen al bajar, brillos y destellos tipo strass, cartas que se dan vuelta, carruseles, visor 3D con botón para prender la luz, orden al azar de proyectos y versión en español e inglés. | Todo el sitio |
| **Deploy en Vercel o Netlify** | Publicado en **Vercel**. Cada `git push` a este repositorio actualiza el sitio solo. | Link de arriba |

### Componentes de DaisyUI

| Componente | Para qué se usa | Archivos |
|---|---|---|
| `modal` | Ver fotos y videos en grande | `GraficaShowcase`, `MarteShowcase`, `SushiShowcase`, `AmorModernoShowcase` |
| `badge` | Etiquetas de categorías, roles y disponibilidad | `GraficaShowcase`, `MarteShowcase`, `RedesShowcase`, `AboutSections`, `Contact`, `PageParts`, `AmorModernoShowcase` |
| `card` / `card-side` | Tarjetas de contenido y filas de contacto | `AmorModernoShowcase`, `Contact` |

DaisyUI se activa como plugin de Tailwind en `src/styles/global.css` (`@plugin "daisyui"`).

---

## Tecnologías

- **Astro 5:** estructura del sitio y páginas.
- **React 19:** componentes interactivos.
- **Tailwind CSS 4:** estilos y diseño responsive.
- **DaisyUI 5:** librería de componentes de interfaz.
- **model-viewer** (Google): visor 3D de la lámpara en MARTE. El modelo (`public/trabajos/marte/lampara.glb`) se armó a partir de las fotos de la lámpara real: base gris, pantalla blanca translúcida y textura tejida. El botón "Prender la luz" hace brillar la pantalla y oscurece el fondo.
- **Fuentes:** Bagel Fat One, Caveat y DM Sans (Google Fonts).

---

## Páginas y secciones

**Inicio** (`src/pages/index.astro`)
- Entrada animada: logo, nombre gigante que se desliza con el scroll y una frase que se enciende palabra por palabra.
- Resumen de "Sobre mí".
- "Mis universos": cartas de tarot que se dan vuelta.
- Collage de proyectos con botón "Mezclar".
- Carrusel de trabajos: en compu se mueve solo y se arrastra con el mouse; en el celu se desliza con el dedo y se acomoda tarjeta por tarjeta.
- Contacto por sector (personal, MARTE estudio y La Mancha Publicidad).

**Proyectos** (`src/pages/proyectos.astro`)
- Los proyectos aparecen en un orden distinto en cada visita.
- **Sushi Vegano:** identidad de marca.
- **El verdadero precio del estilo:** campaña y folleto.
- **Palabreándonos:** diseño web, con mockup navegable.
- **UnderRock:** UX/UI, con prototipo de Figma que se carga al tocarlo.
- **Amor moderno:** podcast.
- **Gráfica y cartelería:** 27 trabajos con filtros por categoría.
- **MARTE estudio:** impresión 3D, con visor 3D interactivo (girar y prender la luz), colección y pedidos personalizados.
- **Redes y video:** cuentas reales, con reels y carruseles.
- Cierre con disponibilidad laboral y contacto.

**Sobre mí** (`src/pages/sobre-mi.astro`)
- Presentación, recorrido, habilidades técnicas con logos, mi playlist de Spotify ("Lo que escucho mientras diseño"), disponibilidad, CV descargable y contacto.

**En todas las páginas** (`src/layouts/Layout.astro`)
- Pantalla de carga breve (solo la primera visita).
- Menú hamburguesa con proyectos por rubro.
- Botón de idioma ES / EN.
- Cursor de ojo turco (solo con mouse).
- Botón de música de fondo (arriba a la derecha), apagado al entrar.
- **Brief para clientes** (`BriefModal.tsx`): los botones "¿Arrancamos tu proyecto?" (en Contacto) y "Contame tu proyecto" (en "Abierta a nuevas oportunidades") abren una ventana emergente con 7 preguntas: nombre y WhatsApp, qué busca, qué necesita, estilo con imágenes de referencia, colores (paleta libre o código HEX/RGB), plazo y presupuesto, e idea. Al final abre WhatsApp con todo el mensaje armado para mandármelo.
- Vista previa al compartir el link en redes.

---

## Estructura del proyecto

```
src/
  pages/        → las 3 páginas (index, proyectos, sobre-mi)
  layouts/      → Layout.astro: estructura común a todas las páginas
  components/   → cada sección del sitio es un componente
  styles/       → global.css: colores, fuentes, animaciones y DaisyUI
  i18n.ts       → textos en español e inglés
  useLang.ts    → recuerda el idioma elegido
public/
  trabajos/     → fotos y videos de cada proyecto (una carpeta por proyecto)
  logos/        → logos de contacto y de herramientas
  jesi/         → mi foto (normal y versión rosa para el efecto al pasar el mouse)
  cv-jesica-marz.pdf, llms.txt, logo.png, favicon.png, og.png
```

## Cómo agregar contenido

- **Un trabajo de gráfica:** creá una carpeta en `public/trabajos/grafica/nombre-del-trabajo/` con las fotos `1.jpg`, `2.jpg`… y sus miniaturas `1-t.jpg`, `2-t.jpg`… (y videos `v1.mp4` con portada `v1-t.jpg`, si hay). Después sumalo a la lista `works` en `src/components/GraficaShowcase.tsx`, indicando cuántas fotos (`n`) y videos (`v`) tiene.
- **Un producto de MARTE:** sumá la foto en `public/trabajos/marte/` (con su miniatura `-t.jpg`) y agregalo a la lista `products` en `src/components/MarteShowcase.tsx`.
- **Una cuenta de redes:** agregala a la lista `accounts` en `src/components/RedesShowcase.tsx`.
- **Textos:** cada componente tiene sus textos arriba de todo, en español (`es`) e inglés (`en`).

> **Ojo con los nombres de archivo:** usá siempre minúsculas y sin espacios. Windows no distingue mayúsculas, pero Vercel sí: `Foto.jpg` y `foto.jpg` son archivos distintos para la web.

---

## Animaciones y brillos

- **Al bajar:** títulos, textos, etiquetas y botones aparecen con un pequeño salto. Lo maneja un único script en `Layout.astro` que solo agrega atributos (no toca el contenido de los componentes); los estilos están en `global.css` (`[data-rv]`).
- **Sobre mí (inicio):** en compu la sección se "frena" y el scroll va armando la escena: círculo amarillo, título, texto, etiquetas de a una y la foto que cae.
- **Sobre mí (página):** los párrafos suben uno por uno, la experiencia se dibuja como línea de tiempo y los logos de habilidades se van "pegando".
- **Proyectos:** en compu cada proyecto entra como una tarjeta que se agranda, con un imán suave y su número (por ejemplo "03 / 08").
- **Mi foto:** estilo película con un toque de risografía; al pasar el mouse cambia a duotono rosa con destellos (en celu se alterna sola).
- **Música de fondo:** una melodía propia tipo lo-fi que el navegador genera en el momento con Web Audio (`MusicToggle.tsx`), así no hay archivo pesado ni derechos de autor. Arranca apagada porque los navegadores no dejan sonar sin un toque; recuerda si la dejaste prendida y se apaga sola si ponés play en Spotify.
- **Playlist de Spotify:** reproductor oficial de Spotify en "Sobre mí" (`Playlist` en `AboutSections.tsx`). Sin sesión de Spotify se escuchan 30 segundos de cada tema.
- **Brillos:** el cursor de ojo turco deja destellos ✦, las estrellitas titilan y algunos botones tienen un reflejo tipo strass.

---

## Para que me encuentren las IA

`public/llms.txt` es un resumen del portfolio en texto simple (quién soy, servicios, experiencia, proyectos y contacto) pensado para asistentes de IA como ChatGPT, Claude o Perplexity. Sigue la propuesta de [llmstxt.org](https://llmstxt.org). Si cambian mis datos o sumo proyectos, hay que actualizarlo ahí.

---

## Detalles cuidados

- **Accesibilidad:** si el dispositivo tiene activado "reducir movimiento", las animaciones se desactivan. Las imágenes tienen texto alternativo y todo se puede usar con teclado.
- **Rendimiento:** las imágenes cargan a medida que aparecen en pantalla, los carruseles se pausan fuera de vista y el prototipo de Figma se carga solo al tocarlo.
- **Idiomas:** todo el sitio está en español e inglés, y recuerda el idioma elegido.

---

Hecho por Jesica Marzeniuk ·
