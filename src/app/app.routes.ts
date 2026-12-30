import { Routes } from '@angular/router';

import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'kanban',
    pathMatch: 'full'
  },

  {
    path: '',
    canActivateChild: [guestGuard],

    loadComponent: () =>
      import('./layouts/auth-layout/auth-layout.component')
        .then(m => m.AuthLayoutComponent),

    children: [

      {
        path: 'login',
        title: 'Login | Nemeia.Kanban',

        loadComponent: () =>
          import('./features/auth/login/login.component')
            .then(m => m.LoginComponent)
      },

      {
        path: 'register',
        title: 'Register | Nemeia.Kanban',

        loadComponent: () =>
          import('./features/auth/register/register.component')
            .then(m => m.RegisterComponent)
      }

    ]
  },

  {
    path: 'kanban',

    canActivate: [authGuard],
    canActivateChild: [authGuard],

    loadComponent: () =>
      import('./layouts/main-layout/main-layout.component')
        .then(m => m.MainLayoutComponent),

    children: [

      {
        path: '',
        title: 'Board | Nemeia.Kanban',

        loadComponent: () =>
          import('./features/kanban/pages/board/board.component')
            .then(m => m.BoardComponent)
      }

    ]
  },

  {
    path: '**',
    redirectTo: 'kanban'
  }

];
