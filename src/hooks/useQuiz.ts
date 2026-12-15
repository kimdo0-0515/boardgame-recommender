import { useEffect, useState } from 'react';
import type { QuizScenario, QuizSession } from '../types/quiz';
import { restoreSession } from '../lib/quiz';

const STORAGE_KEY = 'boardgame-recommender.quiz.v1';

export function useQuiz(scenario: QuizScenario) {
  const [session, setSession] = useState<QuizSession>(() => {
    try { return restoreSession(scenario, sessionStorage.getItem(STORAGE_KEY)); }
    catch { return restoreSession(scenario, null); }
  });
  useEffect(() => {
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session)); }
    catch { /* Storage may be disabled; the current view still works. */ }
  }, [session]);
  return [session, setSession] as const;
}
