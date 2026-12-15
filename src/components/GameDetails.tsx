import type { BoardGame } from '../types/boardGame';
import { expansionsFor, formatBest, formatPlayers } from '../lib/games';
import GameImage from './GameImage';
import WeightBadge from './WeightBadge';
import Tags from './Tags';

function DetailsBody({ game, expansion = false }: { game: BoardGame; expansion?: boolean }) {
  return <div className="min-w-0">
    <div className={'grid items-start gap-4 ' + (expansion ? 'grid-cols-[88px_minmax(0,1fr)] sm:grid-cols-[112px_minmax(0,1fr)]' : 'grid-cols-[minmax(96px,34%)_minmax(0,1fr)] sm:grid-cols-[160px_minmax(0,1fr)]')}>
      <GameImage game={game} className="aspect-square w-full" />
      <div className="min-w-0 space-y-2">
        <h3 className={(expansion ? 'text-base' : 'text-xl') + ' break-words font-bold leading-tight'}>{game.name}</h3>
        {game.originalName && game.originalName !== game.name && <p className="break-words text-xs text-muted">{game.originalName}</p>}
        {game.type === 'expansion' && <span className="text-xs font-semibold text-muted">확장판</span>}
        <Tags tags={game.tags} />
        <WeightBadge weight={game.weight} />
        <dl className="grid gap-1.5 text-sm">
          <div className="flex flex-wrap justify-between gap-x-2"><dt className="text-muted">플레이 인원</dt><dd className="font-semibold">{formatPlayers(game.players)}</dd></div>
          <div className="flex flex-wrap justify-between gap-x-2"><dt className="text-muted">베스트 인원</dt><dd className="font-semibold">{formatBest(game.players)}</dd></div>
        </dl>
      </div>
    </div>
    <p className="mt-4 whitespace-pre-line break-words text-sm leading-relaxed text-slate-700">{game.description || '소개 정보가 없습니다.'}</p>
  </div>;
}

export default function GameDetails({ game, games }: { game: BoardGame; games: BoardGame[] }) {
  const expansions = game.type === 'base' ? expansionsFor(games, game.id) : [];
  return <div className="space-y-5">
    <DetailsBody game={game} />
    {expansions.length > 0 && <section className="border-t border-line pt-5">
      <h4 className="mb-3 text-base font-bold">보유 확장판 <span className="text-sm font-medium text-muted">({expansions.length})</span></h4>
      <div className="space-y-3">{expansions.map(expansion => <article key={expansion.id} className="rounded-2xl border border-line bg-surface p-3 sm:p-4"><DetailsBody game={expansion} expansion /></article>)}</div>
    </section>}
  </div>;
}
