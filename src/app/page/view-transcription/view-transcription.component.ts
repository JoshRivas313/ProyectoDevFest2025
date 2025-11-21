import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NotesService } from '../../core/service/notes-service.';

@Component({
  selector: 'app-view-transcription',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './view-transcription.component.html',
  styleUrls: ['./view-transcription.component.css']
})
export class ViewTranscriptionComponent {

  constructor(
    private router: Router,
    private notesService: NotesService
  ) {}

  noteData = {
    idItem: 0,
    date: '',
    time: ''
  };

  transcriptionText = '';

  ngOnInit() {
    const note = this.notesService.getSelectedNote();

    if (!note) {
      console.warn('No hay nota seleccionada');
      this.router.navigate(['/dashboard']);
      return;
    }

    this.noteData = {
      idItem: note.idItem,
      date: note.date,
      time: note.time
    };

    this.transcriptionText = note.text;
  }

  cancel() {
    console.log('Edición cancelada');
    this.router.navigate(['/dashboard']);
  }

  saveChanges() {
    console.log('Cambios guardados:', this.transcriptionText);
    this.router.navigate(['/dashboard']);
  }
}
