import type { BoardGame } from '../types/boardGame';
import GameImage from './GameImage';
import WeightBadge from './WeightBadge';
import Tags from './Tags';

export default function GameCard({ game, onClick }: { game: BoardGame; onClick: () => void }) {
  return <button type="button" onClick={onClick} className="group flex w-full min-w-0 flex-col gap-2 rounded-2xl border border-line bg-white p-2.5 text-left transition hover:border-violet-300 hover:shadow-sm sm:p-3">
    <GameImage game={game} thumbnail className="aspect-[4/3] w-full" />
    <div className="flex flex-1 flex-col items-start gap-2 px-0.5 pb-1">
      {game.type === 'expansion' && <span className="text-xs font-semibold text-muted">확장판</span>}
      <h2 className="break-words text-base leading-snug font-bold group-hover:text-primary-dark sm:text-lg">{game.name}</h2>
      <WeightBadge weight={game.weight} />
      <Tags tags={game.tags} />
    </div>
  </button>;
}
