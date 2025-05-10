import { Component, inject } from '@angular/core';
import { ProductsService } from '@products/services/products.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { ListProductsComponent } from '@products/components/list-products/list-products.component';
@Component({
  selector: 'app-home-page',
  imports: [ListProductsComponent],
  templateUrl: './home-page.component.html',
})
export class HomePageComponent {
  private productsService = inject(ProductsService);

  productsResource = rxResource({
    request: () => ({}),
    loader: () => {
      return this.productsService.getProducts({});
    },
  });
}
