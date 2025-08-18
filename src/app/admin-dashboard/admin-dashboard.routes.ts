import { Routes } from '@angular/router';
import { AdminDashboardLayoutComponent } from './layouts/admin-dashboard-layout/admin-dashboard-layout.component';
import { AutoAdminPageComponent } from './pages/auto-admin-page/auto-admin-page.component';
import { AutosAdminPageComponent } from './pages/autos-admin-page/autos-admin-page.component';

export const adminDashboardRoutes: Routes = [
  {
    path: '',
    component: AdminDashboardLayoutComponent,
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
