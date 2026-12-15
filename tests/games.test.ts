import { describe, expect, it } from 'vitest';
import { allTags, difficultyBand, expansionsFor, filterAndSortGames, initialFilters, formatBest } from '../src/lib/games';
import { validateGames } from '../src/lib/validateGames';
import { testGames } from './fixtures';

describe('game data and filters', () => {
  it('covers each difficulty boundary, 5.00 and missing values', () => {
    expect([0, .99, 1, 1.99, 2, 2.99, 3, 3.99, 4, 5, null, -1, 5.01].map(difficultyBand))
      .toEqual([0, 0, 1, 1, 2, 2, 3, 3, 4, 4, null, null, null]);
  });
  it('uses OR within groups and AND between groups', () => {
    expect(filterAndSortGames(testGames, { difficulties: [2, 3], tags: ['전략', '협동'], sort: 'name' }).map(g => g.id)).toEqual(['a', 'b']);
  });
  it('allows all games when no filters are selected, including expansions', () => {
    expect(filterAndSortGames(testGames, initialFilters).length).toBe(testGames.length);
  });
  it('keeps missing weights last for both numeric sorts', () => {
    expect(filterAndSortGames(testGames, { ...initialFilters, sort: 'weightAsc' }).map(g => g.id)).toEqual(['c','a','f','b','e','d']);
    expect(filterAndSortGames(testGames, { ...initialFilters, sort: 'weightDesc' }).map(g => g.id)).toEqual(['e','b','f','a','c','d']);
  });
  it('breaks equal-weight ties by Korean name', () => {
    expect(filterAndSortGames([{...testGames[1], weight: 2.5}, testGames[0]], { ...initialFilters, sort: 'weightDesc' }).map(g => g.id)).toEqual(['a','b']);
  });
  it('collects unique categories and connected expansions', () => {
    expect(new Set(allTags(testGames))).toEqual(new Set(['전략','경쟁','협동','파티']));
    expect(expansionsFor(testGames, 'a').map(g => g.id)).toEqual(['f']);
    expect(expansionsFor(testGames, 'b')).toEqual([]);
    expect(formatBest(testGames[0].players)).toBe('3인, 4인');
  });
  it('validates empty and fixture data; detects broken links', () => {
    expect(validateGames([])).toEqual([]);
    expect(validateGames(testGames)).toEqual([]);
    expect(validateGames([{...testGames[5], baseGameIds:['missing']}])).not.toEqual([]);
  });
});
