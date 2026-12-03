# Aprendizajes

- 2026-12-01: El agente afirmó tener reglas de usuario, pero Customize → Rules estaba vacío. Lección: validar en la interfaz lo que el agente dice de sí mismo.
- 2026-12-03: Con nodos más bajos que la ventana, el scroll termina antes de que los últimos lleguen al encabezado y la sección activa no cambia. Hace falta altura mínima en cada nodo y una línea de lectura por debajo del encabezado.
- 2026-12-03: El agente afirmó haber detenido el servidor local, pero seguía activo (PID 2508). Lección: pedir comprobación explícita de lo que dice haber hecho. Se añadió una regla en AGENTS.md.
- 2026-12-03: En 360×640 el hero solo cabe entero si el párrafo baja a `--text-sm` y el relleno del nodo a `--space-3`. Con `--text-base` el dato de ubicación quedaba cortado.
