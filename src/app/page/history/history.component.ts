import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { NotesService } from '../../core/service/notes-service.';
import { NoteItem } from '../../core/interface/NoteItem';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, MatIcon],
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.css']
})


export class HistoryComponent implements OnInit {

   recentNotes$: Observable<NoteItem[]> = new Observable<NoteItem[]>();

   constructor(
    private router: Router,
    private notesService: NotesService
  ) {}

  ngOnInit() {
this.recentNotes$ = this.notesService.notes$;
  }

  viewNote(note: NoteItem) {
  this.notesService.setSelectedNote(note);
  this.router.navigate(['/view-transcription']);
}



}
