
export interface JobSuggestion {
  jobTitle: string;
  salaryRange: string;
  demand: string;
  whoHires: string[];
  analysis: string;
  knowledgeGaps: string[];
  keywords: string[];
  certifications: string[];
}

export enum AppState {
  UPLOADING,
  IDEATING,
  RESULTS,
  VIEW_LIKED,
  ERROR,
}
