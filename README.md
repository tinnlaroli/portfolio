# tinnlaroli — portafolio personal

Portafolio personal de Martín Lara, creado con Angular y disponible en español, inglés y francés.

## Desarrollo local

```bash
npm ci
npm start
```

La aplicación estará disponible en `http://localhost:4200/`.

## Validación de producción

```bash
npm run build
```

## Publicación

El workflow de GitHub Actions en `.github/workflows/deploy.yml` compila y publica el sitio en GitHub Pages al actualizar `main`. El dominio personalizado se sirve desde `tinnlaroli.dev`; sus DNS deben apuntar a GitHub Pages y configurarse en los ajustes de Pages del repositorio.

El portafolio contiene únicamente información y proyectos seleccionados para publicación. No subir notas privadas de Obsidian ni material confidencial.
