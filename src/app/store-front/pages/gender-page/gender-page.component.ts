import { I18nSelectPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '@products/services/products.service';
import { map } from 'rxjs';
import { ListProductsComponent } from '@products/components/list-products/list-products.component';

@Component({
  selector: 'app-gender-page',
  imports: [I18nSelectPipe, ListProductsComponent],
  templateUrl: './gender-page.component.html',
})
export class GenderPageComponent {
  productsService = inject(ProductsService);
  activatedRoute = inject(ActivatedRoute);

  gender = toSignal(
    this.activatedRoute.params.pipe(map(({ gender }) => gender))
  );
  genderMap = signal({
    men: '🧔🏻‍♂️',
    women: '👩🏻',
    other: '👦🏻',
  });
  productsResource = rxResource({
    request: () => ({ gender: this.gender() }),
    loader: ({ request }) => {
      return this.productsService.getProducts({ gender: request.gender });
    },
  });
}
