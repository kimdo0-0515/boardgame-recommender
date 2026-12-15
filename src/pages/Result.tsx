import type { BoardGame } from '../types/boardGame';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import GameDetails from '../components/GameDetails';

interface Props { recommended: BoardGame[]; games: BoardGame[]; onRestart: () => void; onGames: () => void }
export default function Result({ recommended, games, onRestart, onGames }: Props) {
  if (!recommended.length) return <EmptyState title="아직 추천 결과가 없어요" description="테스트를 완료하면 추천 게임이 이곳에 표시됩니다.">
    <Button variant="secondary" onClick={onRestart}>테스트 다시하기</Button><Button onClick={onGames}>모든 게임 보기</Button>
  </EmptyState>;
  return <section className="enter">
    <header className="mb-8 text-center">
      <span className="inline-block rounded-full bg-primary-light px-3 py-1.5 text-sm font-semibold text-primary-dark">취향 테스트 완료</span>
      <h1 className="mt-3 text-[28px] font-bold tracking-tight">당신에게 추천하는 보드게임</h1>
      <p className="mt-2 text-sm text-muted">추천 게임 {recommended.length}개를 찾았어요!</p>
    </header>
    <div className="space-y-6">
      {recommended.map((game, index) => <article key={game.id} className="rounded-3xl border border-line bg-white p-4 shadow-sm sm:p-6">
        <span className="mb-4 inline-flex rounded-lg bg-violet-50 px-3 py-1.5 text-xs font-bold text-primary-dark">추천 게임 {String(index + 1).padStart(2, '0')}</span>
        <GameDetails game={game} games={games} />
      </article>)}
    </div>
    <div className="mx-auto mt-9 grid max-w-[480px] grid-cols-2 gap-3">
      <Button variant="secondary" onClick={onRestart}>테스트 다시하기</Button>
      <Button onClick={onGames}>모든 게임 보기</Button>
    </div>
  </section>;
}
