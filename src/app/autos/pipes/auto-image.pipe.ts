import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'autoimage',
  standalone: true
})
export class AutoImagePipe implements PipeTransform {

  transform(images: string[]): string {
    if (!images || images.length === 0) {
      return '/assets/images/no-image.png';
    }
    
    // Si la imagen ya es una URL completa, la devolvemos tal como está
    if (images[0].startsWith('http')) {
      return images[0];
    }
    
    // Si es solo el nombre del archivo, construimos la URL completa
    return `http://localhost:3000/api/files/auto/${images[0]}`;
  }

}