# Navegación, arquitectura y optimización (RA4)

## Mapa de rutas

| Path | Componente o sección | Tipo | Observaciones |
|---|---|---|---|
| `''` | — (redirect) | Redirección | `pathMatch: 'full'` → `entrenamientos` |
| `entrenamientos` | `pages/entrenamientos` | Estándar | Catálogo con filtros sincronizados en la URL (`?q=`, `?categoria=`) |
| `entrenamientos/:id` | `pages/detalle` | Parámetro | `:id` leído con `ActivatedRoute`; pestanas con `?tab=`, búsqueda conservada con `?q=` |
| `login` | `pages/login` | Acceso | Consuma `?returnUrl=` del guard |
| `progres` | Sección lazy | Lazy + protegida | `loadChildren` + `canActivate: [authGuard]`; estadísticas derivadas del listado |
| `**` | — (redirect) | Comodín | Cualquier URL desconocida → `entrenamientos` |

## Arquitectura de carpetas (folder-per-responsibility)

src/app/ ├── app.component.ts/html/scss → Shell raíz: nav, breadcrumbs, banner de error, <router-outlet> ├── app.config.ts → provideRouter + withPreloading(PreloadAllModules) ├── app.routes.ts → Mapa de rutas standalone (y guard de /progres) ├── pages/ → Componentes de navegación (uno por ruta) │ ├── entrenamientos/ → Catálogo: listado + filtros en URL │ ├── detalle/ → Detalle con :id, pestanas ?tab= │ ├── login/ → Autenticación simulada + returnUrl │ └── progres/ → Sección LAZY: KPIs derivados del servicio │ └── progres.routes.ts → Rutas hijas de la sección lazy ├── components/ → Componentes reutilizables (list, card, filter-form, tag-badge, breadcrumb) ├── services/ → Estado y datos: entrenamiento.service (API), auth.service (sesión) ├── guards/ → auth.guard: CanActivateFn que redirige a /login?returnUrl= ├── models/ → Tipos y adaptadores (API → modelo interno), filtro ├── validators/ → Validador asíncrono del formulario ├── pipes/ → formatted-date └── environments/ → apiUrl de json-server


Criterio: cada carpeta agrupa una responsabilidad. `pages/` solo contiene componentes
"destino de navegación"; `components/` los reutilizables; `guards/` la lógica de
protección de rutas; el resto se hereda de las unidades anteriores (RA2-RA3).

## Lazy loading y preloading

- La sección `/progres` se carga con `loadChildren` en `app.routes.ts`: su código
  (componente + rutas hijas) se empaqueta en un chunk independiente.
- En `app.config.ts`, `withPreloading(PreloadAllModules)` descarga ese chunk en
  segundo plano tras la carga inicial (via requestIdleCallback), sin penalizar
  el arranque: carga inicial ligera + navegación a /progres instantánea.
- La protección con `canActivate: [authGuard]` se evalúa ANTES de descargar el
  chunk: usuarios sin sesión jamás descargan código innecesario.