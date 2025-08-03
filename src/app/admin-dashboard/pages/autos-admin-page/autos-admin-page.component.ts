import { Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { AutoTableComponent } from '../../../autos/components/auto-table/auto-table.component';
import { AutosService } from '../../../autos/services/autos.service';
import { PaginationComponent } from '@shared/components/pagination/pagination.component';
import { PaginationService } from '@shared/components/pagination/pagination.service';

@Component({
  selector: 'app-autos-admin-page',
  imports: [AutoTableComponent, PaginationComponent, RouterLink],
  templateUrl: './autos-admin-page.component.html',
})
export class AutosAdminPageComponent {
  autosService = inject(AutosService);
  paginationService = inject(PaginationService);
  autosPorPagina = signal(12);

  autosResource = rxResource({
    request: () => ({
      page: this.paginationService.currentPage(),
      limit: this.autosPorPagina(),
    }),
    loader: ({ request }) => {
      return this.autosService.getAutos({
        offset: (request.page - 1) * request.limit,
        limit: request.limit,
      });
    },
  });
}