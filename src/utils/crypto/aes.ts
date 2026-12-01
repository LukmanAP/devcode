import type { AesGcmConfig, ProcessResult } from '../../types/algorithm';

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64ToBytes(base64: string): Uint8Array {
  const cleaned = base64.replace(/\s+/g, '');
  const binary = atob(cleaned);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function generateRandomIv(): string {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  return bytesToBase64(iv);
}

export function generateRandomSecretKey(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(24));
  return bytesToBase64(bytes);
}

async function deriveAes256Key(password: string): Promise<CryptoKey> {
  const encoder = new TextEncoder();
  const keyMaterial = await crypto.subtle.digest('SHA-256', encoder.encode(password));
  return crypto.subtle.importKey(
    'raw',
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

export async function processAesGcm(
  input: string,
  config: AesGcmConfig
): Promise<ProcessResult> {
  if (!input) {
    return { output: '' };
  }

  if (!config.secretKey) {
    return {
      output: '',
      status: { type: 'error', message: 'Secret Key is required for AES-256-GCM' },
    };
  }

  if (!config.iv) {
    return {
      output: '',
      status: { type: 'error', message: 'IV / Nonce (12-byte Base64) is required' },
    };
  }

  let ivBytes: Uint8Array;
  try {
    ivBytes = base64ToBytes(config.iv);
  } catch {
    return {
      output: '',
      status: { type: 'error', message: 'IV must be a valid Base64 string' },
    };
  }

  if (ivBytes.length !== 12) {
    return {
      output: '',
      status: {
        type: 'error',
        message: `IV must be exactly 12 bytes (96 bits), got ${ivBytes.length} bytes`,
      },
    };
  }

  try {
    const key = await deriveAes256Key(config.secretKey);
    const encoder = new TextEncoder();
    const algorithm: AesGcmParams = {
      name: 'AES-GCM',
      iv: ivBytes as BufferSource,
      tagLength: 128,
    };

    if (config.aad) {
      algorithm.additionalData = encoder.encode(config.aad) as BufferSource;
    }

    if (config.mode === 'encrypt') {
      const ciphertextBuffer = await crypto.subtle.encrypt(
        algorithm,
        key,
        encoder.encode(input)
      );
      const output = bytesToBase64(new Uint8Array(ciphertextBuffer));
      return {
        output,
        status: {
          type: 'success',
          message: 'Encrypted with AES-256-GCM (128-bit Auth Tag)',
        },
      };
    } else {
      let ciphertextBytes: Uint8Array;
      try {
        ciphertextBytes = base64ToBytes(input);
      } catch {
        return {
          output: '',
          status: {
            type: 'error',
            message: 'Ciphertext must be a valid Base64 string',
          },
        };
      }

      const plaintextBuffer = await crypto.subtle.decrypt(
        algorithm,
        key,
        ciphertextBytes as BufferSource
      );
      const output = new TextDecoder('utf-8', { fatal: true }).decode(plaintextBuffer);
      return {
        output,
        status: {
          type: 'success',
          message: 'Auth: Success (Tag Verified)',
        },
      };
    }
  } catch {
    return {
      output: '',
      status: {
        type: 'error',
        message:
          config.mode === 'decrypt'
            ? 'Decryption failed: Invalid Secret Key, IV, AAD, or tampered ciphertext'
            : 'Encryption failed',
      },
    };
  }
}
