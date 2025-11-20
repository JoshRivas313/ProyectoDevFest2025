import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: 'transcription',
    loadComponent: () => import('./components/transcription/transcription.component').then(m => m.TranscriptionComponent)
  },

  {
    path: 'history',
    loadComponent: () => import('./components/history/history.component').then(m => m.HistoryComponent)
  },

  {
    path: '**',
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent)
  }
];
