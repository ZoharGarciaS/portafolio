# DESIGN — Dirección C: "De idea a flujo"

> Fuente de verdad de **cómo se ve** el sitio. El **qué** está en `docs/SPEC.md`.
> Si algo visual no está definido aquí, pregunta antes de inventarlo.

## 1. Concepto

Todo el sitio es un **diagrama de flujo**: seis nodos conectados por una línea azul que se dibuja al hacer scroll, desde *Tu idea* hasta *Resultado* (contacto).
Representa el método de Zohar: entender primero, después construir la solución.

**Inspiración (sin copiar):** la cuadrícula negra y los titulares monoespaciados de AWS Builder Center, la sobriedad de GitHub y la sensación de herramienta de VS Code.
**Prohibido:** reutilizar formas, colores, logotipos o patrones de AWS o de cualquier otra marca.

## 2. Color

Fondo negro con una sola familia de azules. Sin gradientes de relleno.

```css
:root {
  --color-bg:          #05070A; /* fondo */
  --color-surface:     #0B1118; /* superficies elevadas (menú móvil, bloques) */
  --color-line:        #1C2A3A; /* líneas finas de la cuadrícula (decorativas) */
  --color-line-strong: #2A3D55; /* bordes de nodos inactivos (decorativos) */
  --color-text:        #E8EEF5; /* texto principal: 17.3:1 sobre bg */
  --color-text-muted:  #8A9BB0; /* texto secundario: 7.1:1 sobre bg */
  --color-blue-500:    #2F7BFF; /* línea del flujo, nodos activos, detalles: 5.2:1 sobre bg */
  --color-blue-400:    #5B9BFF; /* fondo del botón principal; enlaces en hover: 7.3:1 */
  --color-blue-300:    #8DB8FF; /* enlaces en texto: 10:1 */
  --color-blue-900:    #0A2A66; /* relleno de nodos y símbolos */
}
```

**Reglas de contraste (verificadas):**
- Botón principal: fondo `--color-blue-400` con texto `--color-bg` (7.3:1).
- **Nunca** texto blanco sobre `--color-blue-500` (3.9:1, no cumple AA).
- Texto azul sobre el fondo: usar `--color-blue-300` o `--color-blue-400`.

## 3. Tipografía

Familia IBM Plex (licencia OFL), **alojada en `assets/fonts/`** (sin CDN). Formato `woff2`, `font-display: swap`.

| Rol | Fuente | Pesos |
|---|---|---|
| Titulares, etiquetas de nodo, navegación, botones | IBM Plex Mono | 400, 600 |
| Texto de lectura | IBM Plex Sans | 400, 600 |

```css
:root {
  --font-mono: "IBM Plex Mono", ui-monospace, "Cascadia Code", Consolas, monospace;
  --font-sans: "IBM Plex Sans", system-ui, "Segoe UI", sans-serif;

  --text-xs:   0.8125rem;                        /* 13 px: etiquetas */
  --text-sm:   0.9375rem;                        /* 15 px */
  --text-base: 1.0625rem;                        /* 17 px: lectura */
  --text-lg:   clamp(1.25rem, 1rem + 1vw, 1.5rem);
  --text-xl:   clamp(1.75rem, 1.2rem + 2.2vw, 2.75rem);   /* h2 */
  --text-hero: clamp(2.5rem, 1.4rem + 5vw, 5rem);         /* h1 */

  --leading-tight: 1.1;
  --leading-body:  1.6;
}
```

- Titular del hero en Plex Mono 400, interlineado ajustado, máximo ~16 caracteres por línea en escritorio.
- Texto de lectura con ancho máximo de 65 caracteres.
- Sin palabras sueltas resaltadas en otro color dentro de los titulares, sin MAYÚSCULAS en bloques largos.

## 4. Espaciado y cuadrícula

```css
:root {
  --space-1: 0.25rem; --space-2: 0.5rem; --space-3: 1rem;  --space-4: 1.5rem;
  --space-5: 2rem;    --space-6: 3rem;   --space-7: 4.5rem; --space-8: 7rem;
  --container: 80rem;   /* 1280 px */
  --gutter: clamp(1rem, 4vw, 3rem);
  --radius: 0;          /* esquinas rectas en todo el sitio */
}
```

- Cuadrícula de 12 columnas en escritorio y 4 en móvil.
- **Líneas finas visibles** (`1px solid var(--color-line)`) que marcan los márgenes del contenedor y separan las secciones, como un lienzo técnico.
- La **línea del flujo** recorre el lado izquierdo (columna 1) en escritorio y el borde izquierdo en móvil.

## 5. Elementos del flujo

**Nodo** (inicio de cada sección):
- Cuadrado de 14 px con borde de 1 px `--color-line-strong`; al entrar en pantalla se rellena con `--color-blue-500`.
- Etiqueta al lado en Plex Mono `--text-xs`: `01 / Tu idea`. La numeración se justifica porque es una secuencia real.

**Conector:**
- Línea vertical SVG de 2 px en `--color-blue-500` entre nodos.
- Se dibuja con `stroke-dashoffset` cuando la sección entra en pantalla (`IntersectionObserver`). Duración ~800 ms, `ease-out`.
- Con `prefers-reduced-motion: reduce`, las líneas aparecen dibujadas desde el inicio, sin animación.

**Símbolos de servicio** (SVG propios, 48 × 48, construidos con cuadrados, círculos y líneas; relleno `--color-blue-900`, trazo `--color-blue-500`):
- Sitios web → ventana (rectángulo con barra superior).
- Automatización → bucle (dos flechas en ciclo).
- Flujos de trabajo → tres nodos unidos por líneas.
- Charlas → tres ondas concéntricas.

## 6. Componentes

- **Botón principal:** fondo `--color-blue-400`, texto `--color-bg`, Plex Mono 600, padding `0.875rem 1.25rem`, esquinas rectas, flecha `→` al final. Hover: la flecha se desplaza 4 px.
- **Botón secundario:** transparente, borde 1 px `--color-blue-400`, texto `--color-text`.
- **Enlace en texto:** `--color-blue-300`, subrayado de 1 px con `text-underline-offset: 3px`.
- **Etiquetas** (Laboratorio): Plex Mono `--text-xs`, borde 1 px `--color-line-strong`, sin relleno.
- **Foco:** `outline: 2px solid var(--color-blue-300); outline-offset: 3px` en todos los elementos interactivos.

## 7. Movimiento

- **Un solo momento principal:** en el hero, el nodo 01 se enciende y la línea empieza a bajar.
- El resto del movimiento responde a acciones del usuario: el scroll dibuja conectores, el hover desplaza flechas.
- Sin parallax, sin efectos 3D, sin cursores personalizados.
- Todo respeta `prefers-reduced-motion`.

## 8. Imágenes

- Formatos `webp` o `avif`, con `width`, `height`, `alt` y `loading="lazy"` (salvo la primera imagen visible).
- Las capturas del Laboratorio se enmarcan con borde de 1 px `--color-line-strong`, sin sombras.

## 9. Qué evitar

- Gradientes de relleno, sombras difusas, glassmorphism.
- Filas de tres tarjetas idénticas.
- Emojis como iconos.
- Textos genéricos ("soluciones innovadoras", "llevamos tu negocio al siguiente nivel").
- Cualquier elemento que recuerde a la identidad visual de AWS.
