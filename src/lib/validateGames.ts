import type { BoardGame } from '../types/boardGame';

export function validateGames(games: BoardGame[]): string[] {
  const errors: string[] = [];
  const ids = new Map(games.map(game => [game.id, game]));
  if (ids.size !== games.length) errors.push('게임 ID가 중복되었습니다.');
  const bggIds = games.flatMap(game => game.bggId === null ? [] : [game.bggId]);
  if (new Set(bggIds).size !== bggIds.length) errors.push('BGG ID가 중복되었습니다.');
  for (const game of games) {
    if (!game.id.trim() || !game.name.trim()) errors.push('게임 ID 또는 게임명이 비어 있습니다.');
    if (game.weight !== null && (!Number.isFinite(game.weight) || game.weight < 0 || game.weight > 5)) errors.push(game.id + ': 난이도 범위 오류');
    const { min, max, best } = game.players;
    if ([min, max, ...(best ?? [])].some(n => n !== null && (!Number.isInteger(n) || n < 1))
      || (min !== null && max !== null && min > max)
      || best?.some(n => (min !== null && n < min) || (max !== null && n > max))) errors.push(game.id + ': 인원 정보 오류');
    if (game.type === 'base' && game.baseGameIds.length) errors.push(game.id + ': 본판에 상위 본판이 지정되었습니다.');
    if (game.type === 'expansion' && (!game.baseGameIds.length || game.baseGameIds.some(id => ids.get(id)?.type !== 'base'))) errors.push(game.id + ': 본판 연결 오류');
    if (new Set(game.tags).size !== game.tags.length || game.tags.some(tag => !tag.trim())) errors.push(game.id + ': 카테고리 태그 오류');
  }
  return errors;
}
