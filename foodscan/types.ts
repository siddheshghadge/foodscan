
export interface User {
  id: string;
  name: string;
  email: string;
}

export enum RatingCategory {
  EXCELLENT = 'Excellent',
  GOOD = 'Good',
  AVERAGE = 'Average',
  POOR = 'Poor'
}

export interface AnalysisTrigger {
  name: string;
  impact: number;
  reason: string;
}

export interface AnalysisResult {
  productName: string;
  finalScore: number;
  ratingCategory: RatingCategory;
  explanation: string;
  deductions: AnalysisTrigger[];
  bonuses: AnalysisTrigger[];
  suggestedAlternatives: string[];
}

export interface HealthySwap {
  originalProduct: string;
  commonIssues: string[];
  alternatives: {
    name: string;
    why: string;
    ratingBoost: string;
  }[];
}

export type AppView = 'home' | 'analyze' | 'results' | 'alternatives' | 'auth';
