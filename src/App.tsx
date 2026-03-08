import { useState } from 'react';
import { QuizSelector } from './components/QuizSelector';
import { Quiz } from './components/Quiz';
import { QuizResults } from './components/QuizResults';
import { allQCMs } from './data';
import type { QCM } from './data/types';

type View = 'select' | 'quiz' | 'results';

function App() {
  const [view, setView] = useState<View>('select');
  const [selectedQCM, setSelectedQCM] = useState<QCM | null>(null);
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const handleSelectQCM = (qcm: QCM) => {
    setSelectedQCM(qcm);
    setView('quiz');
    setScore(0);
    setTotal(0);
    setAnswers({});
  };

  const handleFinish = (s: number, t: number, a: Record<number, string>) => {
    setScore(s);
    setTotal(t);
    setAnswers(a);
    setView('results');
  };

  const handleRestart = () => {
    setScore(0);
    setTotal(0);
    setAnswers({});
    setView('quiz');
  };

  const handleNewQuiz = () => {
    setSelectedQCM(null);
    setView('select');
  };

  return (
    <main className="min-h-screen">
      {view === 'select' && (
        <QuizSelector qcms={allQCMs} onSelect={handleSelectQCM} />
      )}
      {view === 'quiz' && selectedQCM && (
        <Quiz qcm={selectedQCM} onFinish={handleFinish} />
      )}
      {view === 'results' && selectedQCM && (
        <QuizResults
          qcm={selectedQCM}
          score={score}
          total={total}
          answers={answers}
          onRestart={handleRestart}
          onNewQuiz={handleNewQuiz}
        />
      )}
    </main>
  );
}

export default App;
