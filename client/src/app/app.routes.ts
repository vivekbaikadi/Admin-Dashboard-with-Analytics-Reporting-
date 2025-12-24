

import { Routes } from '@angular/router';

import { LandingComponent } from './pages/landing/landing.component';
import { UsersLoginComponent } from './pages/users-login/users-login.component';
import { UsersSignupComponent } from './pages/users-signup/users-signup.component';

import { AdminLayoutComponent } from './pages/admin-layout/admin-layout.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { UserManagementComponent } from './pages/user-management/user-management.component';

import { AuthGuard } from './guards/auth.guard';
import { AdminGuard } from './guards/admin.guard';

export const routes: Routes = [
  /* ================= PUBLIC ROUTES ================= */
  {
    path: '',
    component: LandingComponent
  },
  {
    path: 'users-login',
    component: UsersLoginComponent
  },
  {
    path: 'users-signup',
    component: UsersSignupComponent
  },

  /* ================= ADMIN ROUTES ================= */
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [AuthGuard, AdminGuard],
    children: [
      {
        path: 'dashboard',
        component: AdminDashboardComponent
      },
      {
        path: 'users',
        component: UserManagementComponent
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      }
    ]
  },

  /* ================= FALLBACK ================= */
  {
    path: '**',
    redirectTo: ''
  }
];
