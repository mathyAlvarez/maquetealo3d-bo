import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },
      {
        path: 'products',
        loadComponent: () =>
          import('./features/products/products.component').then((m) => m.ProductsComponent),
      },
      {
        path: 'product-types',
        loadComponent: () =>
          import('./features/product-types/product-types.component').then(
            (m) => m.ProductTypesComponent,
          ),
      },
      {
        path: 'fairs',
        loadComponent: () =>
          import('./features/fairs/fairs.component').then((m) => m.FairsComponent),
      },
      {
        path: 'bi',
        loadComponent: () => import('./features/bi/bi.component').then((m) => m.BiComponent),
      },
    ],
  },
  { path: '**', redirectTo: 'dashboard' },
];
