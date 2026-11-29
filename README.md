# Bryan Domínguez — portafolio web

Sitio de tres páginas hecho con React y Vite.

| Página | Archivo | Contenido |
| --- | --- | --- |
| Inicio | `index.html` | Presentación, proyectos, redes y contacto |
| Media kit | `media-kit.html` | Información para marcas y formulario de campaña |
| Speaker | `speaker.html` | Temas, formatos y formulario de invitación |

## Uso

```bash
npm install
npm run dev      # desarrollo
npm run build    # genera dist/, listo para cualquier hosting estático
npm run preview  # revisar el resultado de build
```

## Dónde editar

- **Redes, seguidores, WhatsApp y correo:** `src/data/site.js`. Si WhatsApp y correo están vacíos, el contacto va por Instagram.
- **Textos, temas y formatos:** `src/pages/`.
- **Colores y tipografías:** variables al inicio de `src/index.css`.
- **Fotos:** `src/assets/img/` (WebP). Las originales se guardan en `src/assets/fotos/`, que no se sube al repositorio.

Los formularios no usan servidor: arman el mensaje y abren el canal de contacto.
