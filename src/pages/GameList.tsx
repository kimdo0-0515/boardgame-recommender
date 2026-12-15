import { useMemo, useState } from 'react';
import type { BoardGame, DifficultyBand, GameFilters, SortOrder } from '../types/boardGame';
import { allTags, bandLabels, bandStyles, filterAndSortGames, initialFilters, toggleValue } from '../lib/games';
import Button from '../components/Button';
import CategoryModal from '../components/CategoryModal';
import EmptyState from '../components/EmptyState';
import GameCard from '../components/GameCard';
import GameDetails from '../components/GameDetails';
import Modal from '../components/Modal';
import Tags from '../components/Tags';

const bands: DifficultyBand[] = [0, 1, 2, 3, 4];

export default function GameList({ games, onHome }: { games: BoardGame[]; onHome: () => void }) {
  const [filters, setFilters] = useState<GameFilters>(initialFilters);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [detailId, setDetailId] = useState<string | null>(null);
  const tags = useMemo(() => allTags(games), [games]);
  const filtered = useMemo(() => filterAndSortGames(games, filters), [games, filters]);
  const detail = games.find(game => game.id === detailId);
  const hasFilters = Boolean(filters.difficulties.length || filters.tags.length || filters.sort !== 'name');
  return <section className="enter">
    <header className="mb-7 flex flex-wrap items-start justify-between gap-2">
      <div><h1 className="text-[28px] font-bold tracking-tight">전체 게임 목록</h1><p className="mt-1 text-sm text-muted">보유 게임을 난이도와 취향에 맞게 찾아보세요.</p></div>
      <Button variant="quiet" onClick={onHome}>← 처음으로</Button>
    </header>
    <section className="rounded-2xl border border-line bg-surface/65 p-3 sm:p-4" aria-label="게임 필터">
      <h2 className="mb-2 text-sm font-semibold">난이도별 보기</h2>
      <div className="flex flex-wrap gap-1.5 sm:gap-2">
        {bands.map(band => <button type="button" key={band} aria-pressed={filters.difficulties.includes(band)}
          onClick={() => setFilters(old => ({ ...old, difficulties: toggleValue(old.difficulties, band) }))}
          className={'min-h-10 rounded-full border px-3 text-xs font-semibold transition sm:text-sm ' + bandStyles[band] + (filters.difficulties.includes(band) ? ' ring-2 ring-offset-2 ring-current' : ' opacity-80 hover:opacity-100')}>
          {filters.difficulties.includes(band) && <span aria-hidden="true">✓ </span>}{bandLabels[band]}
        </button>)}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Button variant="secondary" className="flex-1 !px-3 whitespace-nowrap" onClick={() => setCategoryOpen(true)}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M3 5h14M3 10h14M3 15h14"/><path d="M7 3v4m6 1v4m-4 1v4"/></svg>
          카테고리별 보기 {filters.tags.length > 0 && <span className="rounded-full bg-primary-light px-2 py-0.5 text-xs text-primary-dark">{filters.tags.length}</span>}
        </Button>
        <label className="sr-only" htmlFor="sort-games">게임 정렬</label>
        <select id="sort-games" value={filters.sort} onChange={event => setFilters(old => ({ ...old, sort: event.target.value as SortOrder }))}
          className="min-h-11 min-w-0 rounded-xl border border-line bg-white px-2 py-2 text-sm font-semibold text-ink sm:px-3">
          <option value="name">이름순</option><option value="weightAsc">난이도 낮은 순</option><option value="weightDesc">난이도 높은 순</option>
        </select>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0 flex-1">{filters.tags.length ? <Tags tags={filters.tags} /> : <p className="text-xs text-muted">선택된 카테고리 없음</p>}</div>
        <Button variant="quiet" className="shrink-0 !px-2" onClick={() => setFilters(initialFilters)}><span aria-hidden="true">↺</span> 초기화</Button>
      </div>
    </section>
    <p role="status" className="mb-4 mt-6 text-sm font-medium text-muted">총 <strong className="text-primary-dark">{filtered.length}</strong>개의 게임</p>
    {filtered.length ? <div className="grid grid-cols-2 items-stretch gap-3 sm:grid-cols-3 lg:grid-cols-4">{filtered.map(game => <GameCard key={game.id} game={game} onClick={() => setDetailId(game.id)} />)}</div>
      : <EmptyState title={games.length ? '선택한 조건에 해당하는 게임이 없습니다.' : '아직 등록된 게임이 없어요'}
          description={games.length ? '필터 조건을 변경하거나 초기화해 보세요.' : '보유 게임 데이터가 등록되면 목록을 볼 수 있습니다.'}>
        {hasFilters && <Button variant="secondary" onClick={() => setFilters(initialFilters)}>검색 조건 초기화</Button>}
        </EmptyState>}
    {categoryOpen && <CategoryModal tags={tags} selected={filters.tags} onClose={() => setCategoryOpen(false)}
      onApply={selection => { setFilters(old => ({ ...old, tags: selection })); setCategoryOpen(false); }} />}
    {detail && <Modal title="게임 상세 정보" onClose={() => setDetailId(null)} footer={<Button variant="secondary" onClick={() => setDetailId(null)}>닫기</Button>}>
      <GameDetails game={detail} games={games} />
    </Modal>}
  </section>;
}
