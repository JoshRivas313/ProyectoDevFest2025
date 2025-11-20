import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: 'transcription',
    loadComponent: () => import('./page/transcription/transcription.component').then(m => m.TranscriptionComponent)
  },

  {
    path: 'history',
    loadComponent: () => import('./page/history/history.component').then(m => m.HistoryComponent)
  },

  {
    path:'view-transcription',
    loadComponent: () => import('./page/view-transcription/view-transcription.component').then(m => m.ViewTranscriptionComponent)
  },

  {
    path: '**',
    loadComponent: () => import('./page/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },

  

];
