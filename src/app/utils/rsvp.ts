// RSVP utility functions

/**
 * Calculate the Optimal Recognition Point (ORP) for a word
 * The ORP is the character position that readers should focus on for fastest reading
 */
export const calculateORP = (word: string): number => {
  const length = word.length;
  if (length <= 1) return 0;
  if (length <= 5) return 1;
  if (length <= 9) return 2;
  if (length <= 13) return 3;
  return Math.floor(length / 3);
};

/**
 * Tokenize text into words for RSVP display
 */
export const tokenizeText = (text: string): string[] => {
  return text.split(/\s+/).filter(Boolean);
};

/**
 * Translations for the RSVP Reader interface
 */
export const translations = {
  en: {
    rsvpMode: 'Reader',
    historyMode: 'History',
    settings: 'Settings',
    send: 'Send',
    inputPlaceholder: 'Ask me anything...',
    wpm: 'WPM',
    welcomeMessage: `Hello! I'm Claude. This RSVP reader displays text one word at a time in a fixed position. Ask me anything to see how it works!`,
  },
  es: {
    rsvpMode: 'Lector',
    historyMode: 'Historial',
    settings: 'Configuración',
    send: 'Enviar',
    inputPlaceholder: 'Pregúntame lo que quieras...',
    wpm: 'PPM',
    welcomeMessage: `¡Hola! Soy Claude. Este lector RSVP muestra el texto palabra por palabra en una posición fija. ¡Pregúntame lo que quieras para ver cómo funciona!`,
  }
};
