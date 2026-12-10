import { Component, computed, inject, signal, ChangeDetectionStrategy  } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EntrenamientoCard } from '../../components/entrenamiento-card/entrenamiento-card.component';
import { EntrenamientoService } from '../../services/entrenamiento.service';
import { Entrenamiento } from '../../models/entrenamiento.model';
import { catchError, of } from 'rxjs';
import { Router } from '@angular/router';   
import { toSignal } from '@angular/core/rxjs-interop';  

@Component({
  imports: [EntrenamientoCard],
  selector: 'app-detalle',
  templateUrl: './detalle.component.html',
  styleUrl: './detalle.component.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Detalle {
  private readonly route = inject(ActivatedRoute);
  private readonly entrenamientoService = inject(EntrenamientoService);
  private readonly router = inject(Router);

  // El id COMO NÚMERO: los parámetros de ruta siempre llegan como string
  readonly id = Number(this.route.snapshot.paramMap.get('id'));

  // Estado de la página: cargando / no encontrado / el entrenamiento
  readonly cargando = signal(true);
  readonly entrenamiento = signal<Entrenamiento | null>(null);

   /** La pestaña activa se lee de la URL (?tab=...), con 'resum' por defecto. */
  readonly tabActiva = toSignal(this.route.queryParamMap, {
    initialValue: this.route.snapshot.queryParamMap,
  });

  /** Nombre de la pestaña activa ('resum' si la URL no trae ?tab=). */
  readonly tab = computed(() => this.tabActiva().get('tab') ?? 'resum');

  /** Cambia de pestaña actualizando SOLO los queryParams (navegación programática). */
  cambiarTab(nombre: string): void {
    this.router.navigate([], {
      queryParams: { tab: nombre },
      // replaceUrl: no ensuciamos el historial con cada cambio de pestaña
      replaceUrl: true,
    });
  }

  /** La búsqueda que venía en la URL al entrar al detalle (?q=...&categoria=...). */
  readonly queryParamsDetalle = toSignal(this.route.queryParamMap, {
    initialValue: this.route.snapshot.queryParamMap,
  });

  /** Navegación PROGRAMÁTICA de vuelta al listado, conservando la búsqueda. */
  volverAlListado(): void {
    this.router.navigate(['/entrenamientos'], {
      // Copiamos tal cual los queryParams con los que se entró (q, categoria)
      queryParams: {
        q: this.queryParamsDetalle().get('q'),
        categoria: this.queryParamsDetalle().get('categoria'),
      },
    });
  }




  constructor() {
    this.entrenamientoService
      .porId(this.id)
      .pipe(
        catchError(() => {
          this.cargando.set(false);
          return of<Entrenamiento | null>(null);
        })
      )
      .subscribe((dato) => {
        this.entrenamiento.set(dato);
        this.cargando.set(false);
      });
  }
}