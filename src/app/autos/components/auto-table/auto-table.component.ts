import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Auto } from '../../interfaces/auto.interface';
import { AutoImagePipe } from '../../pipes/auto-image.pipe';

@Component({
  selector: 'auto-table',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, DecimalPipe, AutoImagePipe],
  templateUrl: './auto-table.component.html',
})
export class AutoTableComponent {
  autos = input<Auto[]>([]);
}