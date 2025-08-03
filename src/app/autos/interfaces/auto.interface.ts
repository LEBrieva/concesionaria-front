import { User } from '@auth/interfaces/user.interface';

export interface AutosResponse {
  count: number;
  pages: number;
  autos: Auto[];
}

export interface Auto {
  id: string;
  marca: string;
  modelo: string;
  ano: number;
  precio: number;
  kilometraje: number;
  color: string;
  transmision: Transmision;
  combustible: string;
  descripcion: string;
  estado: EstadoAuto;
  imagenes: string[];
  esFavorito: boolean;
  fechaCreacion: string;
  fechaActualizacion: string;
  usuario?: User;
}

export enum EstadoAuto {
  DISPONIBLE = 'DISPONIBLE',
  VENDIDO = 'VENDIDO',
  RESERVADO = 'RESERVADO',
  MANTENIMIENTO = 'MANTENIMIENTO'
}

export enum Transmision {
  MANUAL = 'MANUAL',
  AUTOMATICA = 'AUTOMATICA',
  CVT = 'CVT'
}

export interface MarcaResponse {
  marcas: string[];
}

export interface AutoFilters {
  marca?: string;
  anioMin?: number;
  anioMax?: number;
  precioMin?: number;
  precioMax?: number;
  estado?: EstadoAuto;
  transmision?: Transmision;
  limit?: number;
  offset?: number;
}