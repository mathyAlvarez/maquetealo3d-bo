import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-products',
  template: `
    <section class="flex flex-col gap-2">
      <h1 class="m-0 text-2xl font-semibold text-slate-900">Productos</h1>
      <p class="m-0 text-sm text-slate-600">
        Acá vas a administrar productos, fotos, stock, precios y costos adicionales.
      </p>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductsComponent {}
