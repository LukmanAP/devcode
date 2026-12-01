import type { JsonConfig, ProcessResult } from '../../types/algorithm';

export function processJson(input: string, config: JsonConfig): ProcessResult {
  if (!input.trim()) {
    return { output: '' };
  }

  try {
    if (config.action === 'prettify') {
      const parsed = JSON.parse(input);
      return {
        output: JSON.stringify(parsed, null, 2),
        fileExtension: 'json',
        status: { type: 'success', message: 'Valid JSON (Prettified with 2 spaces)' },
      };
    }

    if (config.action === 'minify') {
      const parsed = JSON.parse(input);
      return {
        output: JSON.stringify(parsed),
        fileExtension: 'json',
        status: { type: 'success', message: 'Valid JSON (Minified)' },
      };
    }

    if (config.action === 'escape') {
      const escaped = JSON.stringify(input);
      return {
        output: escaped.slice(1, -1),
        fileExtension: 'txt',
        status: { type: 'success', message: 'String escaped for JSON' },
      };
    }

    // unescape
    const trimmed = input.trim();
    const wrapped =
      trimmed.startsWith('"') && trimmed.endsWith('"') ? trimmed : `"${trimmed}"`;
    const unescaped = JSON.parse(wrapped);
    if (typeof unescaped !== 'string') {
      throw new Error('Input could not be unescaped as a string');
    }
    return {
      output: unescaped,
      fileExtension: 'txt',
      status: { type: 'success', message: 'JSON string unescaped' },
    };
  } catch (err) {
    return {
      output: '',
      status: {
        type: 'error',
        message: err instanceof Error ? err.message : 'Invalid JSON input',
      },
    };
  }
}
