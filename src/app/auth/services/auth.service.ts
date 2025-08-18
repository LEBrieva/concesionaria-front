import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { environment } from 'src/environments/environment';
import { User } from '@auth/interfaces/user.interface';
import { AuthResponse } from '@auth/interfaces/auth-response.interface';
import { Observable, catchError, map, of, tap } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';

type AuthStatus = 'checking' | 'authenticated' | 'not-authenticated';

const baseUrl = environment.baseUrl;

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _authStatus = signal<AuthStatus>('checking');
  private _user = signal<User | null>(null);
  private _token = signal<string | null>(localStorage.getItem('token'));

  private http = inject(HttpClient);

  checkStatusResource = rxResource({
    loader: () => this.checkStatus(),
  });

  //El computed es una signal de solo lectura
  authStatus = computed<AuthStatus>(() => {
    if (this._authStatus() === 'checking') return 'checking';
    if (this._user()) return 'authenticated';
    return 'not-authenticated';
  });

  user = computed<User | null>(() => this._user());
  token = computed<string | null>(() => this._token());
  isAdmin = computed(() => this._user()?.rol === 'ADMIN' || false);

  login(email: string, password: string): Observable<boolean> {
    return this.http
      .post<AuthResponse>(`${baseUrl}/auth/login`, {
        email,
        password,
      })
      .pipe(
        map((response) => this.handleAuthSuccess(response)),
        catchError((error: any) => this.handleAuthError(error))
      );
  }

  register(
    email: string,
    password: string,
    fullName: string
  ): Observable<boolean> {
    return this.http
      .post<AuthResponse>(`${baseUrl}/auth/register`, {
        email,
        password,
        fullName,
      })
      .pipe(
        map((response) => this.handleAuthSuccess(response)),
        catchError((error: any) => this.handleAuthError(error))
      );
  }

  checkStatus(): Observable<boolean> {
    const token = this._token() || localStorage.getItem('token');
    console.log('🔍 CheckStatus called:', {
      hasSignalToken: !!this._token(),
      hasLocalStorageToken: !!localStorage.getItem('token'),
      finalToken: token ? `${token.substring(0, 20)}...` : 'No token'
    });
    
    if (!token) {
      console.log('❌ No token found, logging out');
      this.logout();
      return of(false);
    }

    // Asegurar que el signal esté sincronizado con localStorage
    if (token && !this._token()) {
      console.log('🔄 Syncing token from localStorage to signal');
      this._token.set(token);
    }

    return this.http.get<AuthResponse>(`${baseUrl}/auth/check-status`).pipe(
      map((response) => this.handleAuthSuccess(response)),
      catchError((error: any) => {
        console.log('❌ CheckStatus error:', error);
        return this.handleAuthError(error);
      })
    );
  }

  logout() {
    this._authStatus.set('not-authenticated');
    this._user.set(null);
    this._token.set(null);
    localStorage.removeItem('token');
  }

  private handleAuthSuccess(response: AuthResponse): boolean {
    console.log('✅ Auth Success:', {
      user: response.user?.nombre,
      role: response.user?.rol,
      tokenPreview: response.token ? `${response.token.substring(0, 20)}...` : 'No token'
    });
    
    this._authStatus.set('authenticated');
    this._user.set(response.user);
    this._token.set(response.token);

    localStorage.setItem('token', response.token);
    return true;
  }

  private handleAuthError(error: any): Observable<boolean> {
    this.logout();
    return of(false);
  }
}
