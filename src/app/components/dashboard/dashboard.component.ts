import { Component } from '@angular/core';
import { MatIcon } from "@angular/material/icon";
import { CommonModule } from '@angular/common';
import { HistoryComponent } from "../history/history.component";
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  imports: [MatIcon, CommonModule, HistoryComponent]
})
export class DashboardComponent {

constructor(private router: Router) {}


  navigateToTranscription() {
    this.router.navigate(['/transcription']); // Redirige a la página de transcripción
  }

}
