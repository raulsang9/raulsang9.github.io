# CLAUDE.md — Web personal de Raúl Sánchez González

## Objetivo del proyecto

Este repositorio es la web personal de Raúl, publicada con GitHub Pages. El objetivo es convertirla en un **currículum interactivo y una herramienta de marca personal**: una página que transmita su perfil de ingeniero de control y sistemas de potencia de forma clara, profesional y memorable para reclutadores, empresas y grupos de investigación.

Criterios que deben guiar cualquier cambio:

- **Primero el contenido profesional**: experiencia, formación, competencias y logros deben ser fáciles de encontrar y leer en pocos segundos.
- **Interactividad con propósito**: animaciones, modales, filtros o visualizaciones solo si ayudan a contar mejor el perfil, nunca como adorno que distraiga o ralentice.
- **Imagen coherente**: estética técnica y limpia (ingeniería, telemetría, control), consistente en toda la página.
- **Rápida y accesible**: buena carga en móvil, contraste suficiente, textos alternativos y navegación por teclado.

## Enlaces

- Repositorio: https://github.com/raulsang9/raulsang9.github.io
- Web publicada: https://raulsang9.github.io/
- Perfil de GitHub: https://github.com/raulsang9
- LinkedIn: https://www.linkedin.com/in/raul-sanchez-gonzalez-b94b521b5/

## Idioma

- Habla con Raúl en **español**.
- El contenido de la web está en **inglés** (británico: *honours*, *modelled*, *specialised*). Mantén ese idioma salvo que Raúl pida otra cosa (por ejemplo, una versión bilingüe).
- Los mensajes de commit van en inglés, en imperativo y breves, siguiendo el estilo del historial ("Add dSPACE logo and update About tools section", "Fix favicon path").

## Arquitectura

Web estática **sin build ni dependencias**: HTML5 semántico, CSS3 y JavaScript vanilla. Es una página orientada a datos: todo el CV vive en `data/content.js` y los *renderers* generan las secciones.

```
index.html              Shell semántico: <head> (SEO, Open Graph, JSON-LD), cabecera, HERO ESTÁTICO,
                        contenedores [data-render] de cada sección, footer, <dialog> de proyectos, toast
404.html                Página de error (rutas absolutas "/" porque GitHub Pages la sirve en cualquier ruta)
data/content.js         ← FUENTE ÚNICA DEL CONTENIDO (window.SITE_CONTENT). Editar aquí para actualizar el CV
assets/css/tokens.css   Tokens de diseño: fuentes, escala tipográfica, espaciado, radios, tema claro y oscuro
assets/css/base.css     Reset, tipografía, layout, botones, chips, accesibilidad, animación .reveal
assets/css/components.css Componentes en el orden de la página + breakpoints (1080/960/900/720/480 px)
assets/css/print.css    Convierte la página en un CV A4 limpio (botón "Save CV as PDF" = window.print)
assets/js/theme-init.js Síncrono en <head>: aplica el tema guardado/del sistema antes del primer pintado
assets/js/core.js       Namespace window.Site, helpers DOM, escape HTML (esc/md), fechas, iconos SVG, bus de eventos
assets/js/render.js     Funciones puras contenido → HTML, índice de evidencias de skills, ilustraciones SVG
assets/js/viz.js        Contenido interactivo del diálogo de proyecto: gráficas de barras con vistas, gráficas de
                        líneas, grupos de vistas, diagramas SVG con componentes seleccionables, pestañas por etapas,
                        galería de figuras y el kit de dibujo (cajas, cables, motor isométrico 3D scene()/renderScene())
assets/js/drawings.js   Todos los dibujos de los diálogos, registrados con Site.viz.define(nombre, alto, draw):
                        diagramas 2D (FOC-PI, MPC-ta, MTPA, devanado abierto, firmware…) y escenas 3D de los bancos
assets/js/scope.js      Escena del hero (canvas, proyección oblicua): inversor de dos niveles → máquina semitransparente
                        con estator, rotor, ejes de fase y vector espacial giratorio; senos de las n fases debajo
assets/js/ui.js         Comportamiento: tema, cabecera, menú móvil, scroll-spy, reveal, filtros, diálogo,
                        panel de skills, copiar, impresión, navegación exacta con content-visibility
assets/js/main.js       Arranque: comportamiento independiente → render por trozos → comportamiento dependiente
assets/fonts/           Inter y JetBrains Mono (variables, subconjunto latin, licencia OFL), autoalojadas
assets/img/             profile/ (foto 160/320/640), orgs/ (logos de organizaciones), tools/ (logos de software),
                        projects/ (figuras de los diálogos, WebP, extraídas de memorias e informes),
                        og-image.png (vista previa al compartir, 1200×630)
assets/icons/           favicon.svg + PNG (32, 180, 192, 512)
site.webmanifest, robots.txt, sitemap.xml
```

### Decisiones clave (no cambiarlas sin motivo)

- **Scripts clásicos con `defer`, no módulos ES**: los módulos fallan al abrir `index.html` desde disco (`file://`). Cada script es una IIFE que cuelga su API de `window.Site`. Orden: `content.js → core.js → render.js → viz.js → drawings.js → scope.js → ui.js → main.js`.
- **El hero, el `<head>` y el JSON-LD son HTML estático** (nombre, titular, CTA, enlaces y las 4 estadísticas): primer pintado inmediato, sin saltos de layout (CLS ≈ 0) y vista previa correcta en LinkedIn/WhatsApp. **Si cambia el perfil, actualizar también `index.html`** (title, meta description, og:*, JSON-LD, hero).
- **Todo texto dinámico pasa por `Site.esc` o `Site.md`** (solo admite `**negrita**`). Las URLs pasan por `Site.safeUrl`.
- **Render por trozos** (`main.js`): se cede el hilo entre secciones; si la URL trae `#ancla` se renderiza todo de golpe.
- **`content-visibility: auto` en `.section`**: las secciones fuera de pantalla no se maquetan en la carga (Lighthouse móvil 89 → 97). La primera navegación interna añade `.cv-off` a `<html>` (`Site.ui.fullLayout`) para que los saltos aterricen exactos. Cualquier nueva forma de saltar a un ancla debe llamar a `fullLayout()` o pasar por un `<a href="#…">`.
- **Tema**: `data-theme="light|dark"` en `<html>`. Los colores se definen como variables en `tokens.css`; nunca colores fijos en componentes (excepción: el osciloscopio y las ilustraciones son siempre oscuros, usan `--scope-*` y `--phase-*`).
- **Diálogo nativo `<dialog>`** con enlaces profundos `#project-<id>`; foco devuelto al disparador al cerrar.
- **Contenido interactivo del diálogo** (`viz.js`): el estado inicial va en el HTML generado y un único listener delegado (`Site.viz.attach`) gestiona pestañas, vistas y componentes. Los diagramas usan la paleta oscura `--scope-*`; las gráficas siguen el tema. En móvil los diagramas tienen ancho mínimo y se desplazan en horizontal (contenedor enfocable). Las imágenes del diálogo usan `loading="lazy"` y no afectan a la carga inicial.

## Cómo añadir o cambiar contenido

Todo en `data/content.js` (comentado al principio del archivo):

- **Nuevo puesto**: añadir un objeto a `experience` (`id`, `role`, `org`, `logo`, `type`, `location`, `start`/`end` en `'YYYY-MM'` o `'present'`, `bullets`, `skills`).
- **Nuevo proyecto**: añadir a `projects` (`categories` debe usar ids de `projectCategories`; `glyph` elige la ilustración: `phasors` (con `phases`), `mpc`, `chip`, `blocks`, `car`, `inverter` (con `legs`), `battery`, `spring`, `gear`, `pcb`, `oew`). Se abre en `#project-<id>`. Un trabajo que forma parte de otro proyecto va como pestaña de ese proyecto, no como proyecto aparte (así se integraron el artículo IECON en `five-phase-oew` y las PCB en `gearbox-vibration-bench`). `paper` (por ejemplo `{ lead, ...IECON_2025 }`) muestra arriba del diálogo la publicación que salió del proyecto; la cita está definida una sola vez en `content.js` y se reutiliza en `publications`.
- **Contenido interactivo de un proyecto**: `viz` (una especificación o lista: `chart` con `views` de barras; `plot` con `series` de puntos (opcional `track` para dibujar una pista de fondo y `marker: 'car'` para un coche en la punta); `set` con varias `views` tras un selector; o `diagram` con `svg` = nombre de un dibujo de `drawings.js` y sus `parts`). Dibujos 2D: `ev`, `mtpa`, `focpi`, `mpcta`, `oew`, `oewFoc`, `oewMpcSv`, `oewMpcVv` (FOC-PI, MPC de vector único y MPC con vectores virtuales del accionamiento de devanado abierto), `gbv1`–`gbv3` (con la franja del error de transmisión), `pcb`, `firmware`, `simulator`, `cellmodel`. Escenas 3D isométricas, dibujadas a partir de fotos, CAD y figuras de las memorias: `bench9` (añade la PCB verde si el proyecto describe la parte `board`), `bench6`, `bench5` (banco de cinco fases de Lille, a partir de la foto anotada de Raúl), `gearbox3d`, `accumulator`, `cfd`, `rigHydraulic`, `rigElectric`, `portable`. El encuadre 3D incluye las etiquetas, que nunca se cortan. Criterio de Raúl: **preferir dibujos propios con el estilo de la web a fotos o capturas de los informes**; solo se mantienen gráficas de resultados que no se pueden reproducir sin datos y, en pequeño, alguna vista CAD o FEA propia. `figures` (con el helper `fig(archivo, ancho, alto, alt, pie, tamaño)`, donde tamaño es `true` para ancho completo o `'small'` para una miniatura con el pie al lado, que debe decir dónde se usa la pieza) o `stages` (pestañas, cada una con `text`, `bullets`, `viz` y `figures`; si el proyecto tiene además `viz`, se muestra encima de las pestañas, como la bancada 3D de `five-phase-oew`). Detalle en la cabecera de `viz.js`. Las figuras van en `assets/img/projects/` en WebP (≤ 1200 px de ancho).
- **Iconos de skills y certificaciones**: `logo` (imagen), `brand` (marca de Simple Icons en `core.js`: `c`, `git`, `autocad`, `dassault`) o `icon` (icono de línea de `core.js`).
- **Terminología**: escribir siempre **FOC-PI** (no "FOC"). `Site.md` impide que "FOC-PI", "FCS-MPC" o "MPC-ta" se partan entre líneas.
- **Skills**: los ids de `skills.groups[].items` se referencian desde `experience/projects/education[].skills`. Así se alimenta el panel "dónde lo he aplicado". Un id desconocido muestra un `console.warn`. `skills.featured` elige la skill que aparece seleccionada al cargar.
- **Publicaciones, certificaciones e idiomas**: rellenar los arrays; si están vacíos, su bloque no se muestra.
- **CV en PDF**: poner el PDF en el repo y su ruta en `profile.cvPdf`; el botón del hero pasa a ser "Download CV".
- **Imágenes**: optimizarlas antes de subirlas (WebP, ≤ 2× el tamaño mostrado). Los logos van en `assets/img/orgs/` (160×160, fondo blanco).
- Al cambiar el contenido, actualizar `meta.lastUpdated` (pie de página) y `lastmod` en `sitemap.xml`.

## Perfil (contenido actual de la web)

Fuente completa y documentos originales: `../fuentes/` (fuera del repo, no se publica). Empieza por `../fuentes/00_perfil/perfil-consolidado.md`.

- **Titular**: Research Engineer · electric drives, multiphase machines, advanced motor control (titular de LinkedIn: "Research engineer en Grupo ACE-TI").
- **Experiencia** (de LinkedIn, ampliada con los informes técnicos):
  - Research Engineer, Grupo ACE-TI (Universidad de Málaga), oct. 2026–actualidad (pendiente: línea de trabajo).
  - R&D Engineer, L2EP, Arts et Métiers (ENSAM), Lille, mar.–sept. 2026: **diseñó y montó** el banco experimental de vibraciones de caja de engranajes y su simulador Simulink (emulación de shunt RC con la PMSM de carga, −72 % de error de transmisión simulado), dos PCB de interfaz (medida de corriente y aislamiento PWM) para una dSPACE MicroLabBox II y, en paralelo, el banco de 5 fases con devanado abierto. **No decir que el banco se validó experimentalmente** (confirmado por Raúl: no llegó a hacerlo).
  - R&D Engineer, L2EP, AMVALOR, Lille, sept.–dic. 2025: banco de 5 fases con devanado abierto (FOC con mitigación de armónicos, MPC con vectores simples y virtuales) y máquina de 7 fases en estrella.
  - Research Intern (beca de colaboración del Ministerio de Educación), Grupo ACE-TI, UMA, oct. 2024–ago. 2025, con ENSAM Lille; tutor Mario Javier Durán Martínez.
  - Junior Engineer E-Powertrain, MART Formula Student, may. 2023–sept. 2024: modelo electrotérmico del acumulador en Simulink y CFD (ANSYS Fluent) de la refrigeración. **No decir "validated with CFD"**: los informes no cierran la comparación.
- **Publicación**: R. Sánchez-González et al., "Single and Multi-vector Model Predictive Control for Open-end-Winding Five-phase Electric Drives", IECON 2025 (primer autor), https://ieeexplore.ieee.org/document/11221191.
- **Proyectos** (10): paper IECON, TFM, 5 fases OeW, simulador de banco de engranajes, PCB de interfaz, firmware del banco de 9 fases, Electric Drive Simulator, TFG eléctrico (carga programable Q2A del banco de 9 fases), modelo de batería MART y TFG mecánico (diseño de banco de suspensiones).
  - El TFM simula un monoplaza con 4 motores de 9 fases y propone **MPC-ta**; los ensayos experimentales se hicieron en una bancada de **6 fases**, no en la de 9.
  - El TFG mecánico es de **2023** y solo llegó a fabricar algunas piezas: describirlo como diseño.
- **Máquinas con las que ha trabajado**: 3, 5, 6, 7 y 9 fases (confirmado por Raúl).
- **Las 4 cifras del hero** (`index.html`) y su origen:
  - `3·5·6·7·9` → fases de las máquinas con las que ha trabajado (Raúl).
  - `2` → laboratorios internacionales: ACE-TI (Málaga, España) y L2EP (Lille, Francia).
  - `5` → bancos experimentales: 9 fases y 6 fases (Málaga); 5 fases con devanado abierto, 7 fases y caja de engranajes (Lille).
  - `#1` → premio al mejor expediente de Ingeniería Eléctrica.
- **Formación** (UMA): Máster en Ingeniería Mecatrónica (sept. 2024–sept. 2025; el **10/10 con matrícula es la nota de la defensa del TFM**, no del máster) y Doble Grado en Ingeniería Eléctrica y Mecánica (2019–2024 según LinkedIn; la web antigua decía 2018), premio al mejor expediente de Eléctrica (mar. 2025), dos TFG con 9,5.
- **Idiomas**: español nativo, inglés profesional (Cambridge B2 First, 2025), francés limitado (DELF B2, 2018).
- **Certificaciones**: CSWP, CSWA y CSWA Additive (Dassault Systèmes), B2 First, DELF B2, "Learning AI Through Visualization" (Columbia). Omitido el PET de 2017 por estar superado por el B2 First.
- **Contacto público en la web**: email, teléfono, LinkedIn, GitHub, Málaga (España).

No inventes datos del perfil (fechas, cargos, notas, logros, cifras). Si falta información, pregúntala a Raúl o deja un `// TODO` en `data/content.js` (los arrays vacíos no se muestran en la web).

## Pendiente de confirmar con Raúl

Marcados con `TODO` en `data/content.js` (lista completa en `../fuentes/00_perfil/preguntas-pendientes.md`):

1. Línea de trabajo actual en ACE-TI (oct. 2026–actualidad).
2. Año de inicio del doble grado: 2018 o 2019.
3. Qué significa "SEW" en el simulador.
4. Situación actual y qué busca, para el titular y la llamada a la acción.
5. Fotos del banco de 5 fases de Lille (para dibujar su escena 3D). El banco de engranajes ya tiene escena 3D a partir del esquema y la descripción de Raúl: motor 1 con variador comercial Kollmorgen y su software; transductor (motor 2) con inversor Infineon controlado por dSPACE.
6. CV en PDF para `profile.cvPdf`.

Resueltos: nota del TFM (10/10 con matrícula en la defensa), máquinas de 3/5/6/7/9 fases, banco de engranajes diseñado y montado (sin validación experimental), idiomas, certificaciones, publicaciones, logos ACE-TI/ENSAM (ya usados), relación banco de 9 fases–TFG Q2A (es el mismo banco), detalles del TFM y de los TFG; y en la v2, título "Aerospace Engineer", `og:url`, `lang="es"`, texto duplicado, `uma.jpg` de 1,1 MB y falta de `og:image`.

## Ideas de evolución (a validar con Raúl)

- Selector de **idioma EN/ES**: la arquitectura lo permite duplicando `content.js` por idioma.
- Escena 3D del banco de 5 fases de Lille cuando haya fotos.
- Dominio propio.

## Calidad y pruebas

Antes de publicar un cambio relevante:

1. Probar en local con `python -m http.server 8000` desde la raíz del repositorio (abrir `index.html` con doble clic también funciona, pero las fuentes autoalojadas no cargan en `file://` por CORS; es normal).
2. Revisar tema claro y oscuro, el ancho móvil (≤ 480 px), los diálogos de proyecto (pestañas, vistas, componentes) y la vista de impresión (Ctrl+P, 5 páginas).
3. Consola sin errores; navegación por teclado (Tab desde "Skip to content"); `Esc` cierra el diálogo y el menú.
4. Referencia de la v2 (Lighthouse, servidor local): móvil 93–99 (94 tras añadir el contenido interactivo) / 100 / 100 / 100 y escritorio 100 / 100 / 100 / 100 (rendimiento / accesibilidad / buenas prácticas / SEO); axe-core sin violaciones.

## Flujo de trabajo

1. Antes de empezar: `git pull` para partir de la última versión de `main`.
2. Prueba los cambios en local (ver "Calidad y pruebas").
3. Haz commits pequeños y descriptivos. Si cambia algún CSS, JS o `data/content.js`, sube la versión `?v=AAAA-MM-DD[letra]` de todas sus referencias en `index.html` (y en `404.html` las que tenga). GitHub Pages deja que el navegador guarde cada archivo 10 minutos, y sin esta versión un visitante puede recibir el HTML nuevo con el `content.js` antiguo: salen gráficas viejas e imágenes borradas en blanco (pasó el 2026-11-29).
4. Hacer `git push` a `main` publica directamente en https://raulsang9.github.io/ (GitHub Pages; puede tardar uno o dos minutos). **Pide confirmación a Raúl antes de cada push.**
5. No añadas frameworks, gestores de paquetes ni pasos de build salvo que Raúl lo pida. La web debe seguir funcionando como archivos estáticos.
6. Este repositorio es público: no incluyas datos privados ni credenciales en ningún archivo, este incluido.
