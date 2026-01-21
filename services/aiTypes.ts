// AI Provider types and interfaces for multi-provider support

export enum AIProvider {
  OPENAI = 'openai',
  GEMINI = 'gemini',
  ANTHROPIC = 'anthropic',
}

export interface AIConfig {
  provider: AIProvider;
  apiKey: string;
  model?: string;
}

export interface AIService {
  generateContent(prompt: string): Promise<string>;
}

// Structured guide data for styled rendering
export interface ScreeningGuide {
  title: string;
  jobTitle: string;
  duration: string;
  objectives: string[];
  openingScript: string;
  questions: QuestionSection[];
  closingScript: {
    qualified: string;
    needsInfo: string;
    notFit: string;
  };
  checklist: string[];
}

export interface QuestionSection {
  id: string;
  title: string;
  question: string;
  listenFor: {
    good: string[];
    bad: string[];
  };
  followUps: string[];
  strongExample?: string;
  weakExample?: string;
}
