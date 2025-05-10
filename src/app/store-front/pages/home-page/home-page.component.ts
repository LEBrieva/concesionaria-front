import { Component, inject } from '@angular/core';
import { ProductsService } from '@products/services/products.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { ListProductsComponent } from '@products/components/list-products/list-products.component';
import { PaginationComponent } from '@shared/components/pagination/pagination.component';
import { PaginationService } from '@shared/components/pagination/pagination.service';
import { LoaderComponent } from '@shared/components/loader/loader.component';
@Component({
  selector: 'app-home-page',
  imports: [ListProductsComponent, PaginationComponent, LoaderComponent],
  templateUrl: './home-page.component.html',
})
export class HomePageComponent {
  productsService = inject(ProductsService);
  paginationService = inject(PaginationService);

  productsResource = rxResource({
    request: () => ({ page: this.paginationService.currentPage() }),
    loader: ({ request }) => {
      return this.productsService.getProducts({
        offset: (request.page - 1) * 12,
      });
    },
  });
}
