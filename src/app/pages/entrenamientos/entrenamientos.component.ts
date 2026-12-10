import { Component, signal, computed, inject, OnInit, ChangeDetectionStrategy  } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'; 
import { EntrenamientoList } from '../../components/entrenamiento-list/entrenamiento-list.component';
import { FilterForm } from '../../components/filter-form/filter-form.component';
import { EntrenamientoService, NuevoEntrenamiento } from '../../services/entrenamiento.service';
import { Entrenamiento } from '../../models/entrenamiento.model'; 
import { FiltroEntrenamientos } from '../../models/filtro.model';

@Component({
  imports: [EntrenamientoList, FilterForm],
  selector: 'app-entrenamientos',
  templateUrl: './entrenamientos.component.html',
  styleUrl: './entrenamientos.component.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class Entrenamientos implements OnInit {
  private readonly route = inject(ActivatedRoute); 
  private readonly router = inject(Router);
  private readonly entrenamientoService = inject(EntrenamientoService);

  readonly cargando = this.entrenamientoService.cargando;

  // Valores iniciales leídos de la URL (deep-linking)
  readonly filtroInicial = {
    text: this.route.snapshot.queryParamMap.get('q') ?? '',
    categoria: this.route.snapshot.queryParamMap.get('categoria') ?? '',
  };

  // Los signals parten de lo que diga la URL
  private readonly filtroTexto = signal(this.filtroInicial.text);
  private readonly filtroCategoria = signal(this.filtroInicial.categoria);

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

  ngOnInit(): void {
    this.entrenamientoService.cargar();
  }

  applyFilter(filtro: FiltroEntrenamientos): void {
    this.filtroTexto.set(filtro.text);
    this.filtroCategoria.set(filtro.categoria);
    this.sincronizarUrl(filtro); 
  }

  resetFilter(): void {
    this.filtroTexto.set('');
    this.filtroCategoria.set('');
    this.sincronizarUrl({ text: '', categoria: '' }); 
  }

  //Escribe la búsqueda en la URL como queryParams
  private sincronizarUrl(filtro: FiltroEntrenamientos): void {
    this.router.navigate([], {
      queryParams: {
        // Pasar null ELIMINA el parámetro de la URL (no deja ?q= vacío)
        q: filtro.text || null,
        categoria: filtro.categoria || null,
      },
      replaceUrl: true, // el filtro no ensucia el historial del navegador
    });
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