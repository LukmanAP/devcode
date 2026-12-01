import type { ProcessResult, TimestampConfig } from '../../types/algorithm';

export function processTimestamp(
  input: string,
  config: TimestampConfig
): ProcessResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return { output: '' };
  }

  if (config.mode === 'unix-to-date') {
    const num = Number(trimmed);
    if (!Number.isFinite(num)) {
      return {
        output: '',
        status: { type: 'error', message: 'Invalid Unix timestamp (expected a number)' },
      };
    }

    // Treat 13+ digit numbers as milliseconds, otherwise seconds
    const isMillis = Math.abs(num) >= 1e12;
    const ms = isMillis ? num : num * 1000;
    const date = new Date(ms);

    if (Number.isNaN(date.getTime())) {
      return {
        output: '',
        status: { type: 'error', message: 'Timestamp is out of valid Date range' },
      };
    }

    const output = [
      `ISO 8601 (UTC) : ${date.toISOString()}`,
      `UTC String     : ${date.toUTCString()}`,
      `Local String   : ${date.toLocaleString()}`,
      `Seconds        : ${Math.floor(ms / 1000)}`,
      `Milliseconds   : ${Math.trunc(ms)}`,
    ].join('\n');

    return {
      output,
      status: {
        type: 'success',
        message: `Parsed as ${isMillis ? 'milliseconds' : 'seconds'}`,
      },
    };
  }

  // date-to-unix
  const date = new Date(trimmed);
  if (Number.isNaN(date.getTime())) {
    return {
      output: '',
      status: {
        type: 'error',
        message: 'Could not parse date string (try ISO 8601 e.g. 2026-12-01T16:00:00Z)',
      },
    };
  }

  const ms = date.getTime();
  const output = [
    `Unix (Seconds)      : ${Math.floor(ms / 1000)}`,
    `Unix (Milliseconds) : ${ms}`,
    `ISO 8601 (UTC)      : ${date.toISOString()}`,
    `Local String        : ${date.toLocaleString()}`,
  ].join('\n');

  return {
    output,
    status: { type: 'success', message: 'Converted date string to Unix timestamp' },
  };
}
