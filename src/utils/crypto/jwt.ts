import { decodeJwt, decodeProtectedHeader, jwtVerify, SignJWT } from 'jose';
import type { JwtConfig, ProcessResult } from '../../types/algorithm';

export async function processJwt(
  input: string,
  config: JwtConfig
): Promise<ProcessResult> {
  if (!input.trim()) {
    return { output: '' };
  }

  if (config.mode === 'sign') {
    if (!config.secretKey) {
      return {
        output: '',
        status: { type: 'error', message: 'Secret Key is required to sign a JWT' },
      };
    }

    let payload: Record<string, unknown>;
    try {
      const parsed = JSON.parse(input);
      if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
        return {
          output: '',
          status: { type: 'error', message: 'JWT payload must be a JSON object' },
        };
      }
      payload = parsed as Record<string, unknown>;
    } catch {
      return {
        output: '',
        status: { type: 'error', message: 'Invalid JSON payload for JWT signing' },
      };
    }

    try {
      const secret = new TextEncoder().encode(config.secretKey);
      const token = await new SignJWT(payload)
        .setProtectedHeader({ alg: config.alg, typ: 'JWT' })
        .sign(secret);

      return {
        output: token,
        fileExtension: 'txt',
        status: {
          type: 'success',
          message: `Signed JWT with ${config.alg}`,
        },
      };
    } catch (err) {
      return {
        output: '',
        status: {
          type: 'error',
          message: err instanceof Error ? err.message : 'JWT signing failed',
        },
      };
    }
  }

  // Decode & Verify mode
  const token = input.trim();
  try {
    const header = decodeProtectedHeader(token);
    const payload = decodeJwt(token);
    const formatted = JSON.stringify({ header, payload }, null, 2);

    if (!config.secretKey) {
      return {
        output: formatted,
        fileExtension: 'json',
        status: {
          type: 'info',
          message: 'Decoded (Unverified — provide Secret Key to verify signature)',
        },
      };
    }

    try {
      const secret = new TextEncoder().encode(config.secretKey);
      await jwtVerify(token, secret, {
        algorithms: [config.alg],
      });
      return {
        output: formatted,
        fileExtension: 'json',
        status: {
          type: 'success',
          message: `Auth: Success (Signature Verified with ${config.alg})`,
        },
      };
    } catch (verifyErr) {
      return {
        output: formatted,
        fileExtension: 'json',
        status: {
          type: 'error',
          message:
            verifyErr instanceof Error
              ? `Verification failed: ${verifyErr.message}`
              : 'Invalid JWT signature',
        },
      };
    }
  } catch {
    return {
      output: '',
      status: { type: 'error', message: 'Invalid JWT format' },
    };
  }
}
