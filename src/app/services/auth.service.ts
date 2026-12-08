import { Injectable, computed, signal } from '@angular/core';

/** Usuario con sesión iniciada (simulado: solo el nombre). */
export interface Usuari {
  nom: string;
}

/** Credenciales simuladas documentadas para probar la ruta protegida. */
const USUARI_SIMULAT = 'ruben';
const CONTRASENYA_SIMULADA = 'ttracker2026';

@Injectable({ providedIn: 'root' })
export class AuthService {
  /** Estado de sesión como signal: null = nadie logueado. */
  private readonly usuariSignal = signal<Usuari | null>(null);

  /** Lectura reactiva para templates/guards. */
  readonly usuari = this.usuariSignal.asReadonly();

  /** Boolean derivado: ¿hay sesión iniciada? */
  readonly loguejat = computed(() => this.usuariSignal() !== null);

  /**
   * Autenticación SIMULADA (no llama a ninguna API):
   * valida contra las credenciales fijas y devuelve el resultado.
   */
  login(nom: string, contrasenya: string): boolean {
    const ok = nom.trim() === USUARI_SIMULAT && contrasenya === CONTRASENYA_SIMULADA;
    if (ok) {
      this.usuariSignal.set({ nom: nom.trim() });
    }
    return ok;
  }

  logout(): void {
    this.usuariSignal.set(null);
  }
}