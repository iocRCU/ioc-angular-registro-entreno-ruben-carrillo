import { Component, Input, Output, EventEmitter, inject, computed } from '@angular/core';
import { Entrenamiento } from '../../models/entrenamiento.model';
import { TagBadge } from '../tag-badge/tag-badge.component';
import { FormattedDatePipe } from '../../pipes/formatted-date.pipe';
import { RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';


@Component({
  imports: [TagBadge, FormattedDatePipe, RouterLink],
  selector: 'app-entrenamiento-list',
  standalone: true,
  templateUrl: './entrenamiento-list.component.html',
  styleUrl: './entrenamiento-list.component.scss'
})
export class EntrenamientoList {
  @Input() entrenamientos: Entrenamiento[] = [];
  @Output() selectEntrenamiento = new EventEmitter<Entrenamiento>();
  private readonly route = inject(ActivatedRoute);

  get count(): number {
    return this.entrenamientos.length;
  }

  select(entrenamiento: Entrenamiento) {
    this.selectEntrenamiento.emit(entrenamiento);
  }

  // Mapa reactivo de queryParams (esto es lo que SÍ es ParamMap)
private readonly queryParamMap = toSignal(this.route.queryParamMap, {
  initialValue: this.route.snapshot.queryParamMap,
});

// Conversion a objeto plano { q: ..., categoria: ... } para el binding [queryParams]
readonly queryParams = computed(() => {
  const mapa = this.queryParamMap();
  const params: { q?: string; categoria?: string } = {};
  const q = mapa.get('q');
  const categoria = mapa.get('categoria');
  if (q) params.q = q;
  if (categoria) params.categoria = categoria;
  return params;
});
}