import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, Mic  } from 'lucide-angular';
import { Router } from '@angular/router';


@Component({
  selector: 'app-transcription',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule  ],
  templateUrl: './transcription.component.html',
  styleUrls: ['./transcription.component.css']
})
export class TranscriptionComponent {
  readonly Mic = Mic;

  isRecording = false;
  transcriptionText = '';

    constructor(private router: Router) {}
  

  toggleRecording() {
    this.isRecording = !this.isRecording;

    if (this.isRecording) {
      this.startRecording();
    } else {
      this.stopRecording();
    }
  }

  startRecording() {
    console.log('Grabación iniciada...');
    this.transcriptionText = '';
  }

  stopRecording() {
    console.log('Grabación detenida...');
  }

  saveTranscription() {
    console.log('Transcripción guardada:', this.transcriptionText);
    this.router.navigate(['/dashboard']);
  }
}
