// Unit/integration test-only synthetic values. Never imported by production code.
import type { BoardGame } from '../src/types/boardGame';
import type { QuizScenario } from '../src/types/quiz';

function fixture(id: string, name: string, weight: number | null, tags: string[], type: 'base' | 'expansion' = 'base', baseGameIds: string[] = []): BoardGame {
  return { id, name, bggId: null, type, baseGameIds, originalName: '', description: '테스트용 설명', thumbnailUrl: null, imageUrl: null, weight, tags, players: { min: 2, max: 4, best: [3, 4] } };
}
export const testGames: BoardGame[] = [
  fixture('a', '가 테스트', 2.5, ['전략', '경쟁']),
  fixture('b', '나 테스트', 3.3, ['협동']),
  fixture('c', '다 테스트', 1.2, ['전략']),
  fixture('d', '라 테스트', null, ['파티']),
  fixture('e', '마 테스트', 5, ['전략']),
  fixture('f', '가 확장 테스트', 3.1, ['경쟁'], 'expansion', ['a']),
];
export const testQuiz: QuizScenario = {
  startQuestionId: 'q1',
  questions: [
    { id: 'q1', text: '테스트 질문 1', choices: [
      { id: 'left', text: '테스트 선택 A', next: { type: 'question', id: 'q2' } },
      { id: 'right', text: '테스트 선택 B', next: { type: 'question', id: 'q3' } },
    ] },
    { id: 'q2', text: '테스트 질문 2', choices: [{ id: 'finish', text: '테스트 완료 A', next: { type: 'result', id: 'r1' } }] },
    { id: 'q3', text: '테스트 질문 3', choices: [{ id: 'finish', text: '테스트 완료 B', next: { type: 'result', id: 'r2' } }] },
  ],
  results: [{ id: 'r1', gameIds: ['a', 'b'] }, { id: 'r2', gameIds: ['c'] }],
};
