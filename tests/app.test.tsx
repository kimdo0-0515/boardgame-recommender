import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import App from '../src/App';
import { testGames, testQuiz } from './fixtures';

function renderApp(path = '/', useFixtures = true) {
  return render(<MemoryRouter initialEntries={[path]}><App {...(useFixtures ? { games: testGames, quiz: testQuiz } : {})} /></MemoryRouter>);
}

describe('page interactions', () => {
  it('renders intentional empty data without pretending a recommendation', async () => {
    const user = userEvent.setup();
    renderApp('/', false);
    await user.click(screen.getByRole('button', { name: '테스트 시작하기' }));
    expect(screen.getByText('질문을 준비하고 있어요')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '모든 게임 보기' }));
    expect(screen.getByText('아직 등록된 게임이 없어요')).toBeInTheDocument();
  });
  it('handles previous, branch changes, two-result output, expansion and restart', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole('button', { name: '테스트 시작하기' }));
    expect(screen.getByRole('button', { name: '이전' })).toBeDisabled();
    expect(screen.getByRole('button', { name: '다음' })).toBeDisabled();
    await user.click(screen.getByRole('radio', { name: '테스트 선택 B' }));
    await user.click(screen.getByRole('button', { name: '다음' }));
    expect(screen.getByText('테스트 질문 3')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '이전' }));
    expect(screen.getByRole('radio', { name: '테스트 선택 B' })).toBeChecked();
    await user.click(screen.getByRole('radio', { name: '테스트 선택 A' }));
    await user.click(screen.getByRole('button', { name: '다음' }));
    expect(screen.getByText('테스트 질문 2')).toBeInTheDocument();
    await user.click(screen.getByRole('radio', { name: '테스트 완료 A' }));
    await user.click(screen.getByRole('button', { name: '다음' }));
    expect(screen.getByText('추천 게임 2개를 찾았어요!')).toBeInTheDocument();
    expect(screen.getByText('가 확장 테스트')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '테스트 다시하기' }));
    await user.click(screen.getByRole('button', { name: '테스트 시작하기' }));
    expect(screen.getByRole('button', { name: '다음' })).toBeDisabled();
  });
  it('applies multi-category filters only on Apply, cancels draft, resets sort and opens details', async () => {
    const user = userEvent.setup();
    renderApp('/games');
    await user.click(screen.getByRole('button', { name: '2점대' }));
    await user.click(screen.getByRole('button', { name: '3점대' }));
    expect(screen.getByRole('status')).toHaveTextContent('총 3개의 게임');
    await user.click(screen.getByRole('button', { name: /카테고리별 보기/ }));
    let dialog = screen.getByRole('dialog');
    await user.click(within(dialog).getByRole('button', { name: '#전략' }));
    await user.click(within(dialog).getByRole('button', { name: '#협동' }));
    await user.click(within(dialog).getByRole('button', { name: '적용' }));
    expect(screen.getByRole('status')).toHaveTextContent('총 2개의 게임');
    await user.click(screen.getByRole('button', { name: /카테고리별 보기/ }));
    dialog = screen.getByRole('dialog');
    expect(within(dialog).getByRole('button', { name: /#전략/ })).toHaveAttribute('aria-pressed', 'true');
    await user.click(within(dialog).getByRole('button', { name: '#경쟁' }));
    await user.click(within(dialog).getByRole('button', { name: '취소' }));
    expect(screen.getByRole('status')).toHaveTextContent('총 2개의 게임');
    await user.selectOptions(screen.getByLabelText('게임 정렬'), 'weightDesc');
    expect(screen.getAllByRole('heading', { level: 2 }).at(-2)).toHaveTextContent('나 테스트');
    await user.click(screen.getByRole('button', { name: '초기화' }));
    expect(screen.getByRole('status')).toHaveTextContent('총 6개의 게임');
    expect(screen.getByLabelText('게임 정렬')).toHaveValue('name');
    await user.click(screen.getByRole('button', { name: /가 테스트/ }));
    dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText('가 확장 테스트')).toBeInTheDocument();
    expect(within(dialog).queryByRole('button', { name: '테스트 다시하기' })).not.toBeInTheDocument();
    await user.click(within(dialog).getByRole('button', { name: '닫기' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
