# Plan de escalada

Planificador de entrenamiento de escalada (boulder y deportiva) basado en evidencia. Crea perfiles, genera un plan semanal y mesociclos de 16 semanas, adapta las sesiones a lesiones y lleva un registro de carga (sRPE) y dolor.

## Archivos
- `index.html`: la app completa (HTML, CSS y JS en un solo archivo, sin build).
- `docs/diseno-app.md`: especificación de diseño (reglas de la app).
- `docs/evidencia.md`: síntesis de la evidencia usada.

## Publicar
- **GitHub Pages:** Settings → Pages → Deploy from a branch → `main` / root.
- **Vercel:** Add New → Project → importar este repo → Framework "Other" → Deploy. Cada push a `main` se publica solo; cada pull request tiene URL de vista previa.

## Datos
Fuera de Claude, los perfiles y registros se guardan en el navegador de cada persona (localStorage). Usa "Copiar JSON" como respaldo.

## Actualizar
1. Cambiar primero la regla en `docs/diseno-app.md`.
2. Implementarla en `index.html`.
3. Abrir un pull request, probar la vista previa y fusionar.
