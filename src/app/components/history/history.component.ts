import { Component } from '@angular/core';
import { MatIcon } from "@angular/material/icon";
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';  // Importando Router para la navegación

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, MatIcon],
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.css']
})
export class HistoryComponent {

  recentNotes = [
    { name: 'Juan Pérez', date: '15 de Julio, 2024 - 10:30 AM' },
    { name: 'María García', date: '14 de Julio, 2024 - 02:15 PM' },
    { name: 'Carlos Rodríguez', date: '14 de Julio, 2024 - 09:00 AM' },
    { name: 'Juan Pérez', date: '15 de Julio, 2024 - 10:30 AM' },
    { name: 'María García', date: '14 de Julio, 2024 - 02:15 PM' },
    { name: 'Carlos Rodríguez', date: '14 de Julio, 2024 - 09:00 AM' },
    { name: 'Juan Pérez', date: '15 de Julio, 2024 - 10:30 AM' },
    { name: 'María García', date: '14 de Julio, 2024 - 02:15 PM' },
    { name: 'Carlos Rodríguez', date: '14 de Julio, 2024 - 09:00 AM' },
  ];

  constructor(private router: Router) {}

  viewNote(note: any) {
    console.log('Editando nota:', note);
    this.router.navigate(['/edit', note.name]);
  }

  // Método para eliminar una nota
  deleteNote(note: any) {
    console.log('Eliminando nota:', note);
    const index = this.recentNotes.indexOf(note);
    if (index > -1) {
      this.recentNotes.splice(index, 1);
    }
  }
}
