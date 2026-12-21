# MyTinerary

Aplicación web para descubrir ciudades e itinerarios de viaje compartidos por personas que conocen y quieren sus ciudades.

- **Demo en vivo:** [https://mytinerary-portal.vercel.app](https://mytinerary-portal.vercel.app)
- **Repositorio del backend:** [devsiderio/mytinerary-back-portal](https://github.com/devsiderio/mytinerary-back-portal)
- **API:** [https://mytinerary-devsiderio.onrender.com/api/](https://mytinerary-devsiderio.onrender.com/api/)

## Tecnologías

- TypeScript 6.0.3 estricto + React 19 + Vite 8
- React Router 7 con rutas lazy (cada página se descarga cuando se visita)
- Redux Toolkit 2 + React Redux 9 con store y hooks tipados (`RootState`, `AppDispatch`)
- Tailwind CSS 4 mediante `@tailwindcss/vite` con tokens semánticos en `@theme`
- Fraunces variable (serif editorial, [SIL OFL 1.1](https://openfontlicense.org/)) autoalojada con `@fontsource-variable/fraunces`; sin pedidos a Google Fonts
- Axios 1
- ESLint 10 + `typescript-eslint` con configuración plana
- Vitest 5 + Testing Library + jsdom para pruebas de componentes
- Playwright + `@axe-core/playwright` (Apache-2.0 / MPL-2.0) para pruebas end-to-end y accesibilidad en navegador real

Todas las dependencias son de software libre con licencias permisivas o de copyleft débil compatible (MIT, OFL, Apache-2.0, MPL-2.0).

## Funcionalidades

- Inicio con carrusel de ciudades populares, pasos de uso y acceso a la lista de ciudades.
- Búsqueda de ciudades con debounce de 300 ms.
- Detalle de ciudad con itinerarios desplegables y actividades por itinerario.
- Registro con lista local de 249 países (generada desde ISO 3166-1 con `Intl.DisplayNames`, sin llamadas a servicios externos) e inicio de sesión con JWT; la sesión se restaura al recargar.
- Estados explícitos de carga, vacío, error y botón "Try again" para el carrusel, la búsqueda, el detalle de ciudad, los itinerarios y las actividades.
- Mensajes de error y confirmación integrados en el formulario, sin modales externos.

## Accesibilidad y rendimiento

Objetivo: WCAG 2.2 AA (verificado con axe-core en Vitest y Playwright).

- Estética editorial de viaje: papel cálido, tinta oscura, acento terracota y teal, tipografía serif Fraunces para títulos y sans del sistema para texto.
- Enlace "Skip to main content", landmarks (`header`, `nav`, `main`, `footer`), un solo `h1` por página y jerarquía de títulos.
- Formularios con etiquetas visibles asociadas, tipos correctos (`email`, `password`, `url`), `autocomplete`, ayudas con `aria-describedby` y envío con Enter.
- Botones reales para carrusel, menú móvil y paneles desplegables, con `aria-expanded`, `aria-controls`, cierre con Escape y retorno de foco; áreas táctiles de al menos 44 × 44 px.
- Foco visible global (`:focus-visible`), `aria-live` en cambios de resultados y respeto de `prefers-reduced-motion` en scroll, carrusel y transiciones.
- Escaneo con axe-core (WCAG 2.0/2.1/2.2 A y AA) automatizado en 7 vistas/flujos × escritorio y móvil: **0 violaciones**.
- Bundle de producción: JS principal 405,7 kB (130,1 kB gzip) + chunks por ruta de 0,8 a 9,2 kB; CSS 26,3 kB (6,1 kB gzip, −30 % respecto de la versión anterior); fuente Fraunces latin 36,4 kB woff2. Build en ~0,2 s.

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
| `npm test` | Pruebas unitarias y de componentes con Vitest |
| `npm run test:e2e` | Build con la API apuntada a `localhost:4173` y pruebas Playwright (escritorio y móvil) con axe |

Las pruebas E2E mockean la API con `page.route("**/api/**")`, así que no necesitan backend ni red. La primera vez en una máquina hay que instalar el navegador:

```bash
npx playwright install chromium
```

## Pruebas

```bash
npm test
npm run test:e2e
```

- Vitest: 32 pruebas en 8 archivos (formateo, reducers de ciudades e itinerarios con estados de error, carrusel, NavBar, SignIn y SignUp con lista local de países).
- Playwright: 7 flujos × 2 proyectos (escritorio 1280 px y móvil Pixel 7): inicio y navegación, búsqueda con vacío y limpieza, detalle con itinerarios y actividades, inicio de sesión con error del servidor, registro, 404 y skip link + menú móvil con teclado. Cada vista principal corre axe-core con las etiquetas WCAG 2.0/2.1/2.2 A y AA.

## Estructura

```
index.html                    HTML base (meta description, manifest, tema)
vercel.json                   rewrite de SPA para rutas directas
playwright.config.ts          proyectos escritorio/móvil y servidor preview
vitest.config.ts              pruebas unitarias con jsdom
tsconfig.json                 TypeScript estricto (noEmit)
e2e/app.spec.ts               flujos E2E con API mockeada y axe-core
src/
  main.tsx, App.tsx           arranque de React, Redux y restauración de sesión
  router.tsx                  rutas lazy con React Router
  layouts/MainLayout.tsx      skip link, header, main con Suspense y footer
  pages/                      Home, Cities, CityDetail, SignIn, SignUp, NotFound (+ tests)
  components/                 NavBar, Carousel, Cards, Activity, Footer, etc. (+ tests)
  data/countries.ts           249 países en inglés generados desde ISO 3166-1
  store/                      store, hooks tipados, actions y reducers
  types/api.ts                tipos de la API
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
