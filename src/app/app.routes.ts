import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '**',
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },

  {
    path: 'transcription',
    loadComponent: () => import('./components/transcription/transcription.component').then(m => m.TranscriptionComponent)

  }

];
