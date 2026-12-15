export type QuizTarget = { type: 'question' | 'result'; id: string };
export interface Choice { id: string; text: string; next: QuizTarget }
export interface Question { id: string; text: string; choices: Choice[] }
export interface QuizResult { id: string; gameIds: string[] }
export interface QuizScenario {
  startQuestionId: string | null;
  questions: Question[];
  results: QuizResult[];
}
export interface Visit { questionId: string; choiceId: string | null }
export interface QuizSession { version: 1; visits: Visit[]; cursor: number; resultId: string | null }
