import { Injectable } from '@angular/core';
import { NoteItem } from '../interface/NoteItem';

@Injectable({
  providedIn: 'root'
})
export class NotesService {

  private notes: NoteItem[] = [];
  private selectedNote: NoteItem | null = null;

  addNote(note: NoteItem) {
    this.notes.unshift(note);
  }

  getNotes(): NoteItem[] {
    return this.notes;
  }

  setSelectedNote(note: NoteItem) {
    this.selectedNote = note;
  }

  getSelectedNote(): NoteItem | null {
    return this.selectedNote;
  }
}
