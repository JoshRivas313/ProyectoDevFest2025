import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LucideAngularModule, Mic, MicOff } from 'lucide-angular';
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
  styleUrls: ['./transcription.component.css']
})
export class TranscriptionComponent implements OnDestroy {

 
  readonly Mic = Mic;
  readonly MicOff = MicOff;

  recognition: any;
  isRecording: boolean = false;
  transcriptionText: string = '';

  constructor(private router: Router) {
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
      let text = '';

      for (let i = 0; i < event.results.length; i++) {
        text += event.results[i][0].transcript;
      }

      this.transcriptionText = text;
    };

   
    this.recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      console.error('SpeechRecognition error:', event);

      switch (event.error) {
        case 'no-speech':
          alert('No se detectó voz. Intenta hablar más fuerte.');
          break;

        case 'audio-capture':
          alert('No se detectó un micrófono disponible.');
          break;

        case 'not-allowed':
          alert('Permiso denegado. Activa el micrófono.');
          break;

        default:
          alert('Error inesperado: ' + event.error);
      }

      this.isRecording = false;

    };

    
    this.recognition.onend = () => {
      if (this.isRecording) {
        // Chrome detiene solo → reiniciamos
        this.recognition.start();
      }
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
    console.log('🎙 Grabación iniciada...');
  }

  stopRecording() {
    this.recognition.stop();
    console.log('🛑 Grabación detenida...');
  }


  saveTranscription() {
    console.log('Transcripción guardada:', this.transcriptionText);
    this.router.navigate(['/dashboard']);
  }

 
  ngOnDestroy() {
    if (this.recognition) this.recognition.stop();
  }

}
