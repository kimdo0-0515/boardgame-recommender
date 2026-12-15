import { difficultyBand, bandStyles } from '../lib/games';

export default function WeightBadge({ weight }: { weight: number | null }) {
  const band = difficultyBand(weight);
  return <span className={'inline-flex shrink-0 items-center rounded-lg border px-2 py-1 text-xs font-semibold tabular-nums ' + (band === null ? 'border-line bg-surface text-muted' : bandStyles[band])}>
    난이도 {band === null ? '정보 없음' : weight!.toFixed(2)}
  </span>;
}
