import type {
  AlgorithmConfigMap,
  AlgorithmId,
  SnippetLanguage,
} from '../types/algorithm';

function esc(value: string, quote: '"' | "'" = '"'): string {
  const escaped = value
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/\r/g, '\\r')
    .replace(/\t/g, '\\t');
  return quote === '"'
    ? escaped.replace(/"/g, '\\"')
    : escaped.replace(/'/g, "\\'");
}

function previewInput(input: string, fallback: string): string {
  const raw = input || fallback;
  return raw.length > 120 ? `${raw.slice(0, 120)}...` : raw;
}

export function generateSnippet(
  id: AlgorithmId,
  input: string,
  configs: AlgorithmConfigMap,
  lang: SnippetLanguage
): string {
  const sample = previewInput(input, 'hello world');

  switch (id) {
    case 'base64': {
      const cfg = configs.base64;
      if (lang === 'go') {
        const encName = cfg.urlSafe
          ? cfg.padding
            ? 'base64.URLEncoding'
            : 'base64.RawURLEncoding'
          : cfg.padding
            ? 'base64.StdEncoding'
            : 'base64.RawStdEncoding';
        return cfg.mode === 'encode'
          ? `package main

import (
\t"encoding/base64"
\t"fmt"
)

func main() {
\tinput := "${esc(sample)}"
\tencoded := ${encName}.EncodeToString([]byte(input))
\tfmt.Println(encoded)
}`
          : `package main

import (
\t"encoding/base64"
\t"fmt"
)

func main() {
\tencoded := "${esc(sample)}"
\tdecoded, err := ${encName}.DecodeString(encoded)
\tif err != nil {
\t\tpanic(err)
\t}
\tfmt.Println(string(decoded))
}`;
      }
      if (lang === 'nodejs') {
        const encoding = cfg.urlSafe ? 'base64url' : 'base64';
        return cfg.mode === 'encode'
          ? `const input = '${esc(sample, "'")}';
const encoded = Buffer.from(input, 'utf8').toString('${encoding}');
console.log(encoded);`
          : `const encoded = '${esc(sample, "'")}';
const decoded = Buffer.from(encoded, '${encoding}').toString('utf8');
console.log(decoded);`;
      }
      const fn = cfg.urlSafe ? 'urlsafe_b64' : 'b64';
      return cfg.mode === 'encode'
        ? `import base64

data = "${esc(sample)}".encode("utf-8")
encoded = base64.${fn}encode(data).decode("ascii")${cfg.padding ? '' : '.rstrip("=")'}
print(encoded)`
        : `import base64

encoded = "${esc(sample)}"
padded = encoded + "=" * (-len(encoded) % 4)
decoded = base64.${fn}decode(padded).decode("utf-8")
print(decoded)`;
    }

    case 'url': {
      const { mode } = configs.url;
      if (lang === 'go') {
        return mode === 'encode'
          ? `package main

import (
\t"fmt"
\t"net/url"
)

func main() {
\tfmt.Println(url.QueryEscape("${esc(sample)}"))
}`
          : `package main

import (
\t"fmt"
\t"net/url"
)

func main() {
\tdecoded, _ := url.QueryUnescape("${esc(sample)}")
\tfmt.Println(decoded)
}`;
      }
      if (lang === 'nodejs') {
        return mode === 'encode'
          ? `console.log(encodeURIComponent('${esc(sample, "'")}'));`
          : `console.log(decodeURIComponent('${esc(sample, "'")}'));`;
      }
      return mode === 'encode'
        ? `from urllib.parse import quote
print(quote("${esc(sample)}", safe=""))`
        : `from urllib.parse import unquote
print(unquote("${esc(sample)}"))`;
    }

    case 'hex': {
      const { mode } = configs.hex;
      if (lang === 'go') {
        return mode === 'encode'
          ? `package main

import (
\t"encoding/hex"
\t"fmt"
)

func main() {
\tfmt.Println(hex.EncodeToString([]byte("${esc(sample)}")))
}`
          : `package main

import (
\t"encoding/hex"
\t"fmt"
)

func main() {
\tb, _ := hex.DecodeString("${esc(sample)}")
\tfmt.Println(string(b))
}`;
      }
      if (lang === 'nodejs') {
        return mode === 'encode'
          ? `console.log(Buffer.from('${esc(sample, "'")}', 'utf8').toString('hex'));`
          : `console.log(Buffer.from('${esc(sample, "'")}', 'hex').toString('utf8'));`;
      }
      return mode === 'encode'
        ? `print("${esc(sample)}".encode("utf-8").hex())`
        : `print(bytes.fromhex("${esc(sample)}").decode("utf-8"))`;
    }

    case 'html': {
      const { mode } = configs.html;
      if (lang === 'go') {
        const fn = mode === 'encode' ? 'EscapeString' : 'UnescapeString';
        return `package main

import (
\t"fmt"
\t"html"
)

func main() {
\tfmt.Println(html.${fn}("${esc(sample)}"))
}`;
      }
      if (lang === 'nodejs') {
        return mode === 'encode'
          ? `const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
console.log(escapeHtml('${esc(sample, "'")}'));`
          : `const unescapeHtml = (s) =>
  s.replace(/&(amp|lt|gt|quot|#39);/g, (m) => ({ '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" }[m]));
console.log(unescapeHtml('${esc(sample, "'")}'));`;
      }
      const fn = mode === 'encode' ? 'escape' : 'unescape';
      return `import html
print(html.${fn}("${esc(sample)}"))`;
    }

    case 'binary': {
      const { mode } = configs.binary;
      if (lang === 'go') {
        return mode === 'encode'
          ? `package main

import "fmt"

func main() {
\tfor i, b := range []byte("${esc(sample)}") {
\t\tif i > 0 { fmt.Print(" ") }
\t\tfmt.Printf("%08b", b)
\t}
\tfmt.Println()
}`
          : `package main

import (
\t"fmt"
\t"strconv"
\t"strings"
)

func main() {
\tparts := strings.Fields("${esc(sample)}")
\tout := make([]byte, len(parts))
\tfor i, p := range parts {
\t\tv, _ := strconv.ParseUint(p, 2, 8)
\t\tout[i] = byte(v)
\t}
\tfmt.Println(string(out))
}`;
      }
      if (lang === 'nodejs') {
        return mode === 'encode'
          ? `const bits = [...Buffer.from('${esc(sample, "'")}')].map(b => b.toString(2).padStart(8, '0')).join(' ');
console.log(bits);`
          : `const bytes = '${esc(sample, "'")}'.trim().split(/\\s+/).map(b => parseInt(b, 2));
console.log(Buffer.from(bytes).toString('utf8'));`;
      }
      return mode === 'encode'
        ? `print(" ".join(f"{b:08b}" for b in "${esc(sample)}".encode("utf-8")))`
        : `print(bytes(int(b, 2) for b in "${esc(sample)}".split()).decode("utf-8"))`;
    }

    case 'aes-gcm': {
      const cfg = configs['aes-gcm'];
      const keyStr = cfg.secretKey || 'my-secret-password';
      const ivStr = cfg.iv || 'AAAAAAAAAAAAAAAA';
      const aadStr = cfg.aad;
      const keyBytes = cfg.keySize / 8;
      const goKeySlice = cfg.keySize === 256 ? 'key[:]' : `key[:${keyBytes}]`;
      const nodeKeySlice = cfg.keySize === 256 ? '' : `.subarray(0, ${keyBytes})`;
      const pyKeySlice = cfg.keySize === 256 ? '' : `[:${keyBytes}]`;

      if (lang === 'go') {
        return cfg.mode === 'encrypt'
          ? `package main

import (
\t"crypto/aes"
\t"crypto/cipher"
\t"crypto/sha256"
\t"encoding/base64"
\t"fmt"
)

func main() {
\tkey := sha256.Sum256([]byte("${esc(keyStr)}"))
\tiv, _ := base64.StdEncoding.DecodeString("${esc(ivStr)}")
\tblock, _ := aes.NewCipher(${goKeySlice})
\taead, _ := cipher.NewGCM(block)
\tvar aad []byte${aadStr ? ` = []byte("${esc(aadStr)}")` : ''}
\tciphertext := aead.Seal(nil, iv, []byte("${esc(sample)}"), aad)
\tfmt.Println(base64.StdEncoding.EncodeToString(ciphertext))
}`
          : `package main

import (
\t"crypto/aes"
\t"crypto/cipher"
\t"crypto/sha256"
\t"encoding/base64"
\t"fmt"
)

func main() {
\tkey := sha256.Sum256([]byte("${esc(keyStr)}"))
\tiv, _ := base64.StdEncoding.DecodeString("${esc(ivStr)}")
\tct, _ := base64.StdEncoding.DecodeString("${esc(sample)}")
\tblock, _ := aes.NewCipher(${goKeySlice})
\taead, _ := cipher.NewGCM(block)
\tvar aad []byte${aadStr ? ` = []byte("${esc(aadStr)}")` : ''}
\tplaintext, err := aead.Open(nil, iv, ct, aad)
\tif err != nil { panic(err) }
\tfmt.Println(string(plaintext))
}`;
      }
      if (lang === 'nodejs') {
        const nodeAlg = `aes-${cfg.keySize}-gcm`;
        return cfg.mode === 'encrypt'
          ? `import crypto from 'node:crypto';

const key = crypto.createHash('sha256').update('${esc(keyStr, "'")}').digest()${nodeKeySlice};
const iv = Buffer.from('${esc(ivStr, "'")}', 'base64');
const cipher = crypto.createCipheriv('${nodeAlg}', key, iv);${aadStr ? `\ncipher.setAAD(Buffer.from('${esc(aadStr, "'")}'));` : ''}
const enc = Buffer.concat([cipher.update('${esc(sample, "'")}', 'utf8'), cipher.final()]);
const tag = cipher.getAuthTag();
console.log(Buffer.concat([enc, tag]).toString('base64'));`
          : `import crypto from 'node:crypto';

const key = crypto.createHash('sha256').update('${esc(keyStr, "'")}').digest()${nodeKeySlice};
const iv = Buffer.from('${esc(ivStr, "'")}', 'base64');
const data = Buffer.from('${esc(sample, "'")}', 'base64');
const tag = data.subarray(data.length - 16);
const ciphertext = data.subarray(0, data.length - 16);
const decipher = crypto.createDecipheriv('${nodeAlg}', key, iv);
decipher.setAuthTag(tag);${aadStr ? `\ndecipher.setAAD(Buffer.from('${esc(aadStr, "'")}'));` : ''}
const dec = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
console.log(dec.toString('utf8'));`;
      }
      return cfg.mode === 'encrypt'
        ? `import base64, hashlib
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

key = hashlib.sha256(b"${esc(keyStr)}").digest()${pyKeySlice}
iv = base64.b64decode("${esc(ivStr)}")
aad = ${aadStr ? `b"${esc(aadStr)}"` : 'None'}
ct = AESGCM(key).encrypt(iv, b"${esc(sample)}", aad)
print(base64.b64encode(ct).decode("ascii"))`
        : `import base64, hashlib
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

key = hashlib.sha256(b"${esc(keyStr)}").digest()${pyKeySlice}
iv = base64.b64decode("${esc(ivStr)}")
ct = base64.b64decode("${esc(sample)}")
aad = ${aadStr ? `b"${esc(aadStr)}"` : 'None'}
pt = AESGCM(key).decrypt(iv, ct, aad)
print(pt.decode("utf-8"))`;
    }

    case 'hmac-sha256': {
      const cfg = configs['hmac-sha256'];
      const keyStr = cfg.secretKey || 'secret';
      if (lang === 'go') {
        const enc =
          cfg.outputFormat === 'base64'
            ? 'base64.StdEncoding.EncodeToString(mac.Sum(nil))'
            : 'hex.EncodeToString(mac.Sum(nil))';
        const imp = cfg.outputFormat === 'base64' ? 'encoding/base64' : 'encoding/hex';
        return `package main

import (
\t"crypto/hmac"
\t"crypto/sha256"
\t"${imp}"
\t"fmt"
)

func main() {
\tmac := hmac.New(sha256.New, []byte("${esc(keyStr)}"))
\tmac.Write([]byte("${esc(sample)}"))
\tfmt.Println(${enc})
}`;
      }
      if (lang === 'nodejs') {
        return `import crypto from 'node:crypto';

const sig = crypto
  .createHmac('sha256', '${esc(keyStr, "'")}')
  .update('${esc(sample, "'")}')
  .digest('${cfg.outputFormat}');
console.log(sig);`;
      }
      return cfg.outputFormat === 'base64'
        ? `import base64, hashlib, hmac

digest = hmac.new(b"${esc(keyStr)}", b"${esc(sample)}", hashlib.sha256).digest()
print(base64.b64encode(digest).decode("ascii"))`
        : `import hashlib, hmac

sig = hmac.new(b"${esc(keyStr)}", b"${esc(sample)}", hashlib.sha256).hexdigest()
print(sig)`;
    }

    case 'sha256':
    case 'sha512':
    case 'md5': {
      const fmt = configs[id].outputFormat;
      if (lang === 'go') {
        const pkg = id === 'md5' ? 'crypto/md5' : id === 'sha256' ? 'crypto/sha256' : 'crypto/sha512';
        const fn = id === 'md5' ? 'md5.Sum' : id === 'sha256' ? 'sha256.Sum256' : 'sha512.Sum512';
        const encImp = fmt === 'base64' ? 'encoding/base64' : 'encoding/hex';
        const encCall =
          fmt === 'base64'
            ? 'base64.StdEncoding.EncodeToString(sum[:])'
            : fmt === 'hex-upper'
              ? 'strings.ToUpper(hex.EncodeToString(sum[:]))'
              : 'hex.EncodeToString(sum[:])';
        return `package main

import (
\t"${pkg}"
\t"${encImp}"
\t"fmt"${fmt === 'hex-upper' ? '\n\t"strings"' : ''}
)

func main() {
\tsum := ${fn}([]byte("${esc(sample)}"))
\tfmt.Println(${encCall})
}`;
      }
      if (lang === 'nodejs') {
        const digestArg = fmt === 'base64' ? 'base64' : 'hex';
        const post = fmt === 'hex-upper' ? '.toUpperCase()' : '';
        return `import crypto from 'node:crypto';

const hash = crypto.createHash('${id}').update('${esc(sample, "'")}').digest('${digestArg}')${post};
console.log(hash);`;
      }
      if (fmt === 'base64') {
        return `import base64, hashlib

digest = hashlib.${id}(b"${esc(sample)}").digest()
print(base64.b64encode(digest).decode("ascii"))`;
      }
      return `import hashlib

h = hashlib.${id}(b"${esc(sample)}").hexdigest()${fmt === 'hex-upper' ? '.upper()' : ''}
print(h)`;
    }

    case 'jwt': {
      const cfg = configs.jwt;
      if (lang === 'go') {
        return `// Using github.com/golang-jwt/jwt/v5
package main

import (
\t"fmt"
\t"github.com/golang-jwt/jwt/v5"
)

func main() {
\tsecret := []byte("${esc(cfg.secretKey || 'your-256-bit-secret')}")
\ttokenStr := "${esc(sample)}"
\ttoken, err := jwt.Parse(tokenStr, func(t *jwt.Token) (any, error) {
\t\treturn secret, nil
\t})
\tfmt.Println(token.Valid, err)
}`;
      }
      if (lang === 'nodejs') {
        return cfg.mode === 'sign'
          ? `import { SignJWT } from 'jose';

const secret = new TextEncoder().encode('${esc(cfg.secretKey || 'your-256-bit-secret', "'")}');
const jwt = await new SignJWT({ sub: 'usr_9821' })
  .setProtectedHeader({ alg: '${cfg.alg}', typ: 'JWT' })
  .sign(secret);
console.log(jwt);`
          : `import { jwtVerify } from 'jose';

const secret = new TextEncoder().encode('${esc(cfg.secretKey || 'your-256-bit-secret', "'")}');
const { payload, protectedHeader } = await jwtVerify('${esc(sample, "'")}', secret);
console.log({ protectedHeader, payload });`;
      }
      return cfg.mode === 'sign'
        ? `import jwt  # pip install pyjwt

token = jwt.encode({"sub": "usr_9821"}, "${esc(cfg.secretKey || 'your-256-bit-secret')}", algorithm="${cfg.alg}")
print(token)`
        : `import jwt  # pip install pyjwt

decoded = jwt.decode("${esc(sample)}", "${esc(cfg.secretKey || 'your-256-bit-secret')}", algorithms=["${cfg.alg}"])
print(decoded)`;
    }

    case 'json': {
      const { action } = configs.json;
      if (lang === 'go') {
        return `package main

import (
\t"bytes"
\t"encoding/json"
\t"fmt"
)

func main() {
\tvar buf bytes.Buffer
\t_ = ${action === 'minify' ? 'json.Compact(&buf, []byte(`' + sample + '`))' : 'json.Indent(&buf, []byte(`' + sample + '`), "", "  ")'}
\tfmt.Println(buf.String())
}`;
      }
      if (lang === 'nodejs') {
        return action === 'minify'
          ? `console.log(JSON.stringify(JSON.parse('${esc(sample, "'")}')));`
          : `console.log(JSON.stringify(JSON.parse('${esc(sample, "'")}'), null, 2));`;
      }
      return action === 'minify'
        ? `import json
print(json.dumps(json.loads('${esc(sample, "'")}'), separators=(",", ":")))`
        : `import json
print(json.dumps(json.loads('${esc(sample, "'")}'), indent=2))`;
    }

    case 'timestamp': {
      const { mode } = configs.timestamp;
      if (lang === 'go') {
        return mode === 'unix-to-date'
          ? `package main

import (
\t"fmt"
\t"time"
)

func main() {
\tt := time.Unix(1733072400, 0).UTC()
\tfmt.Println(t.Format(time.RFC3339))
}`
          : `package main

import (
\t"fmt"
\t"time"
)

func main() {
\tt, _ := time.Parse(time.RFC3339, "${esc(sample)}")
\tfmt.Println(t.Unix())
}`;
      }
      if (lang === 'nodejs') {
        return mode === 'unix-to-date'
          ? `console.log(new Date(1733072400 * 1000).toISOString());`
          : `console.log(Math.floor(Date.parse('${esc(sample, "'")}') / 1000));`;
      }
      return mode === 'unix-to-date'
        ? `from datetime import datetime, timezone
print(datetime.fromtimestamp(1733072400, tz=timezone.utc).isoformat())`
        : `from datetime import datetime
print(int(datetime.fromisoformat("${esc(sample)}".replace("Z", "+00:00")).timestamp()))`;
    }
  }
}
