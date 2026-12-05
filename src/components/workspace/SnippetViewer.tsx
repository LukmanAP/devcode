import { Check, Code2, Copy } from 'lucide-react';
import { useState } from 'react';
import type {
  AlgorithmConfigMap,
  AlgorithmId,
  SnippetLanguage,
} from '../../types/algorithm';
import { generateSnippet } from '../../utils/snippets';

interface SnippetViewerProps {
  activeId: AlgorithmId;
  input: string;
  configs: AlgorithmConfigMap;
}

const LANGUAGES: { id: SnippetLanguage; label: string }[] = [
  { id: 'go', label: 'Go' },
  { id: 'nodejs', label: 'Node.js' },
  { id: 'python', label: 'Python' },
];

export function SnippetViewer({
  activeId,
  input,
  configs,
}: SnippetViewerProps) {
  const [lang, setLang] = useState<SnippetLanguage>('go');
  const [copied, setCopied] = useState(false);

  const code = generateSnippet(activeId, input, configs, lang);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="border-t border-slate-200 bg-slate-50/70 rounded-b-xl min-w-0">
      <div className="px-3 sm:px-4 py-2.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
          <Code2 className="w-3.5 h-3.5 text-blue-600" />
          <span>Code Snippet</span>
        </div>
        <div className="flex items-center gap-1 bg-slate-200/70 p-0.5 rounded-lg">
          {LANGUAGES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLang(item.id)}
              className={`px-2 py-0.5 rounded-md text-xs font-medium transition-colors ${
                lang === item.id
                  ? 'bg-white text-blue-600 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative p-3">
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code snippet"
          className="absolute top-4 right-4 inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300 shadow-2xs transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-600" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              Copy
            </>
          )}
        </button>
        <pre className="font-mono text-xs text-slate-700 bg-white border border-slate-200 rounded-lg p-3 pr-20 overflow-x-auto max-h-48 leading-relaxed">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}
