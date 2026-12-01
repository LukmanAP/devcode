import type { Base64Config, ProcessResult } from '../../types/algorithm';

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64ToBytes(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function processBase64(input: string, config: Base64Config): ProcessResult {
  if (!input) {
    return { output: '' };
  }

  try {
    if (config.mode === 'encode') {
      const encoder = new TextEncoder();
      let encoded = bytesToBase64(encoder.encode(input));

      if (config.urlSafe) {
        encoded = encoded.replace(/\+/g, '-').replace(/\//g, '_');
      }

      if (!config.padding) {
        encoded = encoded.replace(/=+$/, '');
      }

      if (config.lineBreaks) {
        encoded = encoded.match(/.{1,76}/g)?.join('\n') ?? encoded;
      }

      return {
        output: encoded,
        status: { type: 'success', message: 'Encoded to Base64' },
      };
    } else {
      let normalized = input.replace(/\s+/g, '');
      if (config.urlSafe || normalized.includes('-') || normalized.includes('_')) {
        normalized = normalized.replace(/-/g, '+').replace(/_/g, '/');
      }
      const mod = normalized.length % 4;
      if (mod === 1) {
        throw new Error('Invalid Base64 string length');
      }
      if (mod > 0) {
        normalized += '='.repeat(4 - mod);
      }

      const bytes = base64ToBytes(normalized);
      const decoded = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
      return {
        output: decoded,
        status: { type: 'success', message: 'Decoded from Base64' },
      };
    }
  } catch (err) {
    return {
      output: '',
      status: {
        type: 'error',
        message: err instanceof Error ? err.message : 'Invalid Base64 input',
      },
    };
  }
}
