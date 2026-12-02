export type AlgorithmCategory =
  | 'encoding'
  | 'cryptography'
  | 'hashing'
  | 'tokens';

export type AlgorithmId =
  | 'base64'
  | 'url'
  | 'hex'
  | 'html'
  | 'binary'
  | 'aes-gcm'
  | 'hmac-sha256'
  | 'sha256'
  | 'sha512'
  | 'md5'
  | 'jwt'
  | 'json'
  | 'timestamp';

export type EncodeDecodeMode = 'encode' | 'decode';
export type AesKeySize = 128 | 192 | 256;
export type HashOutputFormat = 'hex-lower' | 'hex-upper' | 'base64';
export type JwtAlgorithm = 'HS256' | 'HS384' | 'HS512';
export type JsonAction = 'prettify' | 'minify' | 'escape' | 'unescape';
export type TimestampMode = 'unix-to-date' | 'date-to-unix';

export interface Base64Config {
  mode: EncodeDecodeMode;
  urlSafe: boolean;
  lineBreaks: boolean;
  padding: boolean;
}

export interface SimpleEncodeDecodeConfig {
  mode: EncodeDecodeMode;
}

export interface AesGcmConfig {
  mode: 'encrypt' | 'decrypt';
  keySize: AesKeySize;
  secretKey: string;
  iv: string;
  aad: string;
}

export interface HmacConfig {
  secretKey: string;
  outputFormat: 'hex' | 'base64';
}

export interface HashConfig {
  outputFormat: HashOutputFormat;
}

export interface JwtConfig {
  mode: 'decode' | 'sign';
  secretKey: string;
  alg: JwtAlgorithm;
}

export interface JsonConfig {
  action: JsonAction;
}

export interface TimestampConfig {
  mode: TimestampMode;
}

export interface AlgorithmConfigMap {
  base64: Base64Config;
  url: SimpleEncodeDecodeConfig;
  hex: SimpleEncodeDecodeConfig;
  html: SimpleEncodeDecodeConfig;
  binary: SimpleEncodeDecodeConfig;
  'aes-gcm': AesGcmConfig;
  'hmac-sha256': HmacConfig;
  sha256: HashConfig;
  sha512: HashConfig;
  md5: HashConfig;
  jwt: JwtConfig;
  json: JsonConfig;
  timestamp: TimestampConfig;
}

export interface AlgorithmDefinition {
  id: AlgorithmId;
  name: string;
  category: AlgorithmCategory;
  description: string;
  keywords: string[];
  defaultExtension: 'txt' | 'json';
}

export interface ProcessStatus {
  type: 'success' | 'error' | 'info';
  message: string;
}

export interface ProcessResult {
  output: string;
  status?: ProcessStatus;
  fileExtension?: 'txt' | 'json';
}

export type SnippetLanguage = 'go' | 'nodejs' | 'python';
