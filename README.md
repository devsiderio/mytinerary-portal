# MyTinerary

Aplicación web para descubrir ciudades e itinerarios de viaje compartidos por personas que conocen y quieren sus ciudades.

- **Demo en vivo:** [https://mytinerary-portal.vercel.app](https://mytinerary-portal.vercel.app)
- **Repositorio del backend:** [devsiderio/mytinerary-back-portal](https://github.com/devsiderio/mytinerary-back-portal)
- **API:** [https://mytinerary-devsiderio.onrender.com/api/](https://mytinerary-devsiderio.onrender.com/api/)

## Tecnologías

- React 19 + Vite 8
- React Router 7 con rutas lazy (cada página se descarga cuando se visita)
- Redux Toolkit 2 + React Redux 9
- Tailwind CSS 4 mediante `@tailwindcss/vite`
- Axios 1
- ESLint 10 con configuración plana y Vitest 5 para pruebas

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
- Escaneo con axe-core (WCAG 2.0/2.1/2.2 A y AA) en inicio, ciudades, detalle con itinerarios y actividades abiertos, menú móvil, login, registro y 404: **0 violaciones**.
- Bundle de producción: JS principal 404,26 kB (131,48 kB gzip) + chunks por ruta de 0,65 a 7,82 kB; CSS 37,57 kB (8,74 kB gzip). Build en ~0,17 s. Se quitó SweetAlert2 para aligerar y mejorar la accesibilidad.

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
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Sirve el build de producción |
| `npm run lint` | ESLint con 0 avisos permitidos |
| `npm test` | Pruebas unitarias con Vitest |

## Pruebas

```bash
npm test
```

Son 18 pruebas unitarias: formateo de duración y precio, y transiciones de los reducers de ciudades y usuarios (carga, carrusel, sesión y cierre de sesión). No cubren renderizado de componentes ni un flujo completo en navegador.

## Estructura

```
index.html                    HTML base (meta description, manifest, tema)
vercel.json                   rewrite de SPA para rutas directas
src/
  main.jsx, App.jsx           arranque de React, Redux y restauración de sesión
  router.jsx                  rutas lazy con React Router
  layouts/MainLayout.jsx      skip link, header, main con Suspense y footer
  pages/                      Home, Cities, CityDetail, SignIn, SignUp, NotFound
  components/                 NavBar, Carousel, Cards, Activity, Footer, etc.
  store/                      actions y reducers de Redux Toolkit
  lib/format.js               helpers de formato de duración y precio
  lib/*.test.js, store/**/*.test.js   pruebas de Vitest
```

## Deploy en Vercel

- Build: `npm run build`, salida `dist/`.
- Variable de entorno `VITE_URL_BACK` apuntando a la API deployada (con `/api/` final).
- `vercel.json` reescribe cualquier ruta a `/index.html` para que `/cities`, `/signin` o `/city/:id` funcionen al recargar o abrir el enlace directo.

## Autor y licencia

- Mariano J. Portal [@devsiderio](https://github.com/devsiderio)
- Licencia [MIT](./LICENSE)
