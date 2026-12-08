import { Component, signal, computed, inject, OnInit } from '@angular/core';
import { EntrenamientoList } from '../../components/entrenamiento-list/entrenamiento-list.component';
import { EntrenamientoCard } from '../../components/entrenamiento-card/entrenamiento-card.component';
import { FilterForm } from '../../components/filter-form/filter-form.component';
import { EntrenamientoService, NuevoEntrenamiento } from '../../services/entrenamiento.service';
import { Entrenamiento } from '../../models/entrenamiento.model';
import { FiltroEntrenamientos } from '../../models/filtro.model';

@Component({
  imports: [EntrenamientoList, EntrenamientoCard, FilterForm],
  selector: 'app-entrenamientos',
  templateUrl: './entrenamientos.component.html',
  styleUrl: './entrenamientos.component.scss',
  standalone: true,
})
export class Entrenamientos implements OnInit {
  private readonly entrenamientoService = inject(EntrenamientoService);
  readonly cargando = this.entrenamientoService.cargando;

  private readonly filtroTexto = signal('');
  private readonly filtroCategoria = signal('');

  readonly entrenamientos = computed(() => {
    const texto = this.filtroTexto().trim().toLowerCase();
    const categoria = this.filtroCategoria();
    return this.entrenamientoService.entrenamientos().filter((e) => {
      const coincideTexto =
        !texto ||
        e.titulo.toLowerCase().includes(texto) ||
        e.descripcion.toLowerCase().includes(texto);
      const coincideCategoria = !categoria || e.categoria === categoria;
      return coincideTexto && coincideCategoria;
    });
  });

  readonly seleccionado = signal<Entrenamiento | null>(null);

  ngOnInit(): void {
    this.entrenamientoService.cargar();
  }

  applyFilter(filtro: FiltroEntrenamientos): void {
    this.filtroTexto.set(filtro.text);
    this.filtroCategoria.set(filtro.categoria);
  }

  resetFilter(): void {
    this.filtroTexto.set('');
    this.filtroCategoria.set('');
    this.seleccionado.set(null);
  }

  crearPrueba(): void {
    const nuevo: NuevoEntrenamiento = {
      titulo: `Entrenamiento de prueba ${new Date().toLocaleTimeString()}`,
      descripcion: 'Creado desde la interfaz para probar el POST del servicio.',
      categoria: 'combinado',
      fecha: new Date().toISOString().slice(0, 10),
      estado: 'pendiente',
      duracionMinutos: 30,
      destacado: false,
    };
    this.entrenamientoService.crear(nuevo);
  }
}