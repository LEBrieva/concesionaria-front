import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auto, EstadoAuto, Transmision } from '../../../../autos/interfaces/auto.interface';
import { AutosService } from '../../../../autos/services/autos.service';
import { AutoImagePipe } from '../../../../autos/pipes/auto-image.pipe';
import { FilePreviewPipe } from '../../../../shared/pipes/file-preview.pipe';

@Component({
  selector: 'app-auto-details',
  standalone: true,
  imports: [ReactiveFormsModule, AutoImagePipe, FilePreviewPipe, RouterLink],
  templateUrl: './auto-details.component.html',
})
export class AutoDetailsComponent implements OnInit {
  auto = input.required<Auto>();
  
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private autosService = inject(AutosService);

  isNewAuto = computed(() => this.auto().id === 'new');
  selectedImages = signal<File[]>([]);

  autoForm = this.fb.group({
    marca: ['', [Validators.required, Validators.minLength(2)]],
    modelo: ['', [Validators.required, Validators.minLength(2)]],
    ano: [new Date().getFullYear(), [Validators.required, Validators.min(1900), Validators.max(new Date().getFullYear() + 1)]],
    precio: [0, [Validators.required, Validators.min(0)]],
    kilometraje: [0, [Validators.required, Validators.min(0)]],
    color: ['', [Validators.required]],
    transmision: [Transmision.MANUAL, [Validators.required]],
    combustible: ['', [Validators.required]],
    descripcion: [''],
    estado: [EstadoAuto.DISPONIBLE, [Validators.required]],
  });

  // Enums para los selects
  estadosAuto = Object.values(EstadoAuto);
  transmisiones = Object.values(Transmision);
  
  // Año máximo para validación
  anioMaximo = new Date().getFullYear() + 1;

  ngOnInit(): void {
    if (!this.isNewAuto()) {
      this.autoForm.patchValue({
        marca: this.auto().marca,
        modelo: this.auto().modelo,
        ano: this.auto().ano,
        precio: this.auto().precio,
        kilometraje: this.auto().kilometraje,
        color: this.auto().color,
        transmision: this.auto().transmision,
        combustible: this.auto().combustible,
        descripcion: this.auto().descripcion,
        estado: this.auto().estado,
      });
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      const filesArray = Array.from(input.files);
      this.selectedImages.set(filesArray);
    }
  }

  onSubmit(): void {
    if (this.autoForm.invalid) {
      this.autoForm.markAllAsTouched();
      return;
    }

    const autoData = this.autoForm.value as Partial<Auto>;
    const imageFiles = this.selectedImages().length > 0 ? 
      this.createFileList(this.selectedImages()) : undefined;

    if (this.isNewAuto()) {
      this.autosService.createAuto(autoData, imageFiles).subscribe({
        next: (auto) => {
          console.log('Auto creado:', auto);
          this.router.navigate(['/admin/autos']);
        },
        error: (error) => {
          console.error('Error al crear auto:', error);
        }
      });
    } else {
      this.autosService.updateAuto(this.auto().id, autoData, imageFiles).subscribe({
        next: (auto) => {
          console.log('Auto actualizado:', auto);
          this.router.navigate(['/admin/autos']);
        },
        error: (error) => {
          console.error('Error al actualizar auto:', error);
        }
      });
    }
  }

  private createFileList(files: File[]): FileList {
    const dt = new DataTransfer();
    files.forEach(file => dt.items.add(file));
    return dt.files;
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.autoForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }
}