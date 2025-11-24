import { NoteItem } from '../core/interface/NoteItem';

export const MOCK_NOTES: NoteItem[] = [
    {
        idItem: 1,
        date: '24/11/2025',
        time: '10:30 AM',
        text: 'El paciente masculino de 55 años presenta dolor agudo en el cuadrante superior derecho desde hace 48 horas. Se recomienda ecografía urgente para descartar colelitiasis. La presión arterial es de 140/90.',
        language: 'es',
        languageScore: 0.98
    },
    {
        idItem: 2,
        date: '23/11/2025',
        time: '04:15 PM',
        text: 'The patient complained of severe stomach pain, stating they had a fever the night before. Administered 10mg of morphine. Scheduled a follow-up appointment for next Tuesday.',
        language: 'en',
        languageScore: 0.95
    },
    {
        idItem: 3,
        date: '22/11/2025',
        time: '09:00 AM',
        text: 'La douleur a commencé après le dîner. Le patient est stable mais nécessite une surveillance nocturne. Nous avons noté une légère élévation de la troponine.',
        language: 'fr',
        languageScore: 0.92
    },



];
