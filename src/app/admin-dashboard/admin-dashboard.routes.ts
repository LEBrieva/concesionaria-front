import { Routes } from '@angular/router';
import { AdminDashboardLayoutComponent } from './layouts/admin-dashboard-layout/admin-dashboard-layout.component';
import { AutoAdminPageComponent } from './pages/auto-admin-page/auto-admin-page.component';
import { AutosAdminPageComponent } from './pages/autos-admin-page/autos-admin-page.component';
import { IsAdminGuard } from '@auth/guards/is-admin.guard';

export const adminDashboardRoutes: Routes = [
  {
    path: '',
    component: AdminDashboardLayoutComponent,
    // canMatch: [IsAdminGuard], // Temporalmente deshabilitado
    children: [
      {
        path: 'autos',
        component: AutosAdminPageComponent,
      },
      {
        path: 'auto/:id',
        component: AutoAdminPageComponent,
      },
      {
        path: '**',
        redirectTo: 'autos',
      },
    ],
  },
];

export default adminDashboardRoutes;
