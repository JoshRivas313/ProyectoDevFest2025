import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { SpeechRecognitionService } from '../../core/service/SpeechRecognitionService';
import { NoteItem } from '../../core/interface/NoteItem';
import { NotesService } from '../../core/service/notes-service.';
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'app-transcription',
  standalone: true,
  templateUrl: './transcription.component.html',
  styleUrls: ['./transcription.component.css'],
  imports: [MatIcon , CommonModule, FormsModule ]
})
export class TranscriptionComponent implements OnInit, OnDestroy {
  // Estado de la UI
  isRecording: boolean = false;
  transcriptionText: string = 'Pulsa el botón del micrófono para comenzar a grabar...';

  // Variables de control de datos
  private finalTranscript: string = '';
  private subscription: Subscription = new Subscription();
detectedLanguage: any;

  constructor(
    private speechService: SpeechRecognitionService,
    private notesService: NotesService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // 1. Suscribirse a la transcripción en curso (para mostrar en la UI)
    this.subscription.add(
      this.speechService.liveTranscript$.subscribe(text => {
        // Se actualiza la UI con el texto mientras el usuario habla
        this.transcriptionText = text || 'Escuchando...';
      })
    );

    // 2. Suscribirse al resultado final cuando se detiene la grabación
    this.subscription.add(
      this.speechService.finalTranscript$.subscribe(text => {
        if (text) {
          this.finalTranscript = text;
          this.transcriptionText = text; // Muestra el texto final en el área de edición

          this.saveNote(); // Llama a la lógica de guardado automáticamente
        }
      })
    );
  }

  /**
   * Alterna entre iniciar y detener la grabación.
   */
  toggleRecording(): void {
    if (this.isRecording) {
      this.stopRecording();
    } else {
      this.startRecording();
    }
  }

  /**
   * Inicia el reconocimiento de voz.
   */
  startRecording(): void {
    try {
      this.isRecording = true;
      this.finalTranscript = '';
      this.transcriptionText = 'Grabando... Hable ahora...';
      this.speechService.start();
    } catch (error) {
      console.error('Error al iniciar la grabación:', error);
      this.isRecording = false;
      this.transcriptionText = 'Error al iniciar el micrófono.';
      // Aquí se podría usar la Síntesis de Voz para notificar el error
    }
  }

  /**
   * Detiene el reconocimiento de voz.
   */
  stopRecording(): void {
    this.isRecording = false;
    this.speechService.stop();
    this.transcriptionText = 'Grabación finalizada. Procesando...';
  }

  /**
   * Guarda la nota una vez que el servicio retorna el texto final.
   */
  saveNote(): void {
    if (!this.finalTranscript) {
      this.transcriptionText = 'No se detectó voz. Inténtalo de nuevo.';
      return;
    }

    // 1. Detectar el idioma usando el servicio
    const detectedLanguage = this.speechService.detectLanguage(this.finalTranscript);

    // 2. Crear el objeto de la nota
    const newNote: NoteItem = {
      // idItem se generaría en NotesService
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
      language: detectedLanguage,
      text: this.finalTranscript,
      idItem: 0 // Placeholder, NotesService lo asignará
    };

    // 3. Guardar en el servicio de notas
    this.notesService.addNote(newNote);


    this.router.navigate(['/dashboard']);
  }

  ngOnDestroy(): void {
    // Asegurarse de liberar recursos y suscripciones
    this.subscription.unsubscribe();
    if (this.isRecording) {
      this.speechService.stop(); // Detener si el usuario navega mientras está activo
    }
  }
}
