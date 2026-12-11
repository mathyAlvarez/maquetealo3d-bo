import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

interface SummaryCard {
  title: string;
  value: string;
  subtitle: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-dashboard',
  imports: [MatCardModule, MatIconModule, MatButtonModule, RouterLink],
  template: `
    <section class="flex flex-col gap-6">
      <div>
        <h1 class="m-0 text-2xl font-semibold text-slate-900">Bienvenido al Backoffice</h1>
        <p class="mt-1 text-sm text-slate-600">
          Gestioná productos impresos en 3D, stock, tipos de producto, ferias y métricas de ventas.
        </p>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        @for (card of summaryCards; track card.title) {
          <mat-card appearance="outlined" class="bg-white">
            <mat-card-content class="flex flex-col gap-3 p-4">
              <div class="flex items-center justify-between">
                <span class="text-sm font-medium text-slate-600">{{ card.title }}</span>
                <mat-icon class="text-blue-600">{{ card.icon }}</mat-icon>
              </div>
              <div class="text-2xl font-bold text-slate-900">{{ card.value }}</div>
              <div class="flex items-center justify-between">
                <span class="text-xs text-slate-500">{{ card.subtitle }}</span>
                <a mat-button [routerLink]="card.route" class="text-xs">Ver</a>
              </div>
            </mat-card-content>
          </mat-card>
        }
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent {
  protected readonly summaryCards: readonly SummaryCard[] = [
    {
      title: 'Productos',
      value: '—',
      subtitle: 'Catálogo activo',
      icon: 'inventory_2',
      route: '/products',
    },
    {
      title: 'Tipos de producto',
      value: '—',
      subtitle: 'Categorías cargadas',
      icon: 'category',
      route: '/product-types',
    },
    {
      title: 'Ferias y eventos',
      value: '—',
      subtitle: 'Próximas fechas',
      icon: 'storefront',
      route: '/fairs',
    },
    {
      title: 'BI y ventas',
      value: '—',
      subtitle: 'Resumen mensual',
      icon: 'bar_chart',
      route: '/bi',
    },
  ];
}
