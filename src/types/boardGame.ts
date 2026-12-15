export type GameType = 'base' | 'expansion';

export interface BoardGame {
  id: string;
  bggId: number | null;
  type: GameType;
  baseGameIds: string[];
  name: string;
  originalName: string;
  thumbnailUrl: string | null;
  imageUrl: string | null;
  weight: number | null;
  players: { min: number | null; max: number | null; best: number[] | null };
  tags: string[];
  description: string;
}

export type DifficultyBand = 0 | 1 | 2 | 3 | 4;
export type SortOrder = 'name' | 'weightAsc' | 'weightDesc';
export interface GameFilters {
  difficulties: DifficultyBand[];
  tags: string[];
  sort: SortOrder;
}
