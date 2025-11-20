import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

// Lucide Icons
import { LucideAngularModule, Mic, MicOff } from 'lucide-angular';

import { NotesService } from '../../core/service/notes-service.';
import { NoteItem } from '../../core/interface/NoteItem';
// Para tipar eventos de error de SpeechRecognition
import { SpeechRecognitionErrorEvent } from '../../core/interface/SpeechRecognitionErrorEvent';

@Component({
  selector: 'app-transcription',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    LucideAngularModule
  ],
  templateUrl: './transcription.component.html',
  styleUrls: ['./transcription.component.css'],
})
export class TranscriptionComponent implements OnDestroy {

  readonly Mic = Mic;
  readonly MicOff = MicOff;

  recognition: any;
  isRecording = false;
  transcriptionText = '';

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

    // Resultado de la transcripción
    this.recognition.onresult = (event: any) => {
      let text = '';

      for (let i = 0; i < event.results.length; i++) {
        text += event.results[i][0].transcript;
      }

      this.transcriptionText = text;
    };

    // Manejo de errores
    this.recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      console.error('SpeechRecognition error:', event);

      switch (event.error) {
        case 'no-speech':
          alert('No se detectó voz.');
          break;

        case 'audio-capture':
          alert('No hay micrófono disponible.');
          break;

        case 'not-allowed':
          alert('Permiso denegado.');
          break;

        default:
          alert('Error inesperado: ' + event.error);
      }

      this.isRecording = false;
    };

    this.recognition.onend = () => {
      if (this.isRecording) this.recognition.start();
    };
  }

  toggleRecording() {
    this.isRecording = !this.isRecording;

    if (this.isRecording) {
      this.startRecording();
    } else {
      this.stopRecording();
    }
  }

  startRecording() {
    this.transcriptionText = '';
    this.recognition.start();
  }

  stopRecording() {
    this.recognition.stop();
  }

  saveTranscription() {
    const now = new Date();

    const note: NoteItem = {
      date: now.toLocaleDateString('es-PE'),
      time: now.toLocaleTimeString('es-PE'),
      text: this.transcriptionText
    };

    this.notesService.addNote(note);

    console.log('Nota guardada:', note);

    this.router.navigate(['/dashboard']);
  }

  ngOnDestroy() {
    if (this.recognition) this.recognition.stop();
  }
}
