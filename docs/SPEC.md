# SPEC — Portafolio de Zohar García

> Fuente de verdad de **qué** se construye. El **cómo se ve** está en `docs/DESIGN.md`.
> Lo marcado como `[PENDIENTE: …]` no se inventa: se deja visible hasta que Zohar lo confirme.

## 1. Objetivo

- **Objetivo principal:** conseguir clientes freelance.
- **Públicos:** empresas y clientes, comunidad tech e instituciones.
- **Acción principal:** que el visitante **escriba a Zohar** (contacto visible al inicio y al final).
- **Tono:** cercano, claro y sin tecnicismos innecesarios. Habla de lo que el cliente necesita antes que de la tecnología.

## 2. Identidad

- **Nombre visible:** Zohar García
- **Ubicación:** Managua, Nicaragua
- **Frase principal (ES):** Webs y automatizaciones para negocios que quieren ir más allá.
- **Frase principal (EN):** `[PENDIENTE: revisar traducción]` Websites and automations for businesses ready to go further.
- **Diferencia:** primero entiende la esencia de lo que el cliente quiere; después propone una solución concreta.

## 3. Idiomas y estructura de archivos

- Español por defecto en `/index.html`; inglés en `/en/index.html`.
- Selector ES/EN visible en el encabezado; enlaza a la página equivalente.
- Cada página declara `lang`, `<link rel="alternate" hreflang>` hacia la otra versión y su propio `<title>` y `<meta name="description">`.
- CSS y JS compartidos: `css/styles.css`, `js/main.js`.

## 4. Estructura: un recorrido de 6 nodos ("De idea a flujo")

El sitio es un único recorrido vertical. Cada sección es un **nodo** del flujo, conectado al siguiente por una línea.

| # | Nodo | Sección | id |
|---|---|---|---|
| 01 | Tu idea | Inicio (hero) | `#inicio` |
| 02 | Qué construyo | Servicios | `#servicios` |
| 03 | Cómo trabajo | Proceso | `#proceso` |
| 04 | Laboratorio | Proyectos y demos | `#laboratorio` |
| 05 | Trayectoria | Charlas, docencia y certificaciones | `#trayectoria` |
| 06 | Resultado | Contacto | `#contacto` |

Además: encabezado fijo y pie de página.

---

## 5. Secciones y criterios de aceptación

### 5.0 Encabezado

**Contenido:** nombre "Zohar García" (enlace a `#inicio`), navegación a los 6 nodos, selector ES/EN, botón "Escríbeme" (enlaza a `#contacto`).

**Criterios de aceptación:**
- [ ] En móvil (< 768 px) la navegación se pliega en un botón de menú accesible (`aria-expanded`, cierra con Esc).
- [ ] El botón "Escríbeme" es visible en todos los tamaños.
- [ ] Indica la sección activa al hacer scroll.

### 5.1 Nodo 01 — Tu idea (hero)

**Contenido:**
- Etiqueta: `01 / Tu idea`
- Titular: **Webs y automatizaciones para negocios que quieren ir más allá.**
- Texto: "Escucho lo que tu negocio necesita y lo convierto en una solución concreta: un sitio web que comunica o un proceso que trabaja solo."
- Botón principal: "Escríbeme" → `#contacto`
- Botón secundario: "Ver cómo trabajo" → `#proceso`
- Dato: "Managua, Nicaragua · Disponible para proyectos"

**Criterios de aceptación:**
- [ ] El titular es el único `<h1>` de la página.
- [ ] El momento animado principal (el inicio del flujo) ocurre aquí y respeta `prefers-reduced-motion`.
- [ ] Se entiende qué ofrece Zohar sin hacer scroll en 360 × 640 px.

### 5.2 Nodo 02 — Qué construyo (servicios)

**Contenido:** 3 servicios + 1 línea sobre charlas.

1. **Sitios web** — "Sitios claros, rápidos y fáciles de usar, que explican lo que haces y convierten visitas en contactos."
2. **Automatización** — "Tareas repetitivas que dejan de hacerse a mano: formularios, avisos, reportes e integraciones entre herramientas."
3. **Flujos de trabajo** — "Procesos de punta a punta que conectan a tu equipo y tus herramientas para que el trabajo avance solo."
- Línea final: "También doy charlas y talleres sobre tecnología." → enlaza a `#trayectoria`.

**Criterios de aceptación:**
- [ ] Cada servicio tiene su símbolo geométrico propio (ver DESIGN.md) con `aria-hidden="true"`.
- [ ] No se usa una fila de tres tarjetas idénticas: la composición sigue el flujo.
- [ ] Sin precios.

### 5.3 Nodo 03 — Cómo trabajo (proceso)

**Contenido:** 4 pasos en secuencia.

1. **Escucho** — "Entiendo tu negocio, tu cliente y lo que de verdad necesitas."
2. **Propongo** — "Te presento una solución concreta antes de escribir una línea de código."
3. **Construyo** — "Desarrollo por etapas y te muestro avances que puedes probar."
4. **Acompaño** — "Publico, explico cómo usarlo y sigo disponible para mejorarlo."

**Criterios de aceptación:**
- [ ] Los pasos se marcan como lista ordenada (`<ol>`).
- [ ] La línea del flujo conecta visualmente los 4 pasos.

### 5.4 Nodo 04 — Laboratorio

**Contenido:** introducción + 3 entradas, presentadas como **proyectos y demos**, no como trabajos para clientes.

- Intro: "Proyectos en los que he participado y experimentos que construyo para aprender y probar ideas."

1. **VitalSense** — Inspirómetro incentivo digital de bajo costo, desarrollado por el Equipo Jaguar (UNAN-Managua). Prototipo educativo con ESP32, sensor de presión, pantalla OLED y monitor web.
   - Enlace: https://vitalsense-three.vercel.app/
   - Etiquetas: ESP32 · Hardware · Web · Salud
   - Rol de Zohar: Mentora
   - Aviso visible: "Prototipo educativo; no es un dispositivo clínico validado."
2. **YIRA** — Plataforma inteligente de monitoreo y asistencia para astronautas, basada en IA, IoT y gemelos digitales. Desarrollada para el NASA Space Apps Challenge 2026.
   - Enlace: https://yira-beta.vercel.app/
   - Etiquetas: AI · IoT · Digital Twins · HealthTech · SpaceTech · Python
   - Rol de Zohar: Hardware & IoT Lead
3. **Este sitio** — Portafolio construido con Vibe Coding: especificación, Skills, MCP y validación humana con Grok Build.
   - Enlace al repositorio: https://github.com/ZoharGarciaS/portafolio
   - Etiquetas: HTML · CSS · JavaScript · IA

**Criterios de aceptación:**
- [ ] Cada entrada muestra nombre, descripción, etiquetas y enlace.
- [ ] Los enlaces externos abren en pestaña nueva con `rel="noopener noreferrer"`, muestran el icono ↗ (`aria-hidden="true"`) y el texto solo para lectores de pantalla "(abre en una pestaña nueva)".
- [ ] Las imágenes, si se usan, tienen texto alternativo y dimensiones declaradas.

### 5.5 Nodo 05 — Trayectoria

**Contenido:**

*Comunidad y docencia*
- **AWS Student Builder Group Leader** — UNAN-Managua
- **CS50 Harvard–Nicaragua** — Staff
- **Talleres de microcontroladores** — Facilitadora/Mentor
- **Speaker, WordCamp Managua 2026** — De página web a plataforma inteligente: WordPress conectado con IA y automatización

*Formación y certificaciones*
- **CS50x** — Harvard University, 2024. Enlace de verificación: https://cs50.harvard.edu/certificates/4b2c29c2-92d4-447b-a47e-679cc1b29f9a
- **Desafío Ladder: Iniciación a la Automatización Industrial** — IngeLearn, febrero 2025 (aprobado).
- **Masterclass 4.0 y Bootcamp 4.0** — IngeLearn, 2025. Python, inteligencia artificial y ciberseguridad aplicados a la industria.
- **Digital Industry Skill Competition, BRICS+ Future Skills Challenge 2025** — participación en representación de UNAN-Managua.

**Criterios de aceptación:**
- [ ] Los certificados de participación se describen como "participación", no como logros distintos.
- [ ] Solo CS50x enlaza a una verificación externa.
- [ ] No se publican PDFs ni imágenes de certificados.

### 5.6 Nodo 06 — Resultado (contacto)

**Contenido:**
- Titular: "¿Tienes una idea? Empecemos por entenderla."
- Texto: "Cuéntame qué necesitas y te respondo con una propuesta clara."
- Botón principal: "Escríbeme" (correo).
- Enlaces: LinkedIn (https://www.linkedin.com/in/zohargarcia) y GitHub (https://github.com/ZoharGarciaS).

**Criterios de aceptación:**
- [ ] El correo (`garciabrisa2007@gmail.com`) **no aparece en texto plano en el HTML**: el enlace `mailto:` se arma con JavaScript. Sin JavaScript, se muestra el texto "Escríbeme por LinkedIn".
- [ ] Sin formulario en la versión 1.

### 5.7 Pie de página

- "© 2026 Zohar García · Managua, Nicaragua"
- Línea: "Construido con Vibe Coding" → enlace al repositorio.
- Enlaces a LinkedIn y GitHub.

---

## 6. Requisitos generales (aplican a todo el sitio)

- **Sin build:** HTML + CSS + JS estático; funciona abriendo `index.html` directamente.
- **Sin dependencias externas en tiempo de ejecución:** tipografías alojadas en `assets/fonts/`; sin CDN.
- **Accesibilidad (WCAG 2.2 AA):** contraste ≥ 4.5:1 en texto, foco visible, navegación completa por teclado, enlace "Saltar al contenido", `prefers-reduced-motion`.
- **Responsive:** de 360 px a 1440 px, sin scroll horizontal.
- **SEO:** `title` y `description` por idioma, Open Graph (`og:title`, `og:description`, `og:image`), `hreflang`, encabezados en orden.
- **Rendimiento:** Lighthouse (Chrome DevTools) ≥ 90 en Performance, Accessibility, Best Practices y SEO, en ambas versiones.
- **Calidad:** cero errores en la consola.

## 7. Fuera de alcance (versión 1)

CV descargable · precios · testimonios · blog · formulario de contacto · animaciones 3D/WebGL.

## 8. Orden de construcción sugerido

1. Base: estructura HTML de los 6 nodos, tokens CSS, tipografías, encabezado y pie.
2. Nodo 01 (hero) con la animación del flujo.
3. Nodos 02 y 03.
4. Nodo 04 (Laboratorio).
5. Nodos 05 y 06.
6. Versión en inglés (`/en/`).
7. Revisión completa (accesibilidad, rendimiento, SEO) y publicación.
