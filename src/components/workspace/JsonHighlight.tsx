import type { ReactNode } from 'react';

const JSON_TOKEN_REGEX =
  /("(?:\\u[a-fA-F0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g;

export function JsonHighlight({ code }: { code: string }) {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  JSON_TOKEN_REGEX.lastIndex = 0;
  while ((match = JSON_TOKEN_REGEX.exec(code)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        <span key={`p-${keyIdx++}`} className="text-slate-500">
          {code.slice(lastIndex, match.index)}
        </span>
      );
    }

    const token = match[0];
    if (token.startsWith('"')) {
      if (match[2]) {
        // Object key + trailing whitespace/colon
        const colonIdx = token.lastIndexOf(':');
        const keyPart = token.slice(0, colonIdx);
        const colonPart = token.slice(colonIdx);
        nodes.push(
          <span key={`k-${keyIdx++}`} className="text-sky-700 font-medium">
            {keyPart}
          </span>,
          <span key={`c-${keyIdx++}`} className="text-slate-500">
            {colonPart}
          </span>
        );
      } else {
        nodes.push(
          <span key={`s-${keyIdx++}`} className="text-emerald-700">
            {token}
          </span>
        );
      }
    } else if (token === 'true' || token === 'false') {
      nodes.push(
        <span key={`b-${keyIdx++}`} className="text-purple-600 font-medium">
          {token}
        </span>
      );
    } else if (token === 'null') {
      nodes.push(
        <span key={`n-${keyIdx++}`} className="text-rose-500 italic">
          {token}
        </span>
      );
    } else {
      nodes.push(
        <span key={`num-${keyIdx++}`} className="text-amber-600">
          {token}
        </span>
      );
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < code.length) {
    nodes.push(
      <span key={`p-${keyIdx++}`} className="text-slate-500">
        {code.slice(lastIndex)}
      </span>
    );
  }

  return (
    <pre
      aria-label="Formatted JSON output"
      className="w-full flex-1 min-h-[160px] max-h-[360px] resize-y overflow-auto font-mono text-sm bg-slate-50 border border-slate-200 rounded-lg p-3 leading-relaxed whitespace-pre-wrap break-words"
    >
      <code>{nodes}</code>
    </pre>
  );
}
