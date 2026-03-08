import { useState } from 'react';
import type { QCM, Question } from '../data/types';

interface QuizProps {
  qcm: QCM;
  onFinish: (score: number, total: number, answers: Record<number, string>) => void;
}

export function Quiz({ qcm, onFinish }: QuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const question = qcm.questions[currentIndex];
  const progress = ((currentIndex + 1) / qcm.totalQuestions) * 100;

  const handleAnswer = (optionId: string) => {
    const newAnswers = { ...answers, [question.id]: optionId };
    setAnswers(newAnswers);

    if (currentIndex < qcm.questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      const score = calculateScore(qcm.questions, newAnswers);
      onFinish(score, qcm.totalQuestions, newAnswers);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < qcm.questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else if (Object.keys(answers).length === qcm.totalQuestions) {
      const score = calculateScore(qcm.questions, answers);
      onFinish(score, qcm.totalQuestions, answers);
    }
  };

  const handleSubmit = () => {
    const score = calculateScore(qcm.questions, answers);
    onFinish(score, qcm.totalQuestions, answers);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">{qcm.title}</h1>
          <div className="flex items-center justify-between text-sm text-slate-400 mb-2">
            <span>Question {currentIndex + 1} / {qcm.totalQuestions}</span>
            <span>{Object.keys(answers).length} répondues</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 mb-6">
          <p className="text-lg text-white leading-relaxed mb-6">
            {question.text}
          </p>
          <div className="space-y-3">
            {question.options.map((option) => (
              <button
                key={option.id}
                onClick={() => handleAnswer(option.id)}
                className={`w-full p-4 rounded-xl text-left transition-all duration-200 border ${
                  answers[question.id] === option.id
                    ? 'bg-indigo-500/20 border-indigo-500 text-white'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:border-white/20'
                }`}
              >
                <span className="font-medium mr-2">{option.id}.</span>
                {option.text}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-white/10 transition-colors"
          >
            ← Précédent
          </button>
          {currentIndex < qcm.questions.length - 1 ? (
            <button
              onClick={handleNext}
              className="flex-1 px-6 py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-500 transition-colors"
            >
              Suivant →
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex-1 px-6 py-3 rounded-xl bg-emerald-600 text-white font-medium hover:bg-emerald-500 transition-colors"
            >
              Terminer et voir ma note
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function calculateScore(questions: Question[], answers: Record<number, string>): number {
  return questions.reduce((score, q) => {
    return score + (answers[q.id] === q.correct ? 1 : 0);
  }, 0);
}
