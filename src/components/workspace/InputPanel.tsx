import { ClipboardPaste, Trash2 } from 'lucide-react';
import { useState } from 'react';

interface InputPanelProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function InputPanel({
  value,
  onChange,
  placeholder = 'Enter or paste text to process...',
}: InputPanelProps) {
  const [pasteError, setPasteError] = useState(false);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      onChange(text);
      setPasteError(false);
    } catch {
      setPasteError(true);
      setTimeout(() => setPasteError(false), 2000);
    }
  };

  const byteCount = new TextEncoder().encode(value).length;

  return (
    <section className="w-full bg-white rounded-xl border border-slate-200 shadow-xs flex flex-col min-h-[260px] lg:min-h-[420px]">
      {/* Header */}
      <div className="px-3 sm:px-4 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold tracking-wider text-slate-500 uppercase">
          INPUT
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onChange('')}
            disabled={!value}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear
          </button>
          <button
            type="button"
            onClick={handlePaste}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            <ClipboardPaste className="w-3.5 h-3.5" />
            {pasteError ? 'Blocked' : 'Paste'}
          </button>
        </div>
      </div>

      {/* Textarea */}
      <div className="flex-1 p-3 sm:p-4 flex flex-col">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          spellCheck={false}
          aria-label="Input payload"
          className="w-full flex-1 min-h-[180px] lg:min-h-[280px] resize-y font-mono text-sm text-slate-800 placeholder:text-slate-400 bg-slate-50/60 border border-slate-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
        />
      </div>

      {/* Footer */}
      <div className="px-3 sm:px-4 py-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-1.5 text-xs text-slate-400">
        <span>Live auto-processing enabled</span>
        <span className="font-mono">
          {value.length} chars · {byteCount} bytes
        </span>
      </div>
    </section>
  );
}
