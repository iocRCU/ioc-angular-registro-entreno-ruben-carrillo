import { Routes } from '@angular/router';
import { Progres } from './progres.component';

// Rutas hijas de la sección lazy 'progres'
export const PROGRES_ROUTES: Routes = [
  { path: '', component: Progres, title: 'TTracker · Progrés' },
];