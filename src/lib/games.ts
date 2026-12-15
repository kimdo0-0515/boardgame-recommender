import type { BoardGame, DifficultyBand, GameFilters } from '../types/boardGame';

export const initialFilters: GameFilters = { difficulties: [], tags: [], sort: 'name' };
const nameCollator = new Intl.Collator('ko', { numeric: true, sensitivity: 'base' });

export const bandLabels: Record<DifficultyBand, string> = {
  0: '0점대', 1: '1점대', 2: '2점대', 3: '3점대', 4: '4점대',
};
export const bandStyles: Record<DifficultyBand, string> = {
  0: 'bg-[#DBEAFE] text-[#1D4ED8] border-[#93C5FD]',
  1: 'bg-[#DCFCE7] text-[#15803D] border-[#86EFAC]',
  2: 'bg-[#EDE9FE] text-[#6D28D9] border-[#C4B5FD]',
  3: 'bg-[#FFEDD5] text-[#C2410C] border-[#FDBA74]',
  4: 'bg-[#FEE2E2] text-[#B91C1C] border-[#FCA5A5]',
};

export function difficultyBand(weight: number | null): DifficultyBand | null {
  return weight === null || !Number.isFinite(weight) || weight < 0 || weight > 5
    ? null : Math.min(4, Math.floor(weight)) as DifficultyBand;
}

export function compareNames(a: BoardGame, b: BoardGame): number {
  return nameCollator.compare(a.name, b.name) || a.id.localeCompare(b.id);
}

export function allTags(games: BoardGame[]): string[] {
  return [...new Set(games.flatMap(game => game.tags))].sort(nameCollator.compare);
}

export function expansionsFor(games: BoardGame[], id: string): BoardGame[] {
  return games.filter(game => game.type === 'expansion' && game.baseGameIds.includes(id)).sort(compareNames);
}

export function filterAndSortGames(games: BoardGame[], filters: GameFilters): BoardGame[] {
  return games.filter(game => {
    const band = difficultyBand(game.weight);
    return (!filters.difficulties.length || (band !== null && filters.difficulties.includes(band)))
      && (!filters.tags.length || filters.tags.some(tag => game.tags.includes(tag)));
  }).sort((a, b) => {
    if (filters.sort !== 'name') {
      const aMissing = difficultyBand(a.weight) === null;
      const bMissing = difficultyBand(b.weight) === null;
      if (aMissing !== bMissing) return aMissing ? 1 : -1;
      if (!aMissing && !bMissing) {
        const diff = a.weight! - b.weight!;
        if (diff) return filters.sort === 'weightAsc' ? diff : -diff;
      }
    }
    return compareNames(a, b);
  });
}

export function toggleValue<T>(values: T[], value: T): T[] {
  return values.includes(value) ? values.filter(item => item !== value) : [...values, value];
}

export function formatPlayers(players: BoardGame['players']): string {
  const { min, max } = players;
  if (min === null && max === null) return '정보 없음';
  if (min === null) return '최대 ' + max + '인';
  if (max === null) return '최소 ' + min + '인';
  return min === max ? min + '인' : min + '~' + max + '인';
}

export function formatBest(players: BoardGame['players']): string {
  return players.best?.length ? [...new Set(players.best)].sort((a, b) => a - b).map(n => n + '인').join(', ') : '정보 없음';
}
