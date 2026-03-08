import type { QCM } from '../data/types';

interface QuizResultsProps {
  qcm: QCM;
  score: number;
  total: number;
  answers: Record<number, string>;
  onRestart: () => void;
  onNewQuiz: () => void;
}

export function QuizResults({ qcm, score, total, answers, onRestart, onNewQuiz }: QuizResultsProps) {
  const percentage = Math.round((score / total) * 100);
  const noteSur50 = Math.round((score / total) * 50);

  const getGradeColor = () => {
    if (percentage >= 80) return 'text-emerald-400';
    if (percentage >= 60) return 'text-amber-400';
    return 'text-rose-400';
  };

  const getGradeMessage = () => {
    if (percentage >= 80) return 'Excellent !';
    if (percentage >= 60) return 'Bien joué !';
    return 'Continuez à réviser !';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-2xl font-bold text-white mb-2">{qcm.title}</h1>
          <p className="text-slate-400">Résultats du QCM</p>
        </div>

        <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8 mb-8">
          <div className="text-center">
            <div className={`text-6xl font-bold mb-2 ${getGradeColor()}`}>
              {noteSur50}/50
            </div>
            <p className="text-xl text-white mb-4">{getGradeMessage()}</p>
            <p className="text-slate-400">
              {score} bonnes réponses sur {total} ({percentage}%)
            </p>
          </div>

          <div className="mt-8 pt-8 border-t border-white/10">
            <h2 className="text-lg font-semibold text-white mb-4">Détail des réponses</h2>
            <div className="space-y-4 max-h-[32rem] overflow-y-auto pr-2">
              {qcm.questions.map((q) => {
                const userAnswerId = answers[q.id];
                const isCorrect = userAnswerId === q.correct;
                const userOption = q.options.find((o) => o.id === userAnswerId);
                const correctOption = q.options.find((o) => o.id === q.correct);
                return (
                  <div
                    key={q.id}
                    className={`p-4 rounded-xl border ${
                      isCorrect
                        ? 'bg-emerald-500/10 border-emerald-500/20'
                        : 'bg-rose-500/10 border-rose-500/20'
                    }`}
                  >
                    <div className="flex items-start gap-3 mb-2">
                      <span className={`${isCorrect ? 'text-emerald-400' : 'text-rose-400'} shrink-0`}>
                        {isCorrect ? '✓' : '✗'}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-slate-300 font-medium mb-2">
                          <span className="text-slate-500">Q{q.id}.</span> {q.text}
                        </p>
                        {isCorrect ? (
                          <p className="text-emerald-300 text-sm">
                            Votre réponse : <strong>{q.correct})</strong> {correctOption?.text}
                          </p>
                        ) : (
                          <div className="space-y-1.5 text-sm">
                            {userAnswerId ? (
                              <p className="text-rose-300">
                                Votre réponse : <strong>{userAnswerId})</strong> {userOption?.text}
                              </p>
                            ) : (
                              <p className="text-rose-300">Non répondue</p>
                            )}
                            <p className="text-emerald-300">
                              Bonne réponse : <strong>{q.correct})</strong> {correctOption?.text}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={onRestart}
            className="flex-1 py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-500 transition-colors"
          >
            Recommencer ce QCM
          </button>
          <button
            onClick={onNewQuiz}
            className="flex-1 py-3 rounded-xl bg-white/10 border border-white/20 text-white font-medium hover:bg-white/20 transition-colors"
          >
            Choisir un autre QCM
          </button>
        </div>
      </div>
    </div>
  );
}
