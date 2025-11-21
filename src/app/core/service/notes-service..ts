import { Injectable } from '@angular/core';
import { NoteItem } from '../interface/NoteItem';

@Injectable({
  providedIn: 'root'
})
export class NotesService {

  private notes: NoteItem[] = [];
  private selectedNote: NoteItem | null = null;

  private counter: number = 1; 

  constructor() {}

  addNote(note: Omit<NoteItem, 'idItem'>) {
    const newNote: NoteItem = {
      ...note,
      idItem: this.counter++   
    };

    this.notes.unshift(newNote);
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
