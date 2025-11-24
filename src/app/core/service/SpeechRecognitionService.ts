import { francAll } from 'franc-min';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SpeechRecognitionService {
  // ... constructor y otros métodos

  public detectLanguage(text: string): string {
    if (!text || text.trim().length < 5) {
        return "Desconocido";
    }

    // Códigos ISO 639-3
    const supportedLanguages = [
        'spa', // Español
        'eng', // Inglés
        'fra', // Francés
        'por'  // Portugués
    ];

    // USAR 'whitelist' y 'minLength'
    const results = francAll(text, {
        whitelist: supportedLanguages,
        minLength: 5
    }as any);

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
