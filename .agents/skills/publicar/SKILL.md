---
name: publicar
description: Publica en GitHub los cambios ya validados del portafolio usando el MCP de GitHub. Solo bajo invocación manual con /publicar.
disable-model-invocation: true
---
# Publicar cambios en GitHub

Repositorio: ZoharGarciaS/portafolio · Rama: main

## 1. Preparar la lista de archivos
- Si el usuario indica archivos, usa esos.
- Si no, propón los archivos creados o modificados en esta conversación.
- Si no hay ninguno, compara la carpeta local con el repositorio (get_file_contents) y propón solo los archivos nuevos o con un tamaño distinto.
- Excluye estos archivos y avisa al usuario:
  - Binarios (imágenes, PDF, fuentes): el usuario los sube a mano por la web.
  - Archivos que puedan contener secretos (.env, mcp.json, *.key).
- Revisa el contenido de los archivos de texto. Si aparece algo parecido a un token o una clave (ghp_, github_pat_, Bearer, API_KEY, password=), detente y avisa.

## 2. Confirmar con el usuario
Muestra:
- La lista de archivos, marcando cada uno como nuevo o modificado.
- Un mensaje de commit en español con Conventional Commits (feat:, fix:, docs:, style:, chore:), de 72 caracteres como máximo.
Pregunta: "¿Validaste estos cambios en el navegador? ¿Publico?"
No continúes sin un sí explícito.

## 3. Publicar
- Usa push_files con todos los archivos en un solo commit, con el contenido exacto de los archivos locales.
- Si push_files falla, explica el error y no intentes otra vía sin avisar.

## 4. Verificar
- Comprueba con get_file_contents que al menos un archivo publicado tiene el contenido nuevo.
- Termina con un resumen: commit creado, archivos publicados, archivos pendientes de subir a mano y un recordatorio de revisar el despliegue en Vercel.
