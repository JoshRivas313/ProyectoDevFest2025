export function detectLanguage(text: string): string {
  if (!text || text.trim().length === 0) {
    return "Desconocido";
  }

  text = text.toLowerCase();

  const spanishWords = ['hola', 'años', 'doctor', 'ayer', 'dolor', 'paciente', 'síntoma', 'consulta'];
  const englishWords = ['hello', 'pain', 'yesterday', 'doctor', 'stomach', 'name', 'feel'];
  const frenchWords  = ['bonjour', 'douleur', 'hier', 'nom', 'patient'];
  const portugueseWords = ['olá', 'nome', 'dor', 'ontem', 'paciente'];

  const score = {
    es: 0,
    en: 0,
    fr: 0,
    pt: 0
  };

  for (const w of spanishWords) if (text.includes(w)) score.es++;
  for (const w of englishWords) if (text.includes(w)) score.en++;
  for (const w of frenchWords) if (text.includes(w)) score.fr++;
  for (const w of portugueseWords) if (text.includes(w)) score.pt++;

  const max = Math.max(score.es, score.en, score.fr, score.pt);

  if (max === 0) return "Desconocido";
  if (max === score.es) return "Español";
  if (max === score.en) return "Inglés";
  if (max === score.fr) return "Francés";
  if (max === score.pt) return "Portugués";

  return "Desconocido";
}
