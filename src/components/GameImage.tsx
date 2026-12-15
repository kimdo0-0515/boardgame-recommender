import { useState } from 'react';
import type { BoardGame } from '../types/boardGame';

export default function GameImage({ game, thumbnail = false, className = '' }: { game: BoardGame; thumbnail?: boolean; className?: string }) {
  const src = thumbnail ? game.thumbnailUrl || game.imageUrl : game.imageUrl || game.thumbnailUrl;
  const [failed, setFailed] = useState<string | null>(null);
  return <div className={'grid place-items-center overflow-hidden rounded-xl bg-surface ' + className}>
    {src && src !== failed ? <img src={src} alt={game.name + ' 제품 이미지'} loading="lazy" decoding="async" onError={() => setFailed(src)} className="h-full w-full object-contain p-2" /> :
      <div role="img" aria-label="제품 이미지 없음" className="flex flex-col items-center gap-2 px-2 py-4 text-center text-xs text-muted">
        <svg aria-hidden="true" viewBox="0 0 40 40" width="38" height="38" fill="none" stroke="#a78bfa" strokeWidth="1.6"><rect x="5" y="5" width="30" height="30" rx="6"/><circle cx="14" cy="14" r="2.5"/><path d="m6 28 10-9 6 5 5-6 8 8"/></svg>
        이미지 없음
      </div>}
  </div>;
}
