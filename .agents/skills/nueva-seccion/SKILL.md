name: nueva-seccion
description: Construye o modifica una sección del portafolio según docs/SPEC.md y docs/DESIGN.md. Uso manual: /nueva-seccion <sección>.
disable-model-invocation: true
---
# Nueva sección

Entrada: la sección indicada (ej.: "base", "01", "02").

1. Lee solo lo necesario: de docs/SPEC.md, la sección pedida y §6; de docs/DESIGN.md, los apartados que apliquen.
2. Plan de máximo 6 líneas: archivos que vas a tocar y criterios de aceptación. Espera mi "ok".
3. Implementa solo esa sección. No cambies otras secciones ni textos ya aprobados. Usa los tokens CSS de DESIGN.md. No inventes contenido y conserva los [PENDIENTE].
4. Revisa los criterios de aceptación y marca 
5. Responde en máximo 10 líneas: qué cambió, la lista de criterios, cómo validarlo en el navegador y un mensaje de commit sugerido.
6. Añade una línea a docs/LEARNING.md solo si hubo un error o un aprendizaje relevante.
