import { describe, expect, it } from 'vitest';
import { startQuiz, chooseAnswer, goNext, goPrevious, restoreSession, validateScenario } from '../src/lib/quiz';
import { testQuiz, testGames } from './fixtures';

describe('quiz navigation', () => {
  it('does not advance until an answer is selected', () => {
    const initial = startQuiz(testQuiz);
    expect(goNext(testQuiz, initial)).toEqual(initial);
    expect(goPrevious(initial)).toEqual(initial);
  });
  it('restores earlier choices, invalidates old path only when changed', () => {
    let state = startQuiz(testQuiz);
    state = goNext(testQuiz, chooseAnswer(testQuiz, state, 'left'));
    state = chooseAnswer(testQuiz, state, 'finish');
    state = goPrevious(state);
    expect(state.visits[0].choiceId).toBe('left');
    expect(goNext(testQuiz, state).visits[1].choiceId).toBe('finish');
    state = chooseAnswer(testQuiz, state, 'right');
    expect(state.visits).toHaveLength(1);
    state = goNext(testQuiz, state);
    expect(state.visits[1]).toEqual({ questionId: 'q3', choiceId: null });
    expect(goNext(testQuiz, chooseAnswer(testQuiz, state, 'finish')).resultId).toBe('r2');
  });
  it('restores a valid persisted session and discards corrupt/stale data', () => {
    const state = goNext(testQuiz, chooseAnswer(testQuiz, startQuiz(testQuiz), 'left'));
    expect(restoreSession(testQuiz, JSON.stringify(state))).toEqual(state);
    expect(restoreSession(testQuiz, 'garbage')).toEqual(startQuiz(testQuiz));
    expect(restoreSession(testQuiz, JSON.stringify({...state, cursor: 99}))).toEqual(startQuiz(testQuiz));
  });
  it('validates intentional empty data and a reachable complete scenario', () => {
    expect(validateScenario({ startQuestionId: null, questions: [], results: [] }, [])).toEqual([]);
    expect(validateScenario(testQuiz, testGames)).toEqual([]);
  });
  it('detects cycles, missing IDs, unreachable results and unknown games', () => {
    const broken = structuredClone(testQuiz);
    broken.questions[1].choices[0].next = { type: 'question', id: 'q1' };
    broken.questions[2].choices[0].next = { type: 'question', id: 'missing' };
    broken.results[0].gameIds = ['not-registered'];
    const errors = validateScenario(broken, testGames).join(' ');
    expect(errors).toContain('순환');
    expect(errors).toContain('이동 대상');
    expect(errors).toContain('도달 불가능한 결과');
    expect(errors).toContain('등록되지 않은 게임');
  });
});
