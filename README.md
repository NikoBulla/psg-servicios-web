# PSG Servicios SpA — Sitio Informativo

Landing informativa estática para **PSG Servicios SpA** (RUT 77.173.928-8, La Florida, RM).

## Estructura
- `public/index.html`: estructura, logo SVG corporativo, servicios (incluye aseo industrial) y slots reservados para galería.
- `public/styles.css`: estilos responsivos.
- `public/main.js`: año dinámico y respaldo visual para slots de imágenes.
- `public/assets/flota/`: carpeta donde subir `hero-flota.webp`, `galeria-1.webp`, `galeria-2.webp` y `galeria-3.webp`.

## Despliegue en Firebase Hosting
```bash
firebase login
firebase init hosting
firebase deploy --only hosting
```