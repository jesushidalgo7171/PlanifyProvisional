import { Routes } from '@angular/router';

import { HomeComponent } from './components/home/home.component';

import { LoginComponent } from './components/auth/login/login.component';
import { SinginComponent } from './components/auth/sigin/sigin.component';

import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ProfileComponent } from './components/dashboard/profile/profile.component';
import { StatsComponent } from './components/dashboard/stats/stats.component';

import { TaskListComponent } from './components/task/task-list/task-list.component';
import { TaskformComponent } from './components/task/task-form/task-form.component';

export const routes: Routes = [
  { path: 'home', component: HomeComponent },

  { path: 'login', component: LoginComponent },
  { path: 'singin', component: SinginComponent },

  { path: 'tasks', component: TaskListComponent },
  { path: 'new', component: TaskformComponent },
  { path: 'edit/:id', component: TaskformComponent }, 

  {
    path: 'dashboard',
    component: DashboardComponent,
    children: [
      { path: 'profile', component: ProfileComponent }, 
      { path: 'stats', component: StatsComponent }      
    ]
  },

  { path: '', component: HomeComponent },
  { path: '**', component: HomeComponent }
];
