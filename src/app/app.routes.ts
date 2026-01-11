import { Routes } from '@angular/router';

import { LoginComponent } from './components/auth/login/login.component';
import { SinginComponent } from './components/auth/sigin/sigin.component';

import { HomeComponent } from './components/home/home.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';

import { TaskListComponent } from './components/task/task-list/task-list.component';
import { TaskformComponent } from './components/task/task-form/task-form.component';

import { ProfileComponent } from './components/dashboard/profile/profile.component';
import { StatsComponent } from './components/dashboard/stats/stats.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  { path: 'login', component: LoginComponent },
  { path: 'singin', component: SinginComponent },

  { path: 'home', component: HomeComponent },

  {
    path: 'dashboard',
    component: DashboardComponent,
    children: [
      { path: 'profile', component: ProfileComponent },
      { path: 'stats', component: StatsComponent },
      { path: '', redirectTo: 'profile', pathMatch: 'full' }
    ]
  },

  { path: 'tasks', component: TaskListComponent },
  { path: 'new', component: TaskformComponent },
  { path: 'edit/:id', component: TaskformComponent },

  { path: '**', redirectTo: 'home' }
];
