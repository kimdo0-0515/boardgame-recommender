import type { Question } from '../types/quiz';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';

interface Props { question?: Question; index: number; selected: string | null; onSelect: (id: string) => void; onPrevious: () => void; onNext: () => void; onHome: () => void; onGames: () => void; invalid: boolean }
export default function Quiz({ question, index, selected, onSelect, onPrevious, onNext, onHome, onGames, invalid }: Props) {
  if (invalid || !question) return <EmptyState title={invalid ? '테스트 설정을 확인해 주세요' : '질문을 준비하고 있어요'}
    description={invalid ? '등록된 질문 또는 추천 결과 연결에 오류가 있습니다.' : '실제 질문 시나리오가 등록되면 취향 테스트를 시작할 수 있어요.'}>
    <Button variant="secondary" onClick={onHome}>처음으로</Button><Button onClick={onGames}>모든 게임 보기</Button>
  </EmptyState>;
  return <section key={question.id} className="enter mx-auto max-w-[640px]">
    <div className="mb-6 flex items-center gap-3">
      <span className="rounded-full bg-primary-light px-3 py-1.5 text-sm font-bold text-primary-dark">Q{String(index + 1).padStart(2, '0')}</span>
      <span className="text-sm text-muted">나에게 맞는 보드게임 찾기</span>
    </div>
    <fieldset className="min-w-0">
      <legend className="mb-7 w-full break-words text-2xl leading-snug font-bold tracking-tight sm:text-[28px]">{question.text}</legend>
      <div className="space-y-3">
        {question.choices.map(choice => <label key={choice.id} className={'flex min-h-16 cursor-pointer items-center gap-3 rounded-2xl border p-4 text-base font-medium transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary ' + (selected === choice.id ? 'border-primary bg-violet-50 text-primary-dark' : 'border-line bg-white hover:border-violet-300')}>
          <input type="radio" name={'question-' + question.id} value={choice.id} checked={selected === choice.id} onChange={() => onSelect(choice.id)} className="size-5 shrink-0 accent-primary-dark" />
          <span className="break-words">{choice.text}</span>
        </label>)}
      </div>
    </fieldset>
    <div className="mt-10 grid grid-cols-2 gap-3">
      <Button onClick={onPrevious} disabled={index === 0} variant="secondary"><span aria-hidden="true">←</span> 이전</Button>
      <Button onClick={onNext} disabled={!selected}>다음 <span aria-hidden="true">→</span></Button>
    </div>
  </section>;
}
