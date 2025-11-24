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
 
  // 💡 Ajuste B: Aseguramos que el contador comience después de los mocks
  private counter: number = MOCK_NOTES.length > 0 ? MOCK_NOTES[MOCK_NOTES.length - 1].idItem + 1 : 1;

  constructor() {
   
  }

  addNote(note: Omit<NoteItem, "idItem">) {
    const newNote: NoteItem = {
      idItem: this.counter++,
      ...note
    };

    // Es vital que 'this.notes' se modifique antes de llamar a .next()
    this.notes.unshift(newNote);
    this.notesSubject.next(this.notes);
  }

  /**
   * @deprecated Usar notes$ en lugar de este método para obtener el estado actual.
   */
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
