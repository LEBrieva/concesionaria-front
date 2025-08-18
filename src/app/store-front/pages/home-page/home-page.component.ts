import { Component, inject } from '@angular/core';
import { AutosService } from '../../../autos/services/autos.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { AutoTableComponent } from '../../../autos/components/auto-table/auto-table.component';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [AutoTableComponent, LoaderComponent],
  templateUrl: './home-page.component.html',
})
export class HomePageComponent {
  autosService = inject(AutosService);

  autosResource = rxResource({
    loader: () => {
      // Usar el método público que no requiere autenticación
      return this.autosService.getAutosPublicos();
    },
  });
}
