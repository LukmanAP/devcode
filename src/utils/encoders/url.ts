import type { ProcessResult, SimpleEncodeDecodeConfig } from '../../types/algorithm';

export function processUrl(input: string, config: SimpleEncodeDecodeConfig): ProcessResult {
  if (!input) {
    return { output: '' };
  }

  try {
    if (config.mode === 'encode') {
      return {
        output: encodeURIComponent(input),
        status: { type: 'success', message: 'URL encoded' },
      };
    }
    return {
      output: decodeURIComponent(input.replace(/\+/g, ' ')),
      status: { type: 'success', message: 'URL decoded' },
    };
  } catch {
    return {
      output: '',
      status: { type: 'error', message: 'Malformed URI sequence in input' },
    };
  }
}
