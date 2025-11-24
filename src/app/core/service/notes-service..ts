import { Injectable } from '@angular/core';
import { NoteItem } from '../interface/NoteItem';
import { BehaviorSubject, Observable } from 'rxjs';
import { MOCK_NOTES } from '../../mocks/mock-notes';

@Injectable({
  providedIn: 'root'
})
export class NotesService {

  private notes: NoteItem[] = MOCK_NOTES;
 
  private notesSubject = new BehaviorSubject<NoteItem[]>(this.notes);
 
  public notes$: Observable<NoteItem[]> = this.notesSubject.asObservable();

  private selectedNote: NoteItem | null = null;
  private counter: number = 1;

  constructor() {
    this.notesSubject.next(this.notes);
  }

  addNote(note: Omit<NoteItem, "idItem">) {
    const newNote: NoteItem = {
      idItem: this.counter++,
      ...note
    };

    this.notes.unshift(newNote);

    this.notesSubject.next(this.notes);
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
