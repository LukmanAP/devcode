import { BookOpen, Info, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { AlgorithmId } from '../../types/algorithm';
import { ALGORITHM_INFO, type InfoLanguage } from '../../utils/algorithmInfo';

interface AlgorithmInfoModalProps {
  algorithmId: AlgorithmId | null;
  onClose: () => void;
}

export function AlgorithmInfoModal({
  algorithmId,
  onClose,
}: AlgorithmInfoModalProps) {
  const [lang, setLang] = useState<InfoLanguage>('id');

  useEffect(() => {
    if (!algorithmId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [algorithmId, onClose]);

  if (!algorithmId) return null;

  const entry = ALGORITHM_INFO[algorithmId];
  if (!entry) return null;

  const content = entry[lang];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-slate-900/50 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="algorithm-info-title"
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] sm:max-h-[85vh] bg-white rounded-2xl border border-slate-200 shadow-xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-4 sm:px-5 py-3.5 sm:py-4 border-b border-slate-200 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
              <Info className="w-4 h-4 text-blue-600" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2
                  id="algorithm-info-title"
                  className="text-base font-bold text-slate-900 truncate"
                >
                  {content.title}
                </h2>
                <span className="px-2 py-0.5 text-[11px] font-semibold rounded-full bg-blue-50 text-blue-600 border border-blue-200">
                  {content.badge}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Language Switcher */}
            <div
              className="flex items-center gap-0.5 bg-slate-100 p-0.5 rounded-lg border border-slate-200"
              role="group"
              aria-label="Language"
            >
              <button
                type="button"
                onClick={() => setLang('id')}
                className={`px-2 py-1 rounded-md text-xs font-semibold transition-colors ${
                  lang === 'id'
                    ? 'bg-white text-blue-600 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-1 rounded-md text-xs font-semibold transition-colors ${
                  lang === 'en'
                    ? 'bg-white text-blue-600 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-5 text-sm text-slate-700 leading-relaxed">
          {/* How It Works */}
          <section className="space-y-2.5">
            <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-blue-600" />
              {content.howItWorksTitle}
            </h3>
            <ol className="list-decimal list-inside space-y-1.5 text-slate-700">
              {content.steps.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ol>

            {/* Bit-level Example */}
            <div className="mt-2 p-3 rounded-lg bg-slate-50 border border-slate-200 font-mono text-xs text-slate-700 space-y-1">
              <div className="font-sans font-semibold text-slate-600 mb-1">
                {content.exampleTitle}
              </div>
              {content.exampleLines.map((line, idx) => (
                <div key={idx} className="overflow-x-auto whitespace-nowrap">
                  {line}
                </div>
              ))}
            </div>
          </section>

          {/* App Options */}
          {content.options && content.options.length > 0 && (
            <section className="space-y-2">
              <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                {content.optionsTitle}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {content.options.map((opt) => (
                  <div
                    key={opt.name}
                    className="p-2.5 rounded-lg bg-slate-50 border border-slate-200"
                  >
                    <div className="text-xs font-semibold text-slate-800">
                      {opt.name}
                    </div>
                    <p className="text-xs text-slate-500 mt-1 leading-snug">
                      {opt.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Use Cases */}
          <section className="space-y-2">
            <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
              {content.useCasesTitle}
            </h3>
            <ul className="space-y-2">
              {content.useCases.map((uc) => (
                <li
                  key={uc.title}
                  className="p-2.5 rounded-lg border border-slate-200 bg-white"
                >
                  <div className="text-xs font-semibold text-slate-800">
                    {uc.title}
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {uc.description}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
