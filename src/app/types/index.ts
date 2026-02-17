// API Types
export interface AIRequest {
  query: string;
  language?: string;
  context?: Record<string, any>;
}

export interface AIResponse {
  response: string;
  tokensUsed?: number;
  model?: string;
}

export interface ErrorResponse {
  error: string;
}

// RSVP Reader Types
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface UserSettings {
  language: 'en' | 'es';
  defaultWPM: number;
  fontSize: 'small' | 'medium' | 'large';
  theme: 'dark' | 'light';
}

export interface ReadingSession {
  messageId: string;
  currentWordIndex: number;
  isPlaying: boolean;
  wpm: number;
}
