# DECISIONES.md — MyTinerary frontend

## Decisiones

- **Licencia MIT (permisiva)**: elegida por el autor para todo el proyecto; permite usar, copiar y modificar el código manteniendo el aviso de copyright.
- **TypeScript estricto (6.0.3)**: se fija `~6.0.3` porque TypeScript 7 aún no es compatible con `typescript-eslint` (peer `<6.1.0`). Todo `src/` es `.ts`/`.tsx`, `vite.config.ts` incluido; `eslint.config.js` queda en JS. El typecheck (`tsc --noEmit`) corre antes de `vite build` y en CI, porque Vite solo transpila sin chequear tipos.
- **Tipos propios de la API**: `src/types/api.ts` describe entidades y respuestas; el store y los thunks se tiparon con `RootState`/`AppDispatch` y hooks `useAppDispatch`/`useAppSelector`. No se creó un paquete compartido con el backend para mantenerlo liviano.
- **Rewrite de SPA en `vercel.json`**: todas las rutas se sirven con `index.html` para que los enlaces directos y las recargas funcionen en Vercel.
- **Sin SweetAlert2**: los errores y mensajes de éxito se muestran dentro del formulario con `role="alert"`/`role="status"`. Reduce el bundle y evita inyectar HTML crudo.
- **Rutas lazy con React.lazy + Suspense**: cada página es un chunk separado; el layout maneja el estado de carga.
- **Tailwind 4 con `@tailwindcss/vite`**: se eliminaron `tailwind.config.js`, `postcss.config.js` y autoprefixer; el import es `@import "tailwindcss";`.
- **ESLint 10 con configuración plana**: se quitó `eslint-plugin-react` porque aún no soporta ESLint 10; quedan `@eslint/js`, `typescript-eslint`, hooks y refresh. Las reglas type-aware se dejan para una pasada posterior.
- **Tema claro sobre fondos ilustrados**: tarjetas y títulos usan fondos blancos/oscuros semitransparentes para asegurar contraste legible.
- **Sesión con JWT en `localStorage`**: el reducer restaura `isAuthenticated` al validar el token guardado y borra el token si la validación falla o al cerrar sesión. El token del backend dura 24 h y se renueva con `/auth/token`.
- **Búsqueda con debounce**: 300 ms entre teclas y `encodeURIComponent` en la consulta.
- **Países desde restcountries.com**: si la API externa falla, el campo País cambia a texto libre para no bloquear el registro.
- **Pruebas con Vitest + Testing Library + jsdom**: 27 pruebas (formateadores, reducers, Carousel, NavBar, SignIn, SignUp). Se mockea `axios` con `vi.mock`; no se agregó `@testing-library/user-event` para mantener dependencias mínimas.
- **CI**: GitHub Actions con Node 22 ejecuta `npm ci`, `npm run typecheck`, `npm run lint`, `npm test` y `npm run build`.

## Lecciones

- Redux Toolkit 2 rechaza `addCase` con creadores de acción comunes sin `.type`; el estado de carga de ciudades se maneja con `pending`/`fulfilled` del thunk.
- Cargar rutas lazy cambia los tiempos de `networkidle`: en pruebas de navegador conviene esperar por elementos visibles, no por tiempo fijo.
- El backend restringe CORS a `CORS_ORIGINS`; para probar el build localmente usar el puerto 5173 o agregar el origen a la variable de entorno. Durante un deploy de Render puede haber un instante sin cabeceras CORS (reinicio); conviene reintentar.
- El bundle creció con React 19 y React Router 7; quitar SweetAlert2 y separar páginas por ruta compensó parte del aumento (111,55 kB → 131,69 kB gzip en el JS principal, más chunks pequeños).
- Con `verbatimModuleSyntax` los tipos deben importarse con `import type`; los thunks de RTK tipados devuelven payloads estrictos si se usa `.unwrap()` en los componentes.

## Pendientes y dudas

- El token vive en `localStorage` (expuesto ante XSS); a futuro evaluar cookie `httpOnly` con el backend (requiere CORS con credenciales y protección CSRF).
- El registro depende de `restcountries.com` para la lista de países; se podría servir desde la API propia o incluir una lista local.
- Faltan pruebas end-to-end automatizadas (Playwright) y de integración real del frontend contra la API.
- Evaluar reglas type-aware de `typescript-eslint` cuando el proyecto crezca.
- Las imágenes de ciudades e itinerarios se sirven desde hosts externos (`i.im.ge`, etc.); conviene revisar si siguen disponibles y su peso.
