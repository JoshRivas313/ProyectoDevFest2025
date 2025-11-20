import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-view-transcription',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './view-transcription.component.html',
  styleUrls: ['./view-transcription.component.css']
})
export class ViewTranscriptionComponent {

  
  constructor(private router: Router) {}

  // Datos simulados
  noteData = {
    date: '15 de Julio, 2024',
    time: '10:30 AM'
  };

  transcriptionText = `Paciente masculino de 45 años, Juan Pérez...`;

  cancel() {
    console.log('Edición cancelada');
    this.router.navigate(['/dashboard']);
  }

  saveChanges() {
    console.log('Cambios guardados:', this.transcriptionText);
    this.router.navigate(['/dashboard']);
  }

}
