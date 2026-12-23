# Ruleta de Clase

Aplicación web de una sola página para sortear grupos o individuos y cronometrar los turnos de exposición, con estética neobrutalista.

## Uso sin conexión

La página funciona sin conexión a Internet: todos los recursos (fuentes y Hoja de estilos) están incluidos en el repositorio.

- Abre `index.html` directamente en el navegador (doble clic), o
- sirve la carpeta con cualquier servidor estático, por ejemplo `python3 -m http.server`.

No se realiza ninguna petición a dominios externos.

## Estructura

| Ruta | Contenido |
| --- | --- |
| `index.html` | Marcado, estilos propios y lógica de la aplicación |
| `css/tailwind.css` | CSS de Tailwind compilado (antes se cargaba desde `cdn.tailwindcss.com`) |
| `fonts/` | Fuentes locales en formato WOFF2 y sus licencias |
| `src/input.css` | Entrada de Tailwind para regenerar el CSS |
| `tailwind.config.js` | Configuración de Tailwind (tema, colores, animaciones) |

## Regenerar el CSS

Tras cambiar clases de Tailwind en `index.html`, recompila el CSS:

```bash
npm install
npm run build:css
```

## Fuentes

- **Bebas Neue** — Copyright © 2010 Dharma Type.
- **Poppins** — Copyright 2020 The Poppins Project Authors.

Ambas se distribuyen bajo la SIL Open Font License 1.1; el texto de la licencia está en `fonts/OFL-BebasNeue.txt` y `fonts/OFL-Poppins.txt`.

## Licencia

GNU General Public License v3.0. Consulta `LICENSE`.
