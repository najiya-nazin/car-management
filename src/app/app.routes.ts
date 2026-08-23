import { Routes } from '@angular/router';
import { Dashboard } from './features/dashboard/dashboard';
import { authGuard } from './core/auth-guard';
import { UsersList } from './features/users/users-list/users-list';
import { UsersForm } from './features/users/users-form/users-form';
import { Login } from './features/users/login/login';
import { Analytics } from './features/analytics/analytics';

export const routes: Routes = [
  { path: 'login', component: Login },

  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard]
  },

  {
    path: 'users',
    component: UsersList
  },

  {
    path: 'users/add',
    component: UsersForm
  },

  {
    path: 'users/edit/:id',
    component: UsersForm
  },

  { path: 'analytics',
    component: Analytics
  },

  { path: '', redirectTo: 'login', pathMatch: 'full' }

];





