import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { AutosService } from '../../../autos/services/autos.service';
import { AutoDetailsComponent } from './auto-details/auto-details.component';

@Component({
  selector: 'app-auto-admin-page',
  imports: [AutoDetailsComponent],
  templateUrl: './auto-admin-page.component.html',
})
export class AutoAdminPageComponent {
  private route = inject(ActivatedRoute);
  private autosService = inject(AutosService);

  autoResource = rxResource({
    request: () => this.route.snapshot.params,
    loader: ({ request }) => {
      const id = request['id'];
      return this.autosService.getAutoById(id);
    },
  });
}