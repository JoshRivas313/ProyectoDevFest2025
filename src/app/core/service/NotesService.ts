import { Injectable } from '@angular/core';
import { NoteItem } from '../interface/NoteItem';

@Injectable({
  providedIn: 'root'
})

export class NotesService {

  private notes: NoteItem[] = [];

  constructor() {}

  addNote(note: NoteItem) {
    this.notes.unshift(note);
  }

  getNotes(): NoteItem[] {
    return this.notes;
  }
  
}
