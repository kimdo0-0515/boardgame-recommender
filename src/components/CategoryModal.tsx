import { useState } from 'react';
import Button from './Button';
import Modal from './Modal';
import EmptyState from './EmptyState';
import { toggleValue } from '../lib/games';

interface Props { tags: string[]; selected: string[]; onApply: (tags: string[]) => void; onClose: () => void }
export default function CategoryModal({ tags, selected, onApply, onClose }: Props) {
  const [draft, setDraft] = useState<string[]>(selected);
  return <Modal title="카테고리별 보기" onClose={onClose}
    footer={<><Button variant="secondary" onClick={onClose}>취소</Button><Button onClick={() => onApply(draft)}>적용</Button></>}>
    <p className="mb-4 text-sm text-muted">원하는 카테고리를 선택해 주세요. 여러 개를 선택할 수 있어요.</p>
    {tags.length ? <div className="flex flex-wrap gap-2" aria-label="카테고리 선택">
      {tags.map(tag => <button type="button" key={tag} aria-pressed={draft.includes(tag)} onClick={() => setDraft(old => toggleValue(old, tag))}
        className={'min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ' + (draft.includes(tag) ? 'border-primary bg-primary-light text-primary-dark' : 'border-line bg-white text-ink hover:border-violet-400')}>
        {draft.includes(tag) && <span aria-hidden="true">✓ </span>}#{tag}
      </button>)}
    </div> : <EmptyState title="등록된 카테고리가 없습니다" description="보유 게임에 태그를 등록하면 이곳에 표시됩니다." />}
    <p aria-live="polite" className="mt-5 text-sm font-medium text-muted">{draft.length}개 카테고리 선택됨</p>
  </Modal>;
}
