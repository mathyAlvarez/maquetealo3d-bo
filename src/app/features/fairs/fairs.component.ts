import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-fairs',
  template: `
    <section class="flex flex-col gap-2">
      <h1 class="m-0 text-2xl font-semibold text-slate-900">Ferias y eventos</h1>
      <p class="m-0 text-sm text-slate-600">
        Acá vas a gestionar imágenes y datos de ferias para mostrar en la web pública.
      </p>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FairsComponent {}
