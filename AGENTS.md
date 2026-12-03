# Portafolio: instrucciones para el agente

## Proyecto
Portafolio profesional interactivo. Sitio estático: HTML + CSS + JavaScript, sin build, sin npm y sin frameworks.

## Estructura
- index.html
- css/styles.css
- js/main.js
- assets/ (imágenes, CV en PDF, iconos)

## Fuentes de verdad
- Qué construir: docs/SPEC.md
- Cómo se ve: docs/DESIGN.md
Si algo no está definido allí, pregunta antes de inventarlo.

## Reglas
- Contenido en español; código, clases e identificadores en inglés.
- HTML semántico y accesible (WCAG 2.2 AA): texto alternativo, contraste, foco visible, navegación por teclado, prefers-reduced-motion.
- Diseño mobile-first, responsive de 360 px a 1440 px.
- CSS con variables en :root para los tokens de docs/DESIGN.md. Sin librerías externas ni CDN sin mi aprobación.
- No inventes datos personales: usa [PENDIENTE: descripción].
- Cambios acotados: modifica solo lo pedido y no reescribas archivos completos sin avisar.
- Terminal: pide mi aprobación antes de ejecutar comandos. Excepción: puedes usar `python -m http.server` para probar el sitio.
- Al terminar, detén cualquier proceso que hayas iniciado y comprueba que se detuvo.

## Definición de hecho
- Funciona al abrir index.html directamente en el navegador.
- Sin errores en la consola.
- Cumple los criterios de aceptación de docs/SPEC.md.
- Al terminar, resume los cambios y dime cómo validarlos.
