import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Info,
} from 'lucide-react';
import { useState } from 'react';
import type {
  AlgorithmConfigMap,
  AlgorithmId,
  ProcessResult,
} from '../../types/algorithm';
import { JsonHighlight } from './JsonHighlight';
import { SnippetViewer } from './SnippetViewer';

interface OutputPanelProps {
  activeId: AlgorithmId;
  input: string;
  configs: AlgorithmConfigMap;
  result: ProcessResult;
}

export function OutputPanel({
  activeId,
  input,
  configs,
  result,
}: OutputPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!result.output) return;
    try {
      await navigator.clipboard.writeText(result.output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleDownload = () => {
    if (!result.output) return;
    const ext = result.fileExtension ?? 'txt';
    const mime = ext === 'json' ? 'application/json' : 'text/plain';
    const blob = new Blob([result.output], { type: `${mime};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `devcodec-${activeId}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderStatus = () => {
    if (!result.status) return null;
    const { type, message } = result.status;

    if (type === 'error') {
      return (
        <div
          role="alert"
          className="mx-4 mb-3 px-3 py-2 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-start gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
          <span>{message}</span>
        </div>
      );
    }

    if (type === 'info') {
      return (
        <div className="mx-4 mb-3 px-3 py-2 rounded-lg bg-blue-50 border border-blue-200 text-blue-700 text-xs font-medium flex items-center gap-2">
          <Info className="w-4 h-4 shrink-0 text-blue-600" />
          <span>{message}</span>
        </div>
      );
    }

    return (
      <div className="mx-4 mb-3 px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium flex items-center gap-2">
        <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
        <span>{message}</span>
      </div>
    );
  };

  return (
    <section className="w-full min-w-0 bg-white rounded-xl border border-slate-200 shadow-xs flex flex-col min-h-[280px] lg:min-h-[420px]">
      {/* Header */}
      <div className="px-3 sm:px-4 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold tracking-wider text-slate-500 uppercase">
          OUTPUT
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleDownload}
            disabled={!result.output}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200 disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Download
          </button>
          <button
            type="button"
            onClick={handleCopy}
            disabled={!result.output}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-md text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:pointer-events-none transition-colors shadow-2xs"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy
              </>
            )}
          </button>
        </div>
      </div>

      {/* Output Area */}
      <div className="flex-1 p-3 sm:p-4 flex flex-col min-w-0">
        {activeId === 'json' &&
        result.fileExtension === 'json' &&
        result.output ? (
          <JsonHighlight code={result.output} />
        ) : (
          <textarea
            readOnly
            value={result.output}
            placeholder="Processed output will appear here..."
            spellCheck={false}
            aria-label="Output result"
            className="w-full flex-1 min-h-[160px] resize-y font-mono text-sm text-slate-800 placeholder:text-slate-400 bg-slate-50 border border-slate-200 rounded-lg p-3 focus:outline-none"
          />
        )}
      </div>

      {/* Status Banner */}
      {renderStatus()}

      {/* Developer Code Snippet View */}
      <SnippetViewer activeId={activeId} input={input} configs={configs} />
    </section>
  );
}
