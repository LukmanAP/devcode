import type { ProcessResult, SimpleEncodeDecodeConfig } from '../../types/algorithm';

export function processBinary(input: string, config: SimpleEncodeDecodeConfig): ProcessResult {
  if (!input) {
    return { output: '' };
  }

  try {
    if (config.mode === 'encode') {
      const bytes = new TextEncoder().encode(input);
      const binary = Array.from(bytes)
        .map((b) => b.toString(2).padStart(8, '0'))
        .join(' ');
      return {
        output: binary,
        status: { type: 'success', message: `Encoded ${bytes.length} bytes to Binary` },
      };
    }

    const trimmed = input.trim();
    const groups = trimmed.includes(' ')
      ? trimmed.split(/\s+/)
      : trimmed.match(/.{1,8}/g) ?? [];

    if (groups.length === 0 || groups.some((g) => !/^[01]{1,8}$/.test(g))) {
      return {
        output: '',
        status: { type: 'error', message: 'Invalid binary input (expected 8-bit groups of 0 and 1)' },
      };
    }

    const bytes = new Uint8Array(groups.map((g) => parseInt(g, 2)));
    const decoded = new TextDecoder('utf-8', { fatal: false }).decode(bytes);
    return {
      output: decoded,
      status: { type: 'success', message: `Decoded ${bytes.length} bytes from Binary` },
    };
  } catch (err) {
    return {
      output: '',
      status: {
        type: 'error',
        message: err instanceof Error ? err.message : 'Binary conversion failed',
      },
    };
  }
}
