import { Clock, Eye, EyeOff, Plus, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import type {
  AesKeySize,
  AlgorithmConfigMap,
  AlgorithmId,
  HashOutputFormat,
  JsonAction,
  JwtAlgorithm,
} from '../../types/algorithm';
import { ALGORITHMS } from '../../utils/algorithms';
import {
  generateRandomIv,
  generateRandomSecretKey,
} from '../../utils/crypto/aes';

interface ConfigPanelProps {
  activeId: AlgorithmId;
  configs: AlgorithmConfigMap;
  onUpdateConfig: <K extends AlgorithmId>(
    id: K,
    patch: Partial<AlgorithmConfigMap[K]>
  ) => void;
  onSetNowTimestamp: () => void;
}

function SegmentedToggle<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="grid grid-flow-col auto-cols-fr gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200/80">
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              active
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

function ToggleSwitch({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-3 py-2 cursor-pointer select-none">
      <div>
        <div className="text-sm font-medium text-slate-700">{label}</div>
        {description && (
          <div className="text-xs text-slate-400">{description}</div>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
          checked ? 'bg-blue-600' : 'bg-slate-300'
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs transition-transform ${
            checked ? 'translate-x-4.5' : 'translate-x-1'
          }`}
        />
      </button>
    </label>
  );
}

function SecretInput({
  label,
  required,
  value,
  onChange,
  placeholder,
  onGenerate,
  generateLabel = '+ Generate Random Key',
}: {
  label: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  onGenerate?: () => void;
  generateLabel?: string;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-semibold text-slate-600">
          {label}
          {required && <span className="text-rose-500 ml-0.5">*</span>}
        </label>
        {onGenerate && (
          <button
            type="button"
            onClick={onGenerate}
            className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700"
          >
            <Plus className="w-3 h-3" />
            {generateLabel.replace(/^\+\s*/, '')}
          </button>
        )}
      </div>
      <div className="relative">
        <input
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          spellCheck={false}
          className="w-full h-9 pl-3 pr-9 font-mono text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Hide secret' : 'Show secret'}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
        >
          {visible ? (
            <EyeOff className="w-4 h-4" />
          ) : (
            <Eye className="w-4 h-4" />
          )}
        </button>
      </div>
    </div>
  );
}

export function ConfigPanel({
  activeId,
  configs,
  onUpdateConfig,
  onSetNowTimestamp,
}: ConfigPanelProps) {
  const alg = ALGORITHMS.find((a) => a.id === activeId);

  const renderControls = () => {
    switch (activeId) {
      case 'base64': {
        const cfg = configs.base64;
        return (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-slate-600">
                Operation Mode
              </span>
              <SegmentedToggle
                value={cfg.mode}
                onChange={(mode) => onUpdateConfig('base64', { mode })}
                options={[
                  { value: 'encode', label: 'Encode' },
                  { value: 'decode', label: 'Decode' },
                ]}
              />
            </div>

            <div className="divide-y divide-slate-100 border-t border-slate-100 pt-2">
              <ToggleSwitch
                label="URL Safe (- and _)"
                description="RFC 4648 §5 alphabet"
                checked={cfg.urlSafe}
                onChange={(urlSafe) => onUpdateConfig('base64', { urlSafe })}
              />
              <ToggleSwitch
                label="Line Breaks (76 chars)"
                description="Wrap encoded output at 76 columns"
                checked={cfg.lineBreaks}
                onChange={(lineBreaks) =>
                  onUpdateConfig('base64', { lineBreaks })
                }
              />
              <ToggleSwitch
                label="Padding (==)"
                description="Include trailing = padding characters"
                checked={cfg.padding}
                onChange={(padding) => onUpdateConfig('base64', { padding })}
              />
            </div>
          </div>
        );
      }

      case 'url':
      case 'hex':
      case 'html':
      case 'binary': {
        const cfg = configs[activeId];
        return (
          <div className="space-y-3">
            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-slate-600">
                Operation Mode
              </span>
              <SegmentedToggle
                value={cfg.mode}
                onChange={(mode) => onUpdateConfig(activeId, { mode })}
                options={[
                  { value: 'encode', label: 'Encode' },
                  { value: 'decode', label: 'Decode' },
                ]}
              />
            </div>
            <p className="text-xs text-slate-500 leading-relaxed pt-2">
              {alg?.description}
            </p>
          </div>
        );
      }

      case 'aes-gcm': {
        const cfg = configs['aes-gcm'];
        return (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-slate-600">
                Operation Mode
              </span>
              <SegmentedToggle
                value={cfg.mode}
                onChange={(mode) => onUpdateConfig('aes-gcm', { mode })}
                options={[
                  { value: 'encrypt', label: 'Encrypt' },
                  { value: 'decrypt', label: 'Decrypt' },
                ]}
              />
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-slate-600">
                Key Size
              </span>
              <SegmentedToggle
                value={String(cfg.keySize)}
                onChange={(val) =>
                  onUpdateConfig('aes-gcm', { keySize: Number(val) as AesKeySize })
                }
                options={[
                  { value: '128', label: 'AES-128' },
                  { value: '192', label: 'AES-192' },
                  { value: '256', label: 'AES-256' },
                ]}
              />
            </div>

            <SecretInput
              label="Secret Key (Password)"
              required
              value={cfg.secretKey}
              onChange={(secretKey) =>
                onUpdateConfig('aes-gcm', { secretKey })
              }
              placeholder={`Enter password (SHA-256 derived to ${cfg.keySize}-bit)`}
              onGenerate={() =>
                onUpdateConfig('aes-gcm', {
                  secretKey: generateRandomSecretKey(),
                })
              }
              generateLabel="+ Generate Random Key"
            />

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-semibold text-slate-600">
                  IV / Nonce (12-byte Base64)
                  <span className="text-rose-500 ml-0.5">*</span>
                </label>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateConfig('aes-gcm', { iv: generateRandomIv() })
                  }
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700"
                >
                  <RefreshCw className="w-3 h-3" />
                  Generate
                </button>
              </div>
              <input
                type="text"
                value={cfg.iv}
                onChange={(e) =>
                  onUpdateConfig('aes-gcm', { iv: e.target.value })
                }
                placeholder="12-byte Base64 nonce"
                spellCheck={false}
                className="w-full h-9 px-3 font-mono text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600">
                Additional Authenticated Data (AAD)
                <span className="text-slate-400 font-normal ml-1">
                  (Optional)
                </span>
              </label>
              <input
                type="text"
                value={cfg.aad}
                onChange={(e) =>
                  onUpdateConfig('aes-gcm', { aad: e.target.value })
                }
                placeholder="Optional context authenticated but not encrypted"
                spellCheck={false}
                className="w-full h-9 px-3 font-mono text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>
          </div>
        );
      }

      case 'hmac-sha256': {
        const cfg = configs['hmac-sha256'];
        return (
          <div className="space-y-4">
            <SecretInput
              label="Secret Key"
              required
              value={cfg.secretKey}
              onChange={(secretKey) =>
                onUpdateConfig('hmac-sha256', { secretKey })
              }
              placeholder="Enter HMAC secret key"
              onGenerate={() =>
                onUpdateConfig('hmac-sha256', {
                  secretKey: generateRandomSecretKey(),
                })
              }
            />

            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-slate-600">
                Output Format
              </span>
              <SegmentedToggle
                value={cfg.outputFormat}
                onChange={(outputFormat) =>
                  onUpdateConfig('hmac-sha256', { outputFormat })
                }
                options={[
                  { value: 'hex', label: 'Hex' },
                  { value: 'base64', label: 'Base64' },
                ]}
              />
            </div>
          </div>
        );
      }

      case 'sha256':
      case 'sha512':
      case 'md5': {
        const cfg = configs[activeId];
        const formats: { value: HashOutputFormat; label: string }[] = [
          { value: 'hex-lower', label: 'Lowercase Hex' },
          { value: 'hex-upper', label: 'Uppercase Hex' },
          { value: 'base64', label: 'Base64' },
        ];
        return (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-slate-600">
                Output Format
              </span>
              <div className="space-y-1.5">
                {formats.map((fmt) => (
                  <button
                    key={fmt.value}
                    type="button"
                    onClick={() =>
                      onUpdateConfig(activeId, { outputFormat: fmt.value })
                    }
                    className={`w-full px-3 py-2 rounded-lg text-xs font-semibold text-left border transition-colors ${
                      cfg.outputFormat === fmt.value
                        ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {fmt.label}
                  </button>
                ))}
              </div>
            </div>
            {activeId === 'md5' && (
              <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg p-2.5">
                MD5 is cryptographically broken. Use SHA-256 or SHA-512 for
                security-sensitive digests.
              </p>
            )}
          </div>
        );
      }

      case 'jwt': {
        const cfg = configs.jwt;
        const algs: JwtAlgorithm[] = ['HS256', 'HS384', 'HS512'];
        return (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-slate-600">Mode</span>
              <SegmentedToggle
                value={cfg.mode}
                onChange={(mode) => onUpdateConfig('jwt', { mode })}
                options={[
                  { value: 'decode', label: 'Decode & Verify' },
                  { value: 'sign', label: 'Sign Token' },
                ]}
              />
            </div>

            <SecretInput
              label="Secret Key (HMAC)"
              required={cfg.mode === 'sign'}
              value={cfg.secretKey}
              onChange={(secretKey) => onUpdateConfig('jwt', { secretKey })}
              placeholder={
                cfg.mode === 'decode'
                  ? 'Optional for decode, required to verify'
                  : 'Secret key for signing'
              }
              onGenerate={() =>
                onUpdateConfig('jwt', { secretKey: generateRandomSecretKey() })
              }
            />

            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-slate-600">
                Algorithm
              </span>
              <SegmentedToggle
                value={cfg.alg}
                onChange={(alg) => onUpdateConfig('jwt', { alg })}
                options={algs.map((a) => ({ value: a, label: a }))}
              />
            </div>
          </div>
        );
      }

      case 'json': {
        const cfg = configs.json;
        const actions: { value: JsonAction; label: string }[] = [
          { value: 'prettify', label: 'Prettify (2 Spaces)' },
          { value: 'minify', label: 'Minify' },
          { value: 'escape', label: 'Escape String' },
          { value: 'unescape', label: 'Unescape String' },
        ];
        return (
          <div className="space-y-2">
            <span className="text-xs font-semibold text-slate-600">Action</span>
            <div className="space-y-1.5">
              {actions.map((act) => (
                <button
                  key={act.value}
                  type="button"
                  onClick={() => onUpdateConfig('json', { action: act.value })}
                  className={`w-full px-3 py-2 rounded-lg text-xs font-semibold text-left border transition-colors ${
                    cfg.action === act.value
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {act.label}
                </button>
              ))}
            </div>
          </div>
        );
      }

      case 'timestamp': {
        const cfg = configs.timestamp;
        return (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-slate-600">
                Conversion Mode
              </span>
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() =>
                    onUpdateConfig('timestamp', { mode: 'unix-to-date' })
                  }
                  className={`w-full px-3 py-2 rounded-lg text-xs font-semibold text-left border transition-colors ${
                    cfg.mode === 'unix-to-date'
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Unix Timestamp → ISO/Local Date
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateConfig('timestamp', { mode: 'date-to-unix' })
                  }
                  className={`w-full px-3 py-2 rounded-lg text-xs font-semibold text-left border transition-colors ${
                    cfg.mode === 'date-to-unix'
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Date String → Unix Timestamp
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={onSetNowTimestamp}
              className="w-full inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-lg text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors"
            >
              <Clock className="w-3.5 h-3.5" />
              Insert Current Time (Now)
            </button>
          </div>
        );
      }
    }
  };

  return (
    <section className="w-full bg-white rounded-xl border border-slate-200 shadow-xs flex flex-col min-h-0 lg:min-h-[420px]">
      <div className="px-3 sm:px-4 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold tracking-wider text-slate-500 uppercase">
          CONFIGURATION
        </span>
        <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
          {alg?.name}
        </span>
      </div>

      <div className="p-3 sm:p-4 flex-1 overflow-y-auto">{renderControls()}</div>

      <div className="px-3 sm:px-4 py-2.5 border-t border-slate-100 text-[11px] text-slate-400">
        All operations execute locally in your browser
      </div>
    </section>
  );
}
