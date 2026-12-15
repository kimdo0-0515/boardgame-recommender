import boardGamesJson from './boardGames.json';
import questionsJson from './questions.json';
import type { BoardGame } from '../types/boardGame';
import type { QuizScenario } from '../types/quiz';

export const boardGames: BoardGame[] = boardGamesJson as BoardGame[];
export const scenario: QuizScenario = questionsJson as QuizScenario;
