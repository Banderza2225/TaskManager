import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'add-task',
    loadComponent: () => import('./add-task/add-task.page').then( m => m.AddTaskPage)
  },
  {
    path: 'edit-task/:id',
    loadComponent: () => import('./edit-task/edit-task.page').then( m => m.EditTaskPage)
  },
  {
    path: 'task-detail/:id',
    loadComponent: () => import('./task-detail/task-detail.page').then( m => m.TaskDetailPage)
  },
  {
    path: 'settings',
    loadComponent: () => import('./settings/settings.page').then( m => m.SettingsPage)
  },
];
