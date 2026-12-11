import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-product-types',
  template: `
    <section class="flex flex-col gap-2">
      <h1 class="m-0 text-2xl font-semibold text-slate-900">Tipos de producto</h1>
      <p class="m-0 text-sm text-slate-600">
        Acá vas a cargar categorías como llaveros, muñecos, trofeos y más.
      </p>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductTypesComponent {}
