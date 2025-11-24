import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
// Importamos StopCircle para el estado de grabación
import { LucideAngularModule, Mic, MicOff, StopCircle } from 'lucide-angular';
import { francAll } from "franc-min";
import { NotesService } from '../../core/service/notes-service.';
import { detectLanguage } from '../../core/utils/language-detector';

@Component({
  selector: 'app-transcription',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  // ¡Hemos quitado styleUrls!
  templateUrl: './transcription.component.html',
})
export class TranscriptionComponent implements OnDestroy {

  readonly Mic = Mic;
  readonly StopCircle = StopCircle; // Usamos este para el botón de Stop

  recognition: any;
  isRecording = false;
  transcriptionText = '';
  detectedLanguage = 'unknown';

  constructor(
    private router: Router,
    private notesService: NotesService
  ) {
    this.initializeSpeechRecognition();
  }


  initializeSpeechRecognition() {
    const SpeechAPI =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechAPI) {
      alert('Tu navegador no soporta reconocimiento de voz.');
      return;
    }

    this.recognition = new SpeechAPI();
    this.recognition.lang = 'es-PE';
    this.recognition.interimResults = true;
    this.recognition.continuous = true;

    this.recognition.onresult = (event: any) => {
      let fullText = '';

      for (let i = 0; i < event.results.length; i++) {
        // Concatenamos para mantener el texto
        fullText += event.results[i][0].transcript + ' ';
      }

      this.transcriptionText = fullText.trim();
      this.detectLanguage(fullText);
    };

    this.recognition.onerror = (event: any) => {
      this.isRecording = false;
      console.error(event.error);
      // Detenemos la grabación en caso de error
      this.recognition.stop();
    };

    this.recognition.onend = () => {
      // Revisa si el usuario detuvo la grabación o si falló.
      // Si aún estamos en estado de grabación, reiniciamos (modo continuous).
      if (this.isRecording) {
        this.recognition.start();
      }
    };
  }

  detectLanguage(text: string) {
    const results = francAll(text).slice(0, 3);
    if (results.length > 0) {
      this.detectedLanguage = results[0][0];
    }
  }


  toggleRecording() {
    // Si ya estamos grabando, detenemos
    if (this.isRecording) {
      this.isRecording = false;
      this.recognition.stop();
    } else {
      // Si vamos a empezar a grabar, limpiamos y empezamos
      this.isRecording = true;
      this.transcriptionText = ''; // Limpiamos al inicio de una nueva grabación
      this.recognition.start();
    }
  }

  // Nuevo método para limpiar el texto
  clearTranscription() {
    this.transcriptionText = '';
    this.detectedLanguage = 'unknown';
  }

  saveTranscription() {
    if (!this.transcriptionText) return; // No guardar si está vacío

    const now = new Date();
    // Usar this.detectedLanguage ya actualizado por onresult
    const note = {
      date: now.toLocaleDateString(),
      time: now.toLocaleTimeString(),
      text: this.transcriptionText,
      language: this.detectedLanguage
    };

    this.notesService.addNote(note);
    this.router.navigate(['/dashboard']);
  }


  ngOnDestroy() {
    if (this.recognition && this.isRecording) {
        this.recognition.stop();
    }
  }
}
