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
- **Identidad visual editorial de viaje**: se reemplazaron los fondos SVG degradados y el vidrio esmerilado por papel cálido (#FAF6EF), tinta (#1C1917), acento terracota (#9A3412) y teal (#0F5C56), con Fraunces variable autoalojada para títulos y sans del sistema para el texto. Los colores y radios viven como tokens semánticos en `@theme` de Tailwind 4; `index.css` concentra las clases de componentes (`.btn`, `.card`, `.field-input`, `.page-container`). Las tarjetas usan borde sutil y una sola sombra, sin animaciones decorativas; el botón "Back to top" respeta `prefers-reduced-motion`.
- **Sesión con JWT en `localStorage`**: el reducer restaura `isAuthenticated` al validar el token guardado y borra el token si la validación falla o al cerrar sesión. El token del backend dura 24 h y se renueva con `/auth/token`. Pasar a cookie `httpOnly` queda para un PR coordinado con el backend.
- **Búsqueda con debounce**: 300 ms entre teclas y `encodeURIComponent` en la consulta.
- **Países locales sin red**: `src/data/countries.ts` contiene 249 países en inglés generados una vez desde `/usr/share/zoneinfo/iso3166.tab` con `Intl.DisplayNames` (CLDR, licencia Unicode); 4,2 kB de código fuente. Elimina la dependencia de restcountries.com, el estado de carga del campo y el fallback a texto libre.
- **Estados de error y reintento**: los thunks de ciudades, itinerarios y actividades devuelven `rejectValue` con mensaje legible; los reducers guardan `carouselError`, `citiesError`, `cityError` y `error`. Un 404 de la API se trata como vacío/no encontrado, no como fallo de red. Las vistas muestran carga, vacío, error y botón "Try again" con `role="status"`/`role="alert"`.
- **Pruebas con Vitest + Testing Library + jsdom**: 32 pruebas en 8 archivos (formateadores, reducers con errores, Carousel, NavBar, SignIn, SignUp). Se mockea `axios` con `vi.mock`; la inclusión de `e2e/` se excluye con `vitest.config.ts` para que Vitest no recoja los `.spec.ts` de Playwright.
- **E2E con Playwright + axe-core**: 7 flujos en escritorio y móvil con `page.route("**/api/**")` para no depender de la API real; el build de E2E usa `VITE_URL_BACK=http://localhost:4173/api/` y `vite preview`. Cada flujo corre `@axe-core/playwright` con las etiquetas WCAG 2.0/2.1/2.2 A y AA. En local se usa el Chromium de Playwright (si falta, `npx playwright install chromium`).
- **CI**: GitHub Actions con Node 22 ejecuta `npm ci`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, instala Chromium con dependencias y corre `npm run test:e2e`; adjunta el reporte de Playwright si falla.

## Lecciones

- Redux Toolkit 2 rechaza `addCase` con creadores de acción comunes sin `.type`; el estado de carga de ciudades se maneja con `pending`/`fulfilled` del thunk.
- Cargar rutas lazy cambia los tiempos de `networkidle`: en pruebas de navegador conviene esperar por elementos visibles, no por tiempo fijo.
- El backend restringe CORS a `CORS_ORIGINS`; para probar el build localmente usar el puerto 5173 o agregar el origen a la variable de entorno. Durante un deploy de Render puede haber un instante sin cabeceras CORS (reinicio); conviene reintentar.
- El bundle creció con React 19 y React Router 7; quitar SweetAlert2 y separar páginas por ruta compensó parte del aumento (111,55 kB → 131,69 kB gzip en el JS principal, más chunks pequeños).
- Con `verbatimModuleSyntax` los tipos deben importarse con `import type`; los thunks de RTK tipados devuelven payloads estrictos si se usa `.unwrap()` en los componentes.
- Vitest 5 (vía Vite 8) también intenta ejecutar los `*.spec.ts` de Playwright si están dentro del proyecto; conviene un `vitest.config.ts` que restrinja `include` a `src/**/*.test.{ts,tsx}`.
- En Playwright, `getByLabelText("Name")` también matchea "Last name"; en E2E usar `getByLabel("Name", { exact: true })`. El servidor de `webServer` debe escuchar en `localhost` si `baseURL` usa `localhost`.
- El rediseño bajó el CSS de 37,57 kB (8,74 kB gzip) a 26,3 kB (6,1 kB gzip) y el JS principal quedó en 130,1 kB gzip (+1,6 kB menos que antes); la fuente Fraunces latin agrega 36,4 kB woff2 solo en la primera carga.

## Pendientes y dudas

- El token vive en `localStorage` (expuesto ante XSS); siguiente paso coordinado con el backend: cookie `httpOnly` `mt_session` `Secure; SameSite=Lax; Path=/api` emitida por la API, proxy same-origin en `vercel.json` (`/api/:path*` → Render) para que sea first-party, extracción del JWT desde cookie además de Bearer y validación de Origin para CSRF. Quitar el token de `localStorage` en el frontend.
- Faltan pruebas de integración reales del frontend contra el backend (las E2E mockean la red); se pueden sumar cuando exista un entorno de staging o un job que levante MongoDB + API.
- Evaluar reglas type-aware de `typescript-eslint` cuando el proyecto crezca.
- Las imágenes de ciudades e itinerarios se sirven desde hosts externos (`i.im.ge`, etc.); conviene revisar si siguen disponibles y su peso.
- El deploy del backend en Render debe actualizarse (Build Command `npm ci && npm run build`, Start `npm start`) para que la API responda con la versión tipada actual.
