export interface SpeechSupportItem {
  id: string;
  category: 'question' | 'opinion' | 'impression' | 'humor';
  text: string;
}

export interface SpeechSupportResponse {
  questions: string[];
  opinions: string[];
  impressions: string[];
  humors: string[];
}

export type TabType = 'transcript' | 'summary' | 'support';

export interface Settings {
  apiKey: string;
  language: string;
}
