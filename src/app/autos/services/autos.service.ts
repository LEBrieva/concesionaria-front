import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { User } from '@auth/interfaces/user.interface';
import { Auto, AutosResponse, AutoFilters, EstadoAuto, Transmision, MarcaResponse } from '../interfaces/auto.interface';
import { Observable, delay, forkJoin, map, of, switchMap, tap } from 'rxjs';
import { environment } from 'src/environments/environment';

const baseUrl = environment.baseUrl;

const emptyAuto: Auto = {
  id: 'new',
  marca: '',
  modelo: '',
  ano: new Date().getFullYear(),
  precio: 0,
  kilometraje: 0,
  color: '',
  transmision: Transmision.MANUAL,
  combustible: '',
  descripcion: '',
  estado: EstadoAuto.DISPONIBLE,
  imagenes: [],
  esFavorito: false,
  fechaCreacion: '',
  fechaActualizacion: '',
  usuario: {} as User,
};

@Injectable({ providedIn: 'root' })
export class AutosService {
  private http = inject(HttpClient);
  private autosCache = new Map<string, AutosResponse>();
  private autoCache = new Map<string, Auto>();

  getAutos(filters: AutoFilters = {}): Observable<AutosResponse> {
    const { limit = 12, offset = 0, ...otherFilters } = filters;
    
    const key = `${limit}-${offset}-${JSON.stringify(otherFilters)}`;
    
    if (this.autosCache.has(key)) {
      return of(this.autosCache.get(key)!);
    }

    const params: any = {
      limit,
      offset,
      ...otherFilters
    };

    return this.http
      .get<AutosResponse>(`${baseUrl}/autos`, { params })
      .pipe(
        tap((resp) => console.log('Autos response:', resp)),
        tap((resp) => this.autosCache.set(key, resp)),
      );
  }

  getAutoById(id: string): Observable<Auto> {
    if (id === 'new') return of(emptyAuto);
    
    if (this.autoCache.has(id)) {
      return of(this.autoCache.get(id)!);
    }
    
    return this.http.get<Auto>(`${baseUrl}/autos/${id}`).pipe(
      tap((resp) => console.log('Auto response:', resp)),
      tap((resp) => this.autoCache.set(id, resp)),
    );
  }

  createAuto(autoLike: Partial<Auto>, imageFileList?: FileList): Observable<Auto> {
    return this.uploadImages(imageFileList).pipe(
      map((imageNames) => ({
        ...autoLike,
        imagenes: [...imageNames],
      })),
      switchMap((createdAuto) => this.http.post<Auto>(`${baseUrl}/autos`, createdAuto)),
      tap((auto) => this.updateAutoCache(auto, false)),
      tap(() => this.autosCache.clear()),
    );
  }

  updateAuto(
    id: string,
    autoLike: Partial<Auto>,
    imageFileList?: FileList,
  ): Observable<Auto> {
    const currentImages = autoLike.imagenes ?? [];

    return this.uploadImages(imageFileList).pipe(
      map((imageNames) => ({
        ...autoLike,
        imagenes: [...currentImages, ...imageNames],
      })),
      switchMap((updatedAuto) =>
        this.http.patch<Auto>(`${baseUrl}/autos/${id}`, updatedAuto),
      ),
      tap((auto) => this.updateAutoCache(auto)),
    );
  }

  cambiarEstadoAuto(id: string, estado: EstadoAuto): Observable<Auto> {
    return this.http.patch<Auto>(`${baseUrl}/autos/${id}/estado`, { estado }).pipe(
      tap((auto) => this.updateAutoCache(auto)),
    );
  }

  toggleFavorito(id: string): Observable<Auto> {
    return this.http.patch<Auto>(`${baseUrl}/autos/${id}/favorito`, {}).pipe(
      tap((auto) => this.updateAutoCache(auto)),
    );
  }

  getMarcas(): Observable<MarcaResponse> {
    return this.http.get<MarcaResponse>(`${baseUrl}/autos/marcas`);
  }

  // Método específico para obtener autos públicos (sin autenticación)
  // Usado en la página pública del sitio
  getAutosPublicos(): Observable<AutosResponse> {
    const key = 'autos-publicos';
    
    if (this.autosCache.has(key)) {
      return of(this.autosCache.get(key)!);
    }

    return this.http
      .get<{message: string; total: number; autos: Auto[]}>(`${baseUrl}/publico/autos`)
      .pipe(
        // Transformar la respuesta del backend al formato esperado por el frontend
        map(backendResponse => ({
          autos: backendResponse.autos,
          count: backendResponse.total,
          pages: Math.ceil(backendResponse.total / 12) // Asumiendo 12 por página para cálculo simple
        })),
        tap((resp) => console.log('Autos públicos response:', resp)),
        tap((resp) => this.autosCache.set(key, resp))
      );
  }

  updateAutoCache(auto: Auto, updateAllCache = true) {
    const autoId = auto.id;
    this.autoCache.set(autoId, auto);
    
    if (updateAllCache) {
      this.autosCache.forEach((cache) => {
        cache.autos = cache.autos.map((currentAuto) =>
          currentAuto.id === autoId ? auto : currentAuto,
        );
      });
    }
  }

  uploadImages(images?: FileList): Observable<string[]> {
    if (!images || images.length === 0) return of([]);
    const uploadObservables = Array.from(images).map((image) => this.uploadImage(image));
    return forkJoin(uploadObservables).pipe(tap((imageNames) => console.log('Uploaded images:', imageNames)));
  }

  uploadImage(imageFile: File): Observable<string> {
    const formData = new FormData();
    formData.append('file', imageFile);
    return this.http
      .post<{ fileName: string }>(`${baseUrl}/files/auto`, formData)
      .pipe(map((resp) => resp.fileName));
  }

  clearCache() {
    this.autosCache.clear();
    this.autoCache.clear();
  }
}