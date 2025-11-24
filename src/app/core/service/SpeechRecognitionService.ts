import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { francAll } from 'franc-min';

// Declaración para evitar errores de TypeScript sobre las APIs del navegador
declare var webkitSpeechRecognition: any;

@Injectable({
  providedIn: 'root'
})
export class SpeechRecognitionService {
    // 1. Declarar los Subjects que emitirán los datos (NECESARIOS para el componente)
    private liveTranscriptSubject = new Subject<string>();
    private finalTranscriptSubject = new Subject<string>();

    // 2. Exponer los Subjects como Observables públicos ($)
    public liveTranscript$ = this.liveTranscriptSubject.asObservable();
    public finalTranscript$ = this.finalTranscriptSubject.asObservable();

    private recognition: any;
    public isListening: boolean = false;

    constructor() {
        this.initializeRecognition();
    }

    // 3. Método para inicializar el objeto de reconocimiento (Speech API)
    private initializeRecognition(): void {
        const SpeechRecognition = (window as any).SpeechRecognition || webkitSpeechRecognition;

        if (SpeechRecognition) {
            this.recognition = new SpeechRecognition();
            this.recognition.continuous = true;       // Permite múltiples resultados
            this.recognition.interimResults = true;   // Permite resultados provisionales (live)
            this.recognition.lang = 'es-ES';          // Establece el idioma de escucha (se puede mejorar)

            this.setupListeners();
        } else {
            console.error('Web Speech API no soportada en este navegador.');
            // Aquí podrías usar un BehaviorSubject para notificar el error a la UI
        }
    }

    // 4. Configurar los eventos de la API de Voz
    private setupListeners(): void {
        this.recognition.onstart = () => {
            this.isListening = true;
        };

        this.recognition.onresult = (event: any) => {
            let interimTranscript = '';
            let finalTranscript = '';

            for (let i = event.resultIndex; i < event.results.length; i++) {
                const transcript = event.results[i][0].transcript;
                if (event.results[i].isFinal) {
                    finalTranscript += transcript;
                } else {
                    interimTranscript += transcript;
                }
            }

            // Emitir transcripción en curso (liveTranscript$)
            this.liveTranscriptSubject.next(interimTranscript);

            // Si hay un resultado final, lo emitimos y detenemos la grabación automáticamente
            if (finalTranscript.length > 0) {
                this.finalTranscriptSubject.next(finalTranscript);
                this.stop();
            }
        };

        this.recognition.onerror = (event: any) => {
            console.error('Error de reconocimiento de voz:', event);
            this.isListening = false;
        };

        this.recognition.onend = () => {
            this.isListening = false;
        };
    }

    // MÉTODOS DE CONTROL PÚBLICOS
    public start(): void {
        if (this.recognition && !this.isListening) {
            this.recognition.start();
        }
    }

    public stop(): void {
        if (this.recognition && this.isListening) {
            this.recognition.stop();
        }
    }

    // TU MÉTODO DE DETECCIÓN DE IDIOMA (INTEGRADO AQUÍ)
    public detectLanguage(text: string): string {
        if (!text || text.trim().length < 5) {
            return "Desconocido";
        }

        const supportedLanguages = [
            'spa', 'eng', 'fra', 'por'
        ];

        // USAR 'whitelist' y 'minLength' con 'as any' para el error de tipado
        const results = francAll(text, {
            whitelist: supportedLanguages,
            minLength: 5
        } as any);

        if (results.length > 0) {
            const bestCode = results[0][0];

            switch (bestCode) {
                case 'spa': return 'Español';
                case 'eng': return 'Inglés';
                case 'fra': return 'Francés';
                case 'por': return 'Portugués';
                default: return 'Otro';
            }
        }

        return "Desconocido";
    }
}
