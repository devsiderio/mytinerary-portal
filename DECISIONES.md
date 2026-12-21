# DECISIONES.md — MyTinerary frontend

## Decisiones

- **Licencia MIT (permisiva)**: elegida por el autor para todo el proyecto; permite usar, copiar y modificar el código manteniendo el aviso de copyright.
- **Rewrite de SPA en `vercel.json`**: todas las rutas se sirven con `index.html` para que los enlaces directos y las recargas funcionen en Vercel.
- **Sin SweetAlert2**: los errores y mensajes de éxito se muestran dentro del formulario con `role="alert"`/`role="status"`. Reduce el bundle y evita inyectar HTML crudo.
- **Rutas lazy con React.lazy + Suspense**: cada página es un chunk separado; el layout maneja el estado de carga.
- **Tailwind 4 con `@tailwindcss/vite`**: se eliminaron `tailwind.config.js`, `postcss.config.js` y autoprefixer; el import es `@import "tailwindcss";`.
- **ESLint 10 con configuración plana**: se quitó `eslint-plugin-react` porque aún no soporta ESLint 10; quedan `@eslint/js`, hooks y refresh.
- **Tema claro sobre fondos ilustrados**: tarjetas y títulos usan fondos blancos/oscuros semitransparentes para asegurar contraste legible.
- **Sesión con JWT en `localStorage`**: el reducer restaura `isAuthenticated` al validar el token guardado y borra el token si la validación falla o al cerrar sesión.
- **Búsqueda con debounce**: 300 ms entre teclas y `encodeURIComponent` en la consulta.
- **Países desde restcountries.com**: si la API externa falla, el campo País cambia a texto libre para no bloquear el registro.
- **Vitest para pruebas unitarias**: formateadores y reducers; el renderizado y los flujos de navegador se verifican con Playwright/axe fuera del test suite (no hay jsdom todavía).

## Lecciones

- Redux Toolkit 2 rechaza `addCase` con creadores de acción comunes sin `.type`; el estado de carga de ciudades se maneja con `pending`/`fulfilled` del thunk.
- Cargar rutas lazy cambia los tiempos de `networkidle`: en pruebas de navegador conviene esperar por elementos visibles, no por tiempo fijo.
- El backend restringe CORS a `CORS_ORIGINS`; para probar el build localmente usar el puerto 5173 o agregar el origen a la variable de entorno.
- El bundle creció con React 19 y React Router 7; quitar SweetAlert2 y separar páginas por ruta compensó parte del aumento (111,55 kB → 131,48 kB gzip en el JS principal, más chunks pequeños).

## Pendientes y dudas

- Evaluar migrar a TypeScript para tipos en componentes y store.
- El token vive en `localStorage` (expuesto ante XSS); a futuro evaluar cookie `httpOnly` con el backend.
- El registro depende de `restcountries.com` para la lista de países; se podría servir desde la API propia o incluir una lista local.
- Faltan pruebas de renderizado de componentes (por ejemplo con Testing Library + jsdom) y pruebas end-to-end automatizadas en CI.
- Las imágenes de ciudades e itinerarios se sirven desde hosts externos (`i.im.ge`, etc.); conviene revisar si siguen disponibles y su peso.
