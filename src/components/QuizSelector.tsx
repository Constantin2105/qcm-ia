import type { QCM } from '../data/types';

interface QuizSelectorProps {
  qcms: QCM[];
  onSelect: (qcm: QCM) => void;
}

const icons: Record<string, string> = {
  apriori: '📊',
  arbres: '🌳',
  dbscan: '🔵',
  pca: '📐',
  regression: '📈',
  svm: '⚡',
};

export function QuizSelector({ qcms, onSelect }: QuizSelectorProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">
            QCM Intelligence Artificielle
          </h1>
          <p className="text-slate-400 text-lg">
            Choisissez un thème et testez vos connaissances — Note sur 50
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {qcms.map((qcm) => (
            <button
              key={qcm.id}
              onClick={() => onSelect(qcm)}
              className="group relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6 text-left transition-all duration-300 hover:bg-white/10 hover:border-indigo-500/50 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-900"
            >
              <span className="text-4xl mb-4 block">
                {icons[qcm.id] ?? '📝'}
              </span>
              <h2 className="text-xl font-semibold text-white mb-2">
                {qcm.title}
              </h2>
              <p className="text-slate-400 text-sm">
                {qcm.totalQuestions} questions
              </p>
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
