import type { ProcessResult, SimpleEncodeDecodeConfig } from '../../types/algorithm';

const ENCODE_MAP: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

const NAMED_DECODE_MAP: Record<string, string> = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&apos;': "'",
  '&nbsp;': '\u00A0',
};

export function processHtmlEntities(
  input: string,
  config: SimpleEncodeDecodeConfig
): ProcessResult {
  if (!input) {
    return { output: '' };
  }

  if (config.mode === 'encode') {
    const encoded = input.replace(/[&<>"']/g, (ch) => ENCODE_MAP[ch] ?? ch);
    return {
      output: encoded,
      status: { type: 'success', message: 'HTML entities encoded' },
    };
  }

  const decoded = input
    .replace(/&(amp|lt|gt|quot|apos|nbsp|#39);/gi, (match) => {
      const lower = match.toLowerCase();
      return NAMED_DECODE_MAP[lower] ?? match;
    })
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCodePoint(Number(dec)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex: string) =>
      String.fromCodePoint(parseInt(hex, 16))
    );

  return {
    output: decoded,
    status: { type: 'success', message: 'HTML entities decoded' },
  };
}
