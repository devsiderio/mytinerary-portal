# AGENTS.md — MyTinerary frontend

Guía para agentes y colaboradores que trabajen en este repositorio. Leer también `README.md` y `DECISIONES.md`.

## Comandos

- `npm run dev`: servidor de desarrollo (requiere `.env` con `VITE_URL_BACK`).
- `npm run lint`: ESLint 10 con configuración plana; debe quedar en 0 errores y 0 avisos.
- `npm test`: Vitest (pruebas unitarias).
- `npm run build`: build de producción en `dist/`.
- Antes de cerrar un cambio: lint, tests y build en verde.

## Reglas del proyecto

- React 19 + Vite 8 + Tailwind 4 + Redux Toolkit 2 + React Router 7; JavaScript sin TypeScript, ESM.
- Los textos de la interfaz están en inglés; comentarios y documentación en español.
- Accesibilidad WCAG 2.2 AA como requisito: controles interactivos como `button`/`a` (nunca `span`/`svg` con `onClick`), etiquetas asociadas, foco visible, contraste suficiente y `aria-expanded`/`aria-controls` en paneles desplegables.
- No agregar dependencias pesadas de UI si se resuelve con HTML/React; si se agrega una dependencia, justificar licencia libre, tamaño y mantenimiento.
- Las rutas nuevas van como lazy en `src/router.jsx`; el layout y el `Suspense` ya están en `MainLayout`.
- Las acciones async van en `src/store/actions` con `createAsyncThunk`; los reducers no deben mutar el estado por fuera de la API de Redux Toolkit.
- Nunca exponer tokens o datos sensibles en logs; los errores de red se manejan en la acción o el componente, sin `console.log`.
- Si se cambia una decisión o un comportamiento visible, actualizar `README.md` y `DECISIONES.md`.
- No crear commits, push ni deploy sin pedido explícito del usuario.
