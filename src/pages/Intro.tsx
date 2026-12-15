import Button from '../components/Button';

function DiceArt() {
  return <div aria-hidden="true" className="relative mx-auto grid h-48 w-full max-w-[320px] place-items-center sm:h-56">
    <div className="absolute size-44 rounded-full bg-primary-light/80 sm:size-52" />
    <span className="absolute top-7 left-7 size-5 rotate-12 rounded-md bg-pink-200" />
    <span className="absolute right-6 bottom-10 size-4 -rotate-12 rounded-md bg-sky-200" />
    <span className="absolute top-8 right-12 text-2xl text-primary">✦</span>
    <span className="absolute bottom-4 left-12 text-xl text-pink-300">✦</span>
    <div className="intro-float relative flex items-end gap-2">
      <svg width="100" height="100" viewBox="0 0 104 104" fill="none" className="-rotate-12 drop-shadow-md">
        <rect x="7" y="7" width="90" height="90" rx="23" fill="#8b5cf6"/>
        <rect x="13" y="13" width="78" height="78" rx="20" stroke="#c4b5fd" strokeWidth="2"/>
        {[[31,31],[73,31],[52,52],[31,73],[73,73]].map(([x,y]) => <circle key={x+','+y} cx={x} cy={y} r="7.5" fill="#fff"/>)}
      </svg>
      <svg width="76" height="76" viewBox="0 0 80 80" fill="none" className="-ml-4 mb-1 rotate-12 drop-shadow-sm">
        <rect x="4" y="4" width="72" height="72" rx="17" fill="#fce7f3" stroke="#f9a8d4"/>
        <circle cx="24" cy="24" r="6.5" fill="#be185d"/><circle cx="40" cy="40" r="6.5" fill="#be185d"/><circle cx="56" cy="56" r="6.5" fill="#be185d"/>
      </svg>
    </div>
  </div>;
}

export default function Intro({ onStart }: { onStart: () => void }) {
  return <section className="enter mx-auto flex max-w-[440px] flex-col items-center py-6 text-center sm:py-12">
    <DiceArt />
    <p className="mt-2 rounded-full bg-violet-50 px-4 py-2 text-xs font-bold tracking-wide text-primary-dark">나만의 보드게임 취향 찾기</p>
    <h1 className="mt-5 text-[28px] leading-tight font-bold tracking-tight sm:text-4xl">오늘은 어떤 게임을<br/>즐겨볼까요?</h1>
    <p className="mt-4 text-base leading-relaxed text-muted">몇 가지 질문에 답하면<br/>당신의 취향에 어울리는 보드게임을 추천해 드려요.</p>
    <Button className="mt-8 w-full max-w-[340px] !min-h-14 !text-base" onClick={onStart}>테스트 시작하기 <span aria-hidden="true">→</span></Button>
  </section>;
}
