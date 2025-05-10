import { Component, input } from '@angular/core';
import { Product } from '@products/interfaces/product.interface';
import { ProductCardComponent } from '../product-card/product-card.component';

@Component({
  selector: 'list-products',
  imports: [ProductCardComponent],
  templateUrl: './list-products.component.html',
})
export class ListProductsComponent {
  products = input.required<Product[]>();
}
