import { Component, computed, inject, OnInit, ChangeDetectionStrategy  } from '@angular/core';
import { EntrenamientoService } from '../../services/entrenamiento.service';

@Component({
  selector: 'app-progres',
  templateUrl: './progres.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './progres.component.scss',
  standalone: true,
})
export class Progres implements OnInit {
  private readonly entrenamientoService = inject(EntrenamientoService);

  readonly cargando = this.entrenamientoService.cargando;
  readonly error = this.entrenamientoService.error;

  // Derivados del listado cargado por el servicio (todo client-side)
  readonly totalSesiones = computed(() => this.entrenamientoService.entrenamientos().length);

  readonly totalMinutos = computed(() =>
    this.entrenamientoService.entrenamientos().reduce((suma, e) => suma + e.duracionMinutos, 0)
  );

  readonly porCategoria = computed(() => {
    const conteo = new Map<string, number>();
    for (const e of this.entrenamientoService.entrenamientos()) {
      conteo.set(e.categoria, (conteo.get(e.categoria) ?? 0) + 1);
    }
    return [...conteo.entries()].map(([categoria, sesiones]) => ({ categoria, sesiones }));
  });

  readonly destacados = computed(
    () => this.entrenamientoService.entrenamientos().filter((e) => e.destacado).length
  );

  ngOnInit(): void {
    // El servicio es singleton: si el listado ya está cargado (viniendo del catálogo),
    // no repite la petición; si se entra directo a /progres, la dispara.
    if (this.entrenamientoService.entrenamientos().length === 0) {
      this.entrenamientoService.cargar();
    }
  }

  reintentar(): void {
    this.entrenamientoService.reintentar();
  }
}