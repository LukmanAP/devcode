import type { HmacConfig, ProcessResult } from '../../types/algorithm';

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export async function processHmacSha256(
  input: string,
  config: HmacConfig
): Promise<ProcessResult> {
  if (!input) {
    return { output: '' };
  }

  if (!config.secretKey) {
    return {
      output: '',
      status: { type: 'error', message: 'Secret Key is required for HMAC-SHA256' },
    };
  }

  try {
    const encoder = new TextEncoder();
    const cryptoKey = await crypto.subtle.importKey(
      'raw',
      encoder.encode(config.secretKey),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    );

    const signature = await crypto.subtle.sign(
      'HMAC',
      cryptoKey,
      encoder.encode(input)
    );
    const bytes = new Uint8Array(signature);
    const output =
      config.outputFormat === 'base64' ? bytesToBase64(bytes) : bytesToHex(bytes);

    return {
      output,
      status: {
        type: 'success',
        message: `HMAC-SHA256 generated (${config.outputFormat.toUpperCase()})`,
      },
    };
  } catch (err) {
    return {
      output: '',
      status: {
        type: 'error',
        message: err instanceof Error ? err.message : 'HMAC computation failed',
      },
    };
  }
}
