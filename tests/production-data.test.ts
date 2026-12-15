import { expect, it } from 'vitest';
import { boardGames, scenario } from '../src/data';
import { validateGames } from '../src/lib/validateGames';
import { validateScenario } from '../src/lib/quiz';

it('checks the actual project data (empty files are valid before content is entered)', () => {
  expect(validateGames(boardGames)).toEqual([]);
  expect(validateScenario(scenario, boardGames)).toEqual([]);
});
