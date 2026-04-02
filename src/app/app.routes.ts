import { Routes } from '@angular/router';
import { authGuard, loginRedirectGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    canActivate: [loginRedirectGuard],
    loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'accounts',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/accounts/accounts.component').then(m => m.AccountsComponent)
  },
  {
    path: 'transactions',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/transactions/transactions.component').then(m => m.TransactionsComponent)
  },
  {
    path: 'policies',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/policies/policies.component').then(m => m.PoliciesComponent)
  },
  {
    path: 'claims',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/claims/claims.component').then(m => m.ClaimsComponent)
  },
  {
    path: 'transfers',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/transfers/transfers.component').then(m => m.TransfersComponent)
  },
  { path: '**', redirectTo: 'login' }
];
