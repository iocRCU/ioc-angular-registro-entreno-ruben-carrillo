import { Component, inject, signal, ChangeDetectionStrategy  } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Login {
  private readonly authService = inject(AuthService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  /** Campos del formulario (vía ngModel — para dos campos basta, no hace falta reactive). */
  usuariText = '';
  contrasenya = '';

  /** Mensaje de error cuando las credenciales no son válidas. */
  readonly errorLogin = signal<string | null>(null);

  /**
   * El destino pendiente, leído de ?returnUrl=. Si no existe,
   * tras el login se vuelve a la portada (/entrenamientos).
   */
  private get returnUrl(): string {
    return this.route.snapshot.queryParamMap.get('returnUrl') ?? '/entrenamientos';
  }

  /** Intento de acceso: valida credenciales y redirige. */
  entrar(): void {
    if (this.authService.login(this.usuariText, this.contrasenya)) {
      // Login correcto: consumimos el returnUrl (retorna a donde iba el usuario)
      this.router.navigateByUrl(this.returnUrl);
    } else {
      this.errorLogin.set('Credencials incorrectes. Revisa-ho i torna-ho a provar.');
    }
  }
}