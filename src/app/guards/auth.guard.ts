import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/** Guard con la firma moderna CanActivateFn. */
export const authGuard: CanActivateFn = (_route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.loguejat()) {
    return true; // hay sesión: puede entrar
  }

  // Sin sesión: redirige a /login llevándose el destino pendiente
  return router.createUrlTree(['/login'], {
    queryParams: { returnUrl: state.url },
  });
};