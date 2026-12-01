import type { ProcessResult, SimpleEncodeDecodeConfig } from '../../types/algorithm';

export function processHex(input: string, config: SimpleEncodeDecodeConfig): ProcessResult {
  if (!input) {
    return { output: '' };
  }

  try {
    if (config.mode === 'encode') {
      const bytes = new TextEncoder().encode(input);
      const hex = Array.from(bytes)
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
      return {
        output: hex,
        status: { type: 'success', message: `Encoded ${bytes.length} bytes to Hex` },
      };
    }

    const cleaned = input.replace(/0x/gi, '').replace(/\s+/g, '');
    if (cleaned.length % 2 !== 0 || !/^[0-9a-fA-F]*$/.test(cleaned)) {
      return {
        output: '',
        status: { type: 'error', message: 'Invalid hexadecimal string' },
      };
    }

    const bytes = new Uint8Array(cleaned.length / 2);
    for (let i = 0; i < cleaned.length; i += 2) {
      bytes[i / 2] = parseInt(cleaned.slice(i, i + 2), 16);
    }
    const decoded = new TextDecoder('utf-8', { fatal: false }).decode(bytes);
    return {
      output: decoded,
      status: { type: 'success', message: `Decoded ${bytes.length} bytes from Hex` },
    };
  } catch (err) {
    return {
      output: '',
      status: {
        type: 'error',
        message: err instanceof Error ? err.message : 'Hex conversion failed',
      },
    };
  }
}
