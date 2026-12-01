import { ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function NotFoundView({ onReset }: { onReset: () => void }) {
  const { t } = useApp();

  return (
    <main className="min-h-[100dvh] flex items-center justify-center px-4">
      <div className="max-w-md text-center space-y-5 rounded-3xl border border-line bg-surface p-8">
        <p className="font-mono text-sm text-accent">{t.notFound.code}</p>
        <h1 className="text-3xl font-semibold text-ink">{t.notFound.title}</h1>
        <p className="text-sm text-muted leading-relaxed">{t.notFound.description}</p>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 rounded-full bg-ink text-page px-6 py-2.5 text-sm font-medium hover:bg-accent hover:text-on-accent transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.notFound.backHome}</span>
        </button>
      </div>
    </main>
  );
}
