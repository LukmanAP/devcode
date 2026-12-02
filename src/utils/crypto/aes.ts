import type { AesGcmConfig, AesKeySize, ProcessResult } from '../../types/algorithm';
import { decryptAes192Gcm, encryptAes192Gcm } from './aes192gcm';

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

async function deriveKeyBytes(
  password: string,
  keySize: AesKeySize
): Promise<Uint8Array> {
  const encoder = new TextEncoder();
  const digest = await crypto.subtle.digest('SHA-256', encoder.encode(password));
  return new Uint8Array(digest).slice(0, keySize / 8);
}

async function importWebCryptoAesKey(
  keyBytes: Uint8Array,
  keySize: 128 | 256
): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    'raw',
    keyBytes as BufferSource,
    { name: 'AES-GCM', length: keySize },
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
      status: {
        type: 'error',
        message: `Secret Key is required for AES-${config.keySize}-GCM`,
      },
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
    const keySize = config.keySize ?? 256;
    const keyBytes = await deriveKeyBytes(config.secretKey, keySize);
    const encoder = new TextEncoder();
    const aadBytes = config.aad ? encoder.encode(config.aad) : new Uint8Array(0);

    if (config.mode === 'encrypt') {
      const plaintextBytes = encoder.encode(input);
      let ciphertextBytes: Uint8Array;

      if (keySize === 192) {
        ciphertextBytes = encryptAes192Gcm(keyBytes, ivBytes, plaintextBytes, aadBytes);
      } else {
        const key = await importWebCryptoAesKey(keyBytes, keySize);
        const algorithm: AesGcmParams = {
          name: 'AES-GCM',
          iv: ivBytes as BufferSource,
          tagLength: 128,
        };
        if (config.aad) {
          algorithm.additionalData = aadBytes as BufferSource;
        }
        const ciphertextBuffer = await crypto.subtle.encrypt(
          algorithm,
          key,
          plaintextBytes
        );
        ciphertextBytes = new Uint8Array(ciphertextBuffer);
      }

      const output = bytesToBase64(ciphertextBytes);
      return {
        output,
        status: {
          type: 'success',
          message: `Encrypted with AES-${keySize}-GCM (128-bit Auth Tag)`,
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

      let plaintextBytes: Uint8Array;
      if (keySize === 192) {
        plaintextBytes = decryptAes192Gcm(keyBytes, ivBytes, ciphertextBytes, aadBytes);
      } else {
        const key = await importWebCryptoAesKey(keyBytes, keySize);
        const algorithm: AesGcmParams = {
          name: 'AES-GCM',
          iv: ivBytes as BufferSource,
          tagLength: 128,
        };
        if (config.aad) {
          algorithm.additionalData = aadBytes as BufferSource;
        }
        const plaintextBuffer = await crypto.subtle.decrypt(
          algorithm,
          key,
          ciphertextBytes as BufferSource
        );
        plaintextBytes = new Uint8Array(plaintextBuffer);
      }

      const output = new TextDecoder('utf-8', { fatal: true }).decode(plaintextBytes);
      return {
        output,
        status: {
          type: 'success',
          message: `Auth: Success (AES-${keySize}-GCM Tag Verified)`,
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
