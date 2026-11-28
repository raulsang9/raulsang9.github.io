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
assets/js/scope.js      Osciloscopio del hero (canvas): corrientes de n fases y vector espacial α–β
assets/js/ui.js         Comportamiento: tema, cabecera, menú móvil, scroll-spy, reveal, filtros, diálogo,
                        panel de skills, copiar, impresión, navegación exacta con content-visibility
assets/js/main.js       Arranque: comportamiento independiente → render por trozos → comportamiento dependiente
assets/fonts/           Inter y JetBrains Mono (variables, subconjunto latin, licencia OFL), autoalojadas
assets/img/             profile/ (foto 160/320/640), orgs/ (logos de organizaciones), tools/ (logos de software),
                        og-image.png (vista previa al compartir, 1200×630)
assets/icons/           favicon.svg + PNG (32, 180, 192, 512)
site.webmanifest, robots.txt, sitemap.xml
```

### Decisiones clave (no cambiarlas sin motivo)

- **Scripts clásicos con `defer`, no módulos ES**: los módulos fallan al abrir `index.html` desde disco (`file://`). Cada script es una IIFE que cuelga su API de `window.Site`. Orden: `content.js → core.js → render.js → scope.js → ui.js → main.js`.
- **El hero, el `<head>` y el JSON-LD son HTML estático** (nombre, titular, CTA, enlaces y las 4 estadísticas): primer pintado inmediato, sin saltos de layout (CLS ≈ 0) y vista previa correcta en LinkedIn/WhatsApp. **Si cambia el perfil, actualizar también `index.html`** (title, meta description, og:*, JSON-LD, hero).
- **Todo texto dinámico pasa por `Site.esc` o `Site.md`** (solo admite `**negrita**`). Las URLs pasan por `Site.safeUrl`.
- **Render por trozos** (`main.js`): se cede el hilo entre secciones; si la URL trae `#ancla` se renderiza todo de golpe.
- **`content-visibility: auto` en `.section`**: las secciones fuera de pantalla no se maquetan en la carga (Lighthouse móvil 89 → 97). La primera navegación interna añade `.cv-off` a `<html>` (`Site.ui.fullLayout`) para que los saltos aterricen exactos. Cualquier nueva forma de saltar a un ancla debe llamar a `fullLayout()` o pasar por un `<a href="#…">`.
- **Tema**: `data-theme="light|dark"` en `<html>`. Los colores se definen como variables en `tokens.css`; nunca colores fijos en componentes (excepción: el osciloscopio y las ilustraciones son siempre oscuros, usan `--scope-*` y `--phase-*`).
- **Diálogo nativo `<dialog>`** con enlaces profundos `#project-<id>`; foco devuelto al disparador al cerrar.

## Cómo añadir o cambiar contenido

Todo en `data/content.js` (comentado al principio del archivo):

- **Nuevo puesto**: añadir un objeto a `experience` (`id`, `role`, `org`, `logo`, `type`, `location`, `start`/`end` en `'YYYY-MM'` o `'present'`, `bullets`, `skills`).
- **Nuevo proyecto**: añadir a `projects` (`categories` debe usar ids de `projectCategories`; `glyph` elige la ilustración: `phasors` (con `phases`), `mpc`, `chip`, `blocks`, `torque`, `inverter`, `battery`, `spring`, `gear`, `pcb`). Se abre en `#project-<id>`.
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
  - R&D Engineer, L2EP, Arts et Métiers (ENSAM), Lille, mar.–sept. 2026: simulador Simulink de un banco de vibraciones de caja de engranajes (emulación de shunt RC con la PMSM de carga, −72 % de error de transmisión simulado), dos PCB de interfaz (medida de corriente y aislamiento PWM) para una dSPACE MicroLabBox II y, en paralelo, el banco de 5 fases con devanado abierto.
  - R&D Engineer, L2EP, AMVALOR, Lille, sept.–dic. 2025: banco de 5 fases con devanado abierto (FOC con mitigación de armónicos, MPC con vectores simples y virtuales) y máquina de 7 fases en estrella.
  - Research Intern (beca de colaboración del Ministerio de Educación), Grupo ACE-TI, UMA, oct. 2024–ago. 2025, con ENSAM Lille; tutor Mario Javier Durán Martínez.
  - Junior Engineer E-Powertrain, MART Formula Student, may. 2023–sept. 2024: modelo electrotérmico del acumulador en Simulink y CFD (ANSYS Fluent) de la refrigeración. **No decir "validated with CFD"**: los informes no cierran la comparación.
- **Publicación**: R. Sánchez-González et al., "Single and Multi-vector Model Predictive Control for Open-end-Winding Five-phase Electric Drives", IECON 2025 (primer autor), https://ieeexplore.ieee.org/document/11221191.
- **Proyectos** (10): paper IECON, TFM, 5 fases OeW, simulador de banco de engranajes, PCB de interfaz, firmware del banco de 9 fases, Electric Drive Simulator, TFG eléctrico (carga programable Q2A del banco de 9 fases), modelo de batería MART y TFG mecánico (diseño de banco de suspensiones).
  - El TFM simula un monoplaza con 4 motores de 9 fases y propone **MPC-ta**; los ensayos experimentales se hicieron en una bancada de **6 fases**, no en la de 9.
  - El TFG mecánico es de **2023** y solo llegó a fabricar algunas piezas: describirlo como diseño.
- **Formación** (UMA): Máster en Ingeniería Mecatrónica (sept. 2024–sept. 2025, 10/10 con matrícula) y Doble Grado en Ingeniería Eléctrica y Mecánica (2019–2024 según LinkedIn; la web antigua decía 2018), premio al mejor expediente de Eléctrica (mar. 2025), dos TFG con 9,5.
- **Idiomas**: español nativo, inglés profesional (Cambridge B2 First, 2025), francés limitado (DELF B2, 2018).
- **Certificaciones**: CSWP, CSWA y CSWA Additive (Dassault Systèmes), B2 First, DELF B2, "Learning AI Through Visualization" (Columbia). Omitido el PET de 2017 por estar superado por el B2 First.
- **Contacto público en la web**: email, teléfono, LinkedIn, GitHub, Málaga (España).

No inventes datos del perfil (fechas, cargos, notas, logros, cifras). Si falta información, pregúntala a Raúl o deja un `// TODO` en `data/content.js` (los arrays vacíos no se muestran en la web).

## Pendiente de confirmar con Raúl

Marcados con `TODO` en `data/content.js` (lista completa en `../fuentes/00_perfil/preguntas-pendientes.md`):

1. Línea de trabajo actual en ACE-TI (oct. 2026–actualidad).
2. Si el 10/10 con matrícula es la nota del TFM o la del máster completo (no aparece en la memoria).
3. Año de inicio del doble grado: 2018 o 2019.
4. Qué significa "SEW" en el simulador.
5. Situación actual y qué busca, para el titular y la llamada a la acción.
6. Fotos y resultados experimentales publicables (bancos de Lille y Málaga) y permiso de L2EP para usar figuras de los informes.
7. CV en PDF para `profile.cvPdf`.

Resueltos: idiomas, certificaciones, publicaciones, logos ACE-TI/ENSAM (ya usados), relación banco de 9 fases–TFG Q2A (es el mismo banco), detalles del TFM y de los TFG; y en la v2, título "Aerospace Engineer", `og:url`, `lang="es"`, texto duplicado, `uma.jpg` de 1,1 MB y falta de `og:image`.

## Ideas de evolución (a validar con Raúl)

- Selector de **idioma EN/ES**: la arquitectura lo permite duplicando `content.js` por idioma.
- Fotos y resultados experimentales en los modales de proyecto.
- Figuras propias (redibujadas) de los informes y del paper en los modales de proyecto.
- Dominio propio.

## Calidad y pruebas

Antes de publicar un cambio relevante:

1. Probar en local con `python -m http.server 8000` desde la raíz del repositorio (abrir `index.html` con doble clic también funciona, pero las fuentes autoalojadas no cargan en `file://` por CORS; es normal).
2. Revisar tema claro y oscuro, el ancho móvil (≤ 480 px) y la vista de impresión (Ctrl+P).
3. Consola sin errores; navegación por teclado (Tab desde "Skip to content"); `Esc` cierra el diálogo y el menú.
4. Referencia de la v2 (Lighthouse, servidor local): móvil 93–99 / 100 / 100 / 100 y escritorio 100 / 100 / 100 / 100 (rendimiento / accesibilidad / buenas prácticas / SEO); axe-core sin violaciones.

## Flujo de trabajo

1. Antes de empezar: `git pull` para partir de la última versión de `main`.
2. Prueba los cambios en local (ver "Calidad y pruebas").
3. Haz commits pequeños y descriptivos.
4. Hacer `git push` a `main` publica directamente en https://raulsang9.github.io/ (GitHub Pages; puede tardar uno o dos minutos). **Pide confirmación a Raúl antes de cada push.**
5. No añadas frameworks, gestores de paquetes ni pasos de build salvo que Raúl lo pida. La web debe seguir funcionando como archivos estáticos.
6. Este repositorio es público: no incluyas datos privados ni credenciales en ningún archivo, este incluido.
