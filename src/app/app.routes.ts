import { Routes } from '@angular/router';
import { Entrenamientos } from './pages/entrenamientos/entrenamientos.component';
import { Detalle } from './pages/detalle/detalle.component';
import { Login } from './pages/login/login.component';
import { authGuard } from './guards/auth.guard'; 

export const routes: Routes = [
  // Raíz: redirige al catálogo (pathMatch 'full' = URL exactamente vacía)
  { path: '', redirectTo: 'entrenamientos', pathMatch: 'full' },

  // Cerca / catàleg: el listado con filtros 
  { path: 'entrenamientos', component: Entrenamientos, title: 'TTracker · Entrenamientos' },
  { path: 'entrenamientos/:id', component: Detalle, title: 'TTracker · Detall' },
  { path: 'login', component: Login, title: 'TTracker · Login' },
  // Ruta lazy: el módulo solo se descarga cuando alguien navega a /progres
  {
    path: 'progres',
    loadChildren: () =>
      import('./pages/progres/progres.routes').then((m) => m.PROGRES_ROUTES),
    canActivate: [authGuard], // solo accesible con sesión iniciada
  },

  // Ruta comodí: cualquier URL desconocida
  { path: '**', redirectTo: 'entrenamientos' },
];