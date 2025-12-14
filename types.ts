export interface HistoryItem {
  id: string;
  original: string;
  translated: string;
  timestamp: number;
  fromLang?: string;
  toLang?: string;
}

export interface Phrase {
  id: string;
  category: string;
  original: string; // Sarawak Language
  translated: string; // Tamil
  romanized: string; // Romanized Tamil
  audioOriginal?: string; // Path to local audio file for Sarawak
  audioTranslated?: string; // Path to local audio file for Tamil
}

export interface SettingsState {
  darkMode: boolean;
  offlineMode: boolean; // Visual only in settings, actual logic in App
  fontSize: 'small' | 'medium' | 'large';
  autoPlayAudio: boolean;
}

export type Tab = 'translate' | 'phrasebook' | 'history' | 'settings';