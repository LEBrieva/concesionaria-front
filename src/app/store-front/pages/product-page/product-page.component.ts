import { TitleCasePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '@products/services/products.service';
import { ProductCarouselComponent } from '../../../products/components/product-carousel/product-carousel.component';
import { LoaderComponent } from '@shared/components/loader/loader.component';

@Component({
  selector: 'app-product-page',
  imports: [TitleCasePipe, ProductCarouselComponent, LoaderComponent],
  templateUrl: './product-page.component.html',
})
export class ProductPageComponent {
  productService = inject(ProductsService);
  activatedRoute = inject(ActivatedRoute);

  productIdSlug: string = this.activatedRoute.snapshot.params['idSlug'] ?? '';

  productResource = rxResource({
    request: () => ({ idSlug: this.productIdSlug }),
    loader: ({ request }) => {
      return this.productService.getProductByIdSlug(request.idSlug);
    },
  });
}
