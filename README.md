# MyTinerary

Aplicación web para descubrir ciudades e itinerarios de viaje compartidos por personas que conocen y quieren sus ciudades.

- **Demo en vivo:** [https://mytinerary-portal.vercel.app](https://mytinerary-portal.vercel.app)
- **Repositorio del backend:** [devsiderio/mytinerary-back-portal](https://github.com/devsiderio/mytinerary-back-portal)
- **API:** [https://mytinerary-devsiderio.onrender.com/api/](https://mytinerary-devsiderio.onrender.com/api/)

## Tecnologías

- TypeScript 6.0.3 estricto + React 19 + Vite 8
- React Router 7 con rutas lazy (cada página se descarga cuando se visita)
- Redux Toolkit 2 + React Redux 9 con store y hooks tipados (`RootState`, `AppDispatch`)
- Tailwind CSS 4 mediante `@tailwindcss/vite`
- Axios 1
- ESLint 10 + `typescript-eslint` con configuración plana
- Vitest 5 + Testing Library + jsdom para pruebas de componentes

Todas las dependencias son de software libre con licencias permisivas (MIT y similares).

## Funcionalidades

- Inicio con carrusel de ciudades populares y acceso a la lista de ciudades.
- Búsqueda de ciudades con debounce de 300 ms.
- Detalle de ciudad con itinerarios desplegables y actividades por itinerario.
- Registro e inicio de sesión con JWT; la sesión se restaura al recargar.
- Mensajes de error y confirmación integrados en el formulario, sin modales externos.

## Accesibilidad y rendimiento

Objetivo: WCAG 2.2 AA.

- Enlace "Skip to main content", landmarks (`header`, `nav`, `main`, `footer`) y jerarquía de títulos.
- Formularios con etiquetas asociadas, tipos correctos (`email`, `password`, `url`), `autocomplete` y envío con Enter.
- Botones reales para carrusel, menú móvil y paneles desplegables, con `aria-expanded`, `aria-controls` y cierre con Escape.
- Foco visible en enlaces y botones; se respeta `prefers-reduced-motion` en el botón "Back to Top".
- Contraste reforzado con fondos semitransparentes oscuros o claros según el caso.
- Escaneo con axe-core (WCAG 2.0/2.1/2.2 A y AA) en las 10 vistas principales: **0 violaciones**.
- Bundle de producción: JS principal 404,69 kB (131,69 kB gzip) + chunks por ruta de 0,65 a 7,96 kB; CSS 37,57 kB (8,74 kB gzip). Build en ~0,22 s.

## Puesta en marcha

Requisitos: Node.js 20.19+ y el backend corriendo en `http://localhost:8080`.

```bash
git clone https://github.com/devsiderio/mytinerary-portal.git
cd mytinerary-portal
npm install
cp .env.example .env
# VITE_URL_BACK debe apuntar a la API, por ejemplo http://localhost:8080/api/
npm run dev
```

### Variable de entorno

| Variable | Descripción |
|----------|-------------|
| `VITE_URL_BACK` | URL base de la API, incluyendo `/api/` (por ejemplo `http://localhost:8080/api/`) |

### Scripts

| Comando | Qué hace |
|---------|----------|
| `npm run dev` | Servidor de desarrollo de Vite |
| `npm run typecheck` | Chequeo de tipos con `tsc --noEmit` |
| `npm run build` | Typecheck + build de producción en `dist/` |
| `npm run preview` | Sirve el build de producción |
| `npm run lint` | ESLint con 0 avisos permitidos |
| `npm test` | Pruebas con Vitest |

## Pruebas

```bash
npm test
```

Son 27 pruebas en 7 archivos:

- `src/lib/format.test.ts`: formateo de duración y precio.
- `src/store/reducers/*.test.ts`: transiciones de los reducers de ciudades y usuarios.
- `src/components/Carousel.test.tsx`, `NavBar.test.tsx`: navegación del carrusel y menú móvil accesible (Testing Library + jsdom).
- `src/pages/SignIn.test.tsx`, `SignUp.test.tsx`: validación de campos, envío, mensajes de error, navegación con mensaje de éxito y fallback de países con `axios` mockeado.

## Estructura

```
index.html                    HTML base (meta description, manifest, tema)
vercel.json                   rewrite de SPA para rutas directas
tsconfig.json                 TypeScript estricto (noEmit)
src/
  main.tsx, App.tsx           arranque de React, Redux y restauración de sesión
  router.tsx                  rutas lazy con React Router
  layouts/MainLayout.tsx      skip link, header, main con Suspense y footer
  pages/                      Home, Cities, CityDetail, SignIn, SignUp, NotFound (+ tests)
  components/                 NavBar, Carousel, Cards, Activity, Footer, etc. (+ tests)
  store/                      store, hooks tipados, actions y reducers
  types/api.ts, ui.ts         tipos de la API y de opciones de navegación
  lib/format.ts               helpers de formato de duración y precio
  test-utils.tsx              render con Redux + Router y store de prueba
```

## Deploy en Vercel

- Build: `npm run build` (incluye `tsc --noEmit`), salida `dist/`.
- Variable de entorno `VITE_URL_BACK` apuntando a la API deployada (con `/api/` final).
- `vercel.json` reescribe cualquier ruta a `/index.html` para que `/cities`, `/signin` o `/city/:id` funcionen al recargar o abrir el enlace directo.

## Autor y licencia

- Mariano J. Portal [@devsiderio](https://github.com/devsiderio)
- Licencia [MIT](./LICENSE)
