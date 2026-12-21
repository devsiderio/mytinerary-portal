# AGENTS.md — MyTinerary frontend

Guía para agentes y colaboradores que trabajen en este repositorio. Leer también `README.md` y `DECISIONES.md`.

## Comandos

- `npm run dev`: servidor de desarrollo (requiere `.env` con `VITE_URL_BACK`).
- `npm run typecheck`: `tsc --noEmit` (obligatorio antes de cerrar).
- `npm run lint`: ESLint 10 + typescript-eslint; debe quedar en 0 errores y 0 avisos.
- `npm test`: Vitest (unitarias y componentes con jsdom; solo `src/**/*.test.{ts,tsx}`).
- `npm run test:e2e`: build con API local y Playwright + axe (escritorio y móvil, API mockeada con `page.route`). Requiere `npx playwright install chromium` una vez.
- `npm run build`: `tsc --noEmit && vite build`; Vite por sí solo no chequea tipos.
- Antes de cerrar un cambio: typecheck, lint, tests, build y `test:e2e` en verde.

## Reglas del proyecto

- TypeScript 6.0.3 estricto con React 19 + Vite 8 + Tailwind 4 + Redux Toolkit 2 + React Router 7; ESM y sin archivos `.js`/`.jsx` en `src/`.
- Usar `import type` para tipos (por `verbatimModuleSyntax`), `useAppDispatch`/`useAppSelector` de `store/hooks.ts` y los tipos de `src/types/`.
- No usar `any`, `@ts-ignore` ni desactivar `strict`. `tsconfig.json` no es `nodenext`; los imports no llevan extensión.
- `eslint.config.js` queda en JS (no convertir a TS). `typescript-eslint` se usa con reglas recomendadas sin chequeo type-aware.
- Los textos de la interfaz están en inglés; comentarios y documentación en español.
- Diseño: usar los tokens y clases de `src/index.css` (`bg-paper`, `text-ink`, `text-ink-muted`, `border-line`, `text-accent`, `text-teal`, `.btn`, `.card`, `.field-input`, `.page-container`); no reintroducir gradientes, glassmorphism, emojis ni SVGs decorativos de fondo. La tipografía de títulos es `font-display` (Fraunces variable).
- Lista de países: usar `COUNTRIES` de `src/data/countries.ts`; no hacer pedidos de red para países.
- Estados async: mostrar carga (`role="status"`), vacío, error (`role="alert"`) y botón "Try again"; los reducers guardan el mensaje en `*Error`/`error`.
- Accesibilidad WCAG 2.2 AA como requisito: controles interactivos como `button`/`a` (nunca `span`/`svg` con `onClick`), etiquetas asociadas, foco visible, contraste suficiente y `aria-expanded`/`aria-controls` en paneles desplegables.
- No agregar dependencias pesadas de UI si se resuelve con HTML/React; si se agrega una dependencia, justificar licencia libre, tamaño y mantenimiento.
- Las rutas nuevas van como lazy en `src/router.tsx`; el layout y el `Suspense` ya están en `MainLayout`.
- Las acciones async van en `src/store/actions` con `createAsyncThunk`; los componentes usan `.unwrap()` y manejan el error explícitamente.
- Nunca exponer tokens o datos sensibles en logs; no usar `console.log`.
- Pruebas de componentes: `// @vitest-environment jsdom`, `@testing-library/jest-dom/vitest`, mockear `axios` y usar `renderWithProviders` de `src/test-utils.tsx`.
- Si se cambia una decisión o un comportamiento visible, actualizar `README.md` y `DECISIONES.md`.
- No crear commits, push ni deploy sin pedido explícito del usuario.
