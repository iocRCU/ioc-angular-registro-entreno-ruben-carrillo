import { Component, computed, inject, ChangeDetectionStrategy } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';

const ETIQUETAS: Record<string, string> = {
  entrenamientos: 'Entrenamientos',
  progres: 'Progrés',
  login: 'Login',
};

@Component({
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-breadcrumb',
  template: `
    <nav aria-label="Fil d'Ariadna">
      <ol class="breadcrumb">
        @for (crumb of crumbs(); track crumb.path) {
          <li>
            @if (crumb.ultima) {
              <span aria-current="page">{{ crumb.etiqueta }}</span>
            } @else {
              <a [routerLink]="crumb.path">{{ crumb.etiqueta }}</a>
            }
          </li>
        }
      </ol>
    </nav>
  `,
  styles: `
    .breadcrumb { display: flex; gap: 0.5rem; list-style: none; padding: 0; }
    .breadcrumb li:not(:last-child)::after { content: '›'; margin-left: 0.5rem; }
  `,
})
export class Breadcrumb {
  private readonly router = inject(Router);

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map(() => this.router.url)
    ),
    { initialValue: this.router.url }
  );

  readonly crumbs = computed(() => {
    const segmentos = this.url().split('?')[0].split('/').filter(Boolean);
    const rutas: { path: string; etiqueta: string; ultima: boolean }[] = [
      { path: '/', etiqueta: 'Inici', ultima: segmentos.length === 0 },
    ];
    segmentos.forEach((seg, i) => {
      const path = '/' + segmentos.slice(0, i + 1).join('/');
      const etiqueta = ETIQUETAS[seg] ?? (seg.match(/^\d+$/) ? `Detall #${seg}` : seg);
      rutas.push({ path, etiqueta, ultima: i === segmentos.length - 1 });
    });
    return rutas;
  });
}