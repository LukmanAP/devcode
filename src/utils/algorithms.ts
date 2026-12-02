import type {
  AlgorithmCategory,
  AlgorithmConfigMap,
  AlgorithmDefinition,
  AlgorithmId,
  ProcessResult,
} from '../types/algorithm';
import { processAesGcm } from './crypto/aes';
import { processMd5, processShaHash } from './crypto/hashing';
import { processHmacSha256 } from './crypto/hmac';
import { processJwt } from './crypto/jwt';
import { processBase64 } from './encoders/base64';
import { processBinary } from './encoders/binary';
import { processHex } from './encoders/hex';
import { processHtmlEntities } from './encoders/html';
import { processUrl } from './encoders/url';
import { processJson } from './formatters/json';
import { processTimestamp } from './formatters/timestamp';

export const CATEGORY_LABELS: Record<AlgorithmCategory, string> = {
  encoding: 'ENCODING & DECODING',
  cryptography: 'CRYPTOGRAPHY',
  hashing: 'HASHING',
  tokens: 'TOKENS & DATA',
};

export const CATEGORY_ORDER: AlgorithmCategory[] = [
  'encoding',
  'cryptography',
  'hashing',
  'tokens',
];

export const ALGORITHMS: AlgorithmDefinition[] = [
  {
    id: 'base64',
    name: 'Base64',
    category: 'encoding',
    description: 'Encode or decode UTF-8 text using Standard or URL-safe Base64.',
    keywords: ['base64', 'b64', 'encode', 'decode', 'url-safe'],
    defaultExtension: 'txt',
  },
  {
    id: 'url',
    name: 'URL Encode/Decode',
    category: 'encoding',
    description: 'Percent-encode or decode URI components safely.',
    keywords: ['url', 'uri', 'percent', 'encode', 'decode'],
    defaultExtension: 'txt',
  },
  {
    id: 'hex',
    name: 'Hex',
    category: 'encoding',
    description: 'Convert UTF-8 text to hexadecimal bytes and back.',
    keywords: ['hex', 'hexadecimal', 'bytes'],
    defaultExtension: 'txt',
  },
  {
    id: 'html',
    name: 'HTML Entities',
    category: 'encoding',
    description: 'Escape or unescape HTML special characters and entities.',
    keywords: ['html', 'entities', 'escape', 'xss'],
    defaultExtension: 'txt',
  },
  {
    id: 'binary',
    name: 'Binary to Text',
    category: 'encoding',
    description: 'Convert between UTF-8 text and 8-bit binary representation.',
    keywords: ['binary', 'bits', '01', 'ascii'],
    defaultExtension: 'txt',
  },
  {
    id: 'aes-gcm',
    name: 'AES-GCM',
    category: 'cryptography',
    description: 'Authenticated symmetric encryption using AES-128/192/256-GCM.',
    keywords: ['aes', 'aes-128', 'aes-192', 'aes-256', 'gcm', 'encrypt', 'decrypt', 'symmetric'],
    defaultExtension: 'txt',
  },
  {
    id: 'hmac-sha256',
    name: 'HMAC (SHA-256)',
    category: 'cryptography',
    description: 'Keyed-hash message authentication code using SHA-256.',
    keywords: ['hmac', 'mac', 'sha256', 'signature', 'auth'],
    defaultExtension: 'txt',
  },
  {
    id: 'sha256',
    name: 'SHA-256',
    category: 'hashing',
    description: 'Compute cryptographic 256-bit SHA-2 digest.',
    keywords: ['sha256', 'sha-256', 'hash', 'digest'],
    defaultExtension: 'txt',
  },
  {
    id: 'sha512',
    name: 'SHA-512',
    category: 'hashing',
    description: 'Compute cryptographic 512-bit SHA-2 digest.',
    keywords: ['sha512', 'sha-512', 'hash', 'digest'],
    defaultExtension: 'txt',
  },
  {
    id: 'md5',
    name: 'MD5',
    category: 'hashing',
    description: 'Compute 128-bit MD5 checksum (legacy compatibility only).',
    keywords: ['md5', 'checksum', 'hash'],
    defaultExtension: 'txt',
  },
  {
    id: 'jwt',
    name: 'JWT Debugger',
    category: 'tokens',
    description: 'Decode, verify, and sign JSON Web Tokens locally.',
    keywords: ['jwt', 'token', 'jose', 'hs256', 'bearer'],
    defaultExtension: 'json',
  },
  {
    id: 'json',
    name: 'JSON Formatter',
    category: 'tokens',
    description: 'Prettify, minify, escape, or unescape JSON payloads.',
    keywords: ['json', 'prettify', 'minify', 'format', 'escape'],
    defaultExtension: 'json',
  },
  {
    id: 'timestamp',
    name: 'Timestamp Converter',
    category: 'tokens',
    description: 'Convert between Unix epoch timestamps and ISO/local dates.',
    keywords: ['timestamp', 'unix', 'epoch', 'date', 'iso'],
    defaultExtension: 'txt',
  },
];

export const DEFAULT_CONFIGS: AlgorithmConfigMap = {
  base64: {
    mode: 'encode',
    urlSafe: false,
    lineBreaks: false,
    padding: true,
  },
  url: { mode: 'encode' },
  hex: { mode: 'encode' },
  html: { mode: 'encode' },
  binary: { mode: 'encode' },
  'aes-gcm': {
    mode: 'encrypt',
    keySize: 256,
    secretKey: 'devcodec-demo-secret-key',
    iv: 'AAAAAAAAAAAAAAAA',
    aad: '',
  },
  'hmac-sha256': {
    secretKey: 'super-secret-hmac-key',
    outputFormat: 'hex',
  },
  sha256: { outputFormat: 'hex-lower' },
  sha512: { outputFormat: 'hex-lower' },
  md5: { outputFormat: 'hex-lower' },
  jwt: {
    mode: 'decode',
    secretKey: 'your-256-bit-secret',
    alg: 'HS256',
  },
  json: { action: 'prettify' },
  timestamp: { mode: 'unix-to-date' },
};

// Pre-signed HS256 JWT with secret "your-256-bit-secret"
const DEFAULT_JWT =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkFkYSBMb3ZlbGFjZSIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTUxNjIzOTAyMn0.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';

export function getDefaultInput(
  id: AlgorithmId,
  configs: AlgorithmConfigMap
): string {
  switch (id) {
    case 'base64':
      return configs.base64.mode === 'encode'
        ? 'DevCodec: 100% Client-Side Cryptography & Encoding!'
        : 'RGV2Q29kZWM6IDEwMCUgQ2xpZW50LVNpZGUgQ3J5cHRvZ3JhcGh5ICYgRW5jb2Rpbmch';
    case 'url':
      return configs.url.mode === 'encode'
        ? 'https://devcodec.local/search?q=hello world&tag=crypto+utils'
        : 'https%3A%2F%2Fdevcodec.local%2Fsearch%3Fq%3Dhello%20world%26tag%3Dcrypto%2Butils';
    case 'hex':
      return configs.hex.mode === 'encode' ? 'DevCodec 2026' : '446576436f6465632032303236';
    case 'html':
      return configs.html.mode === 'encode'
        ? '<div class="card">5 > 3 & "safe"</div>'
        : '&lt;div class=&quot;card&quot;&gt;5 &gt; 3 &amp; &quot;safe&quot;&lt;/div&gt;';
    case 'binary':
      return configs.binary.mode === 'encode'
        ? 'Hi!'
        : '01001000 01101001 00100001';
    case 'aes-gcm':
      return configs['aes-gcm'].mode === 'encrypt'
        ? '{"user":"ada","scope":["read","write"],"zeroTrust":true}'
        : '';
    case 'hmac-sha256':
      return 'POST\n/v1/webhooks/stripe\n1733072400';
    case 'sha256':
    case 'sha512':
    case 'md5':
      return 'The quick brown fox jumps over the lazy dog';
    case 'jwt':
      return configs.jwt.mode === 'decode'
        ? DEFAULT_JWT
        : JSON.stringify(
            {
              sub: 'usr_9821',
              name: 'Ada Lovelace',
              role: 'engineer',
              iat: Math.floor(Date.now() / 1000),
            },
            null,
            2
          );
    case 'json':
      if (configs.json.action === 'unescape') {
        return '{"hello":"world","nested":{"ok":true}}'.replace(/"/g, '\\"');
      }
      return '{"service":"DevCodec","clientSide":true,"algorithms":["AES-GCM","HMAC-SHA256","JWT"],"meta":{"version":1,"zeroTrust":true}}';
    case 'timestamp':
      return configs.timestamp.mode === 'unix-to-date'
        ? String(Math.floor(Date.now() / 1000))
        : new Date().toISOString();
  }
}

export function getInputPlaceholder(
  id: AlgorithmId,
  configs: AlgorithmConfigMap
): string {
  if (id === 'aes-gcm' && configs['aes-gcm'].mode === 'decrypt') {
    return 'Paste Base64 ciphertext to decrypt...';
  }
  return getDefaultInput(id, configs);
}

export async function runAlgorithm(
  id: AlgorithmId,
  input: string,
  configs: AlgorithmConfigMap
): Promise<ProcessResult> {
  switch (id) {
    case 'base64':
      return processBase64(input, configs.base64);
    case 'url':
      return processUrl(input, configs.url);
    case 'hex':
      return processHex(input, configs.hex);
    case 'html':
      return processHtmlEntities(input, configs.html);
    case 'binary':
      return processBinary(input, configs.binary);
    case 'aes-gcm':
      return processAesGcm(input, configs['aes-gcm']);
    case 'hmac-sha256':
      return processHmacSha256(input, configs['hmac-sha256']);
    case 'sha256':
      return processShaHash(input, 'SHA-256', configs.sha256);
    case 'sha512':
      return processShaHash(input, 'SHA-512', configs.sha512);
    case 'md5':
      return processMd5(input, configs.md5);
    case 'jwt':
      return processJwt(input, configs.jwt);
    case 'json':
      return processJson(input, configs.json);
    case 'timestamp':
      return processTimestamp(input, configs.timestamp);
  }
}
