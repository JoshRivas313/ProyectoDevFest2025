import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { NotesService } from '../../core/service/notes-service.';
import { NoteItem } from '../../core/interface/NoteItem';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, MatIcon],
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.css']
})


export class HistoryComponent {

  recentNotes: NoteItem[] = [];

  constructor(
    private router: Router,
    private notesService: NotesService
  ) {}

  ngOnInit() {
    this.recentNotes = this.notesService.getNotes();
  }

  viewNote(note: NoteItem) {
  this.notesService.setSelectedNote(note);
  this.router.navigate(['/view-transcription']);
}


  deleteNote(note: any) {
    const index = this.recentNotes.indexOf(note);
    if (index !== -1) this.recentNotes.splice(index, 1);
  }
}
