# Droppable Photo Gallery (`src/assets/gallery/`)

Drop any `.jpg`, `.jpeg`, `.png`, or `.webp` bakery photos directly into this folder and rebuild the site (`npm run build`).

- Astro automatically discovers all images via `import.meta.glob()` and optimizes them at build time using `<Image />`.
- Filenames are automatically formatted into clean captions (for example, `sicilian-cannoli-tray.jpg` becomes `"Sicilian Cannoli Tray"`).
- When this folder contains no images, the Photo Gallery section automatically displays graceful bakery placeholder cards.
