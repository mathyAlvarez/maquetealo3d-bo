import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-bi',
  template: `
    <section class="flex flex-col gap-2">
      <h1 class="m-0 text-2xl font-semibold text-slate-900">BI y ventas</h1>
      <p class="m-0 text-sm text-slate-600">
        Acá vas a controlar ventas, costos compartidos y ganancias.
      </p>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BiComponent {}
