import { useEffect, useMemo } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Layout from './components/Layout';
import Intro from './pages/Intro';
import Quiz from './pages/Quiz';
import Result from './pages/Result';
import GameList from './pages/GameList';
import { boardGames, scenario } from './data';
import { chooseAnswer, currentQuestion, goNext, goPrevious, startQuiz, validateScenario } from './lib/quiz';
import { validateGames } from './lib/validateGames';
import { useQuiz } from './hooks/useQuiz';
import type { BoardGame } from './types/boardGame';
import type { QuizScenario } from './types/quiz';

export default function App({ games = boardGames, quiz = scenario }: { games?: BoardGame[]; quiz?: QuizScenario }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [session, setSession] = useQuiz(quiz);
  const errors = useMemo(() => [...validateGames(games), ...validateScenario(quiz, games)], [games, quiz]);
  useEffect(() => {
    if (errors.length) console.error('데이터 유효성 검사:', errors);
  }, [errors]);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const titles: Record<string, string> = { '/': '오늘의 보드게임', '/quiz': '취향 테스트', '/result': '추천 결과', '/games': '전체 게임 목록' };
    document.title = location.pathname === '/' ? titles['/'] : (titles[location.pathname] ?? '오늘의 보드게임') + ' | 오늘의 보드게임';
  }, [location.pathname]);
  const home = () => navigate('/');
  const allGames = () => navigate('/games');
  const begin = () => { setSession(startQuiz(quiz)); navigate('/quiz'); };
  const restart = () => { setSession(startQuiz(quiz)); home(); };
  const advance = () => {
    const next = goNext(quiz, session);
    setSession(next);
    if (next.resultId) navigate('/result');
    else if (next.cursor !== session.cursor) window.scrollTo({ top: 0, behavior: 'instant' });
  };
  const previous = () => {
    setSession(old => goPrevious(old));
    window.scrollTo({ top: 0, behavior: 'instant' });
  };
  const result = errors.length ? undefined : quiz.results.find(r => r.id === session.resultId);
  const recommended = (result?.gameIds ?? []).flatMap(id => games.filter(game => game.id === id && game.type === 'base'));
  return <Layout>
    <Routes>
      <Route path="/" element={<Intro onStart={begin} />} />
      <Route path="/quiz" element={<Quiz question={currentQuestion(quiz, session)} index={session.cursor}
        selected={session.visits[session.cursor]?.choiceId ?? null} onSelect={id => setSession(old => chooseAnswer(quiz, old, id))}
        onPrevious={previous} onNext={advance} onHome={home} onGames={allGames} invalid={errors.length > 0} />} />
      <Route path="/result" element={<Result recommended={recommended} games={games} onRestart={restart} onGames={allGames} />} />
      <Route path="/games" element={<GameList games={games} onHome={restart} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </Layout>;
}
