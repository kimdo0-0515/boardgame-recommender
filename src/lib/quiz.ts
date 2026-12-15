import type { BoardGame } from '../types/boardGame';
import type { QuizScenario, QuizSession } from '../types/quiz';

export const emptySession: QuizSession = { version: 1, visits: [], cursor: 0, resultId: null };

export function startQuiz(scenario: QuizScenario): QuizSession {
  const id = scenario.startQuestionId;
  return id && scenario.questions.some(question => question.id === id)
    ? { ...emptySession, visits: [{ questionId: id, choiceId: null }] }
    : { ...emptySession };
}

export function currentQuestion(scenario: QuizScenario, session: QuizSession) {
  return scenario.questions.find(q => q.id === session.visits[session.cursor]?.questionId);
}

export function chooseAnswer(scenario: QuizScenario, session: QuizSession, choiceId: string): QuizSession {
  const question = currentQuestion(scenario, session);
  if (!question?.choices.some(choice => choice.id === choiceId)) return session;
  const visit = session.visits[session.cursor];
  if (visit.choiceId === choiceId) return session;
  return { ...session, resultId: null, visits: [
    ...session.visits.slice(0, session.cursor),
    { ...visit, choiceId },
  ] };
}

export function goPrevious(session: QuizSession): QuizSession {
  return session.cursor > 0 ? { ...session, cursor: session.cursor - 1, resultId: null } : session;
}

export function goNext(scenario: QuizScenario, session: QuizSession): QuizSession {
  const question = currentQuestion(scenario, session);
  const choice = question?.choices.find(c => c.id === session.visits[session.cursor]?.choiceId);
  if (!choice) return session;
  if (choice.next.type === 'result') {
    return scenario.results.some(result => result.id === choice.next.id)
      ? { ...session, visits: session.visits.slice(0, session.cursor + 1), resultId: choice.next.id }
      : session;
  }
  const target = choice.next.id;
  if (!scenario.questions.some(q => q.id === target) || session.visits.slice(0, session.cursor + 1).some(v => v.questionId === target)) return session;
  const nextCursor = session.cursor + 1;
  if (session.visits[nextCursor]?.questionId === target) return { ...session, cursor: nextCursor, resultId: null };
  return { ...session, cursor: nextCursor, resultId: null, visits: [
    ...session.visits.slice(0, nextCursor),
    { questionId: target, choiceId: null },
  ] };
}

/** Empty production data is intentional. An entered scenario must be a finite, reachable graph. */
export function validateScenario(scenario: QuizScenario, games: BoardGame[]): string[] {
  if (!scenario.questions.length && !scenario.results.length && scenario.startQuestionId === null) return [];
  const errors: string[] = [];
  const questions = new Map(scenario.questions.map(q => [q.id, q]));
  const results = new Map(scenario.results.map(r => [r.id, r]));
  const gameMap = new Map(games.map(g => [g.id, g]));
  if (questions.size !== scenario.questions.length) errors.push('질문 ID가 중복되었습니다.');
  if (results.size !== scenario.results.length) errors.push('결과 ID가 중복되었습니다.');
  if (!scenario.startQuestionId || !questions.has(scenario.startQuestionId)) errors.push('시작 질문 ID가 유효하지 않습니다.');
  for (const q of scenario.questions) {
    if (!q.choices.length) errors.push(q.id + ': 선택지가 없습니다.');
    if (new Set(q.choices.map(c => c.id)).size !== q.choices.length) errors.push(q.id + ': 선택지 ID가 중복되었습니다.');
    for (const c of q.choices) {
      if (!(c.next.type === 'question' ? questions.has(c.next.id) : c.next.type === 'result' && results.has(c.next.id))) {
        errors.push(q.id + '/' + c.id + ': 이동 대상이 없습니다.');
      }
    }
  }
  for (const r of scenario.results) {
    if (!r.gameIds.length) errors.push(r.id + ': 추천 게임이 없습니다.');
    if (new Set(r.gameIds).size !== r.gameIds.length) errors.push(r.id + ': 추천 게임 ID가 중복되었습니다.');
    for (const id of r.gameIds) {
      if (!gameMap.has(id)) errors.push(r.id + ': 등록되지 않은 게임 ' + id);
      else if (gameMap.get(id)?.type !== 'base') errors.push(r.id + ': 추천 대상은 본판이어야 합니다 (' + id + ').');
    }
  }
  const visited = new Set<string>();
  const visiting = new Set<string>();
  const reachedResults = new Set<string>();
  function walk(id: string) {
    if (visiting.has(id)) { errors.push('순환 분기 발견: ' + id); return; }
    if (visited.has(id) || !questions.has(id)) return;
    visited.add(id);
    visiting.add(id);
    for (const choice of questions.get(id)!.choices) {
      if (choice.next.type === 'question') walk(choice.next.id);
      else if (results.has(choice.next.id)) reachedResults.add(choice.next.id);
    }
    visiting.delete(id);
  }
  if (scenario.startQuestionId) walk(scenario.startQuestionId);
  for (const id of questions.keys()) if (!visited.has(id)) errors.push('도달 불가능한 질문: ' + id);
  for (const id of results.keys()) if (!reachedResults.has(id)) errors.push('도달 불가능한 결과: ' + id);
  return errors;
}

export function restoreSession(scenario: QuizScenario, raw: string | null): QuizSession {
  if (!raw) return startQuiz(scenario);
  try {
    const value = JSON.parse(raw) as QuizSession;
    if (value.version !== 1 || !Array.isArray(value.visits) || !Number.isInteger(value.cursor)
      || value.visits.length === 0 || value.cursor < 0 || value.cursor >= value.visits.length
      || value.visits[0]?.questionId !== scenario.startQuestionId) return startQuiz(scenario);
    const seen = new Set<string>();
    for (let i = 0; i < value.visits.length; i++) {
      const visit = value.visits[i];
      const q = scenario.questions.find(question => question.id === visit.questionId);
      if (!q || seen.has(q.id)) return startQuiz(scenario);
      seen.add(q.id);
      const c = q.choices.find(choice => choice.id === visit.choiceId);
      if (visit.choiceId !== null && !c) return startQuiz(scenario);
      const next = value.visits[i + 1];
      if (next && (c?.next.type !== 'question' || c.next.id !== next.questionId)) return startQuiz(scenario);
      if (i < value.cursor && !c) return startQuiz(scenario);
    }
    if (value.resultId !== null) {
      const last = value.visits[value.cursor];
      const choice = currentQuestion(scenario, value)?.choices.find(c => c.id === last.choiceId);
      if (value.cursor !== value.visits.length - 1 || choice?.next.type !== 'result' || choice.next.id !== value.resultId
        || !scenario.results.some(r => r.id === value.resultId)) return startQuiz(scenario);
    }
    return value;
  } catch {
    return startQuiz(scenario);
  }
}
