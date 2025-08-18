import { inject } from '@angular/core';
import { CanMatchFn, Route, Router, UrlSegment } from '@angular/router';
import { AuthService } from '@auth/services/auth.service';
import { firstValueFrom } from 'rxjs';

export const IsAdminGuard: CanMatchFn = async (
  route: Route,
  segments: UrlSegment[]
) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  console.log('🛡️ IsAdminGuard executing:', {
    currentStatus: authService.authStatus(),
    isAdmin: authService.isAdmin(),
    hasToken: !!authService.token()
  });
  
  // Si ya está autenticado localmente, no hacer checkStatus
  if (authService.authStatus() === 'authenticated') {
    console.log('✅ Already authenticated locally');
    
    if (authService.isAdmin()) {
      console.log('✅ Admin access granted');
      return true;
    } else {
      console.log('❌ Not admin, redirecting to home');
      router.navigate(['/']);
      return false;
    }
  }
  
  // Solo hacer checkStatus si no está autenticado localmente
  if (authService.authStatus() === 'checking' || authService.authStatus() === 'not-authenticated') {
    console.log('🔍 Checking authentication status...');
    
    try {
      await firstValueFrom(authService.checkStatus());
      
      if (authService.isAdmin()) {
        console.log('✅ Admin verified via checkStatus');
        return true;
      }
      
      if (authService.authStatus() === 'authenticated') {
        console.log('❌ Authenticated but not admin');
        router.navigate(['/']);
        return false;
      }
    } catch (error) {
      console.log('❌ CheckStatus failed:', error);
    }
  }
  
  // Si llegamos aquí, redirigir al login
  console.log('❌ Redirecting to login');
  router.navigate(['/auth/login']);
  return false;
};
