import { Component, OnInit } from '@angular/core'; // Añadimos OnInit
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NotesService } from '../../core/service/notes-service.';
import { NoteData } from '../../core/interface/NoteData';
import { MatIcon } from "@angular/material/icon"; // Asumo que NoteData fue una interfaz creada para el TS

@Component({
  selector: 'app-view-transcription',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIcon],
  templateUrl: './view-transcription.component.html',
  // Eliminamos styleUrls
})
export class ViewTranscriptionComponent implements OnInit { // Implementamos OnInit

  constructor(
    private router: Router,
    private notesService: NotesService
  ) {}

  // Asumo que tu interfaz real es NoteItem, pero mantengo noteData para la estructura.
  noteData: any = { // Usamos 'any' o NoteItem para evitar error de tipado con la interfaz no provista
    idItem: 0,
    date: '',
    time: '',
    lenguaje: ''
  };

  transcriptionText = '';

  ngOnInit() {
    const note = this.notesService.getSelectedNote();

    if (!note) {
      console.warn('No hay nota seleccionada');
      this.router.navigate(['/dashboard']);
      return;
    }

    // Mapeo de datos
    this.noteData = {
      idItem: note.idItem,
      date: note.date,
      time: note.time,
      lenguaje: note.language ?? 'Desconocido'
    };

    this.transcriptionText = note.text;
  }

  cancel() {
    // Al cancelar, podría ser buena práctica preguntar si hay cambios sin guardar
    this.router.navigate(['/dashboard']);
  }

  saveChanges() {
    // 1. Llama al servicio para guardar la edición
    // this.notesService.updateNote(this.noteData.idItem, this.transcriptionText);

    // 2. Navega
    this.router.navigate(['/dashboard']);
  }
}
