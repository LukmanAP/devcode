import {
  Binary,
  Clock,
  Code2,
  FileCode2,
  FileJson,
  Fingerprint,
  Hash,
  Info,
  KeyRound,
  Link2,
  Lock,
  Shield,
  Ticket,
  X,
} from 'lucide-react';
import { useEffect, type ComponentType } from 'react';
import type { AlgorithmId } from '../../types/algorithm';
import { ALGORITHM_INFO } from '../../utils/algorithmInfo';
import {
  ALGORITHMS,
  CATEGORY_LABELS,
  CATEGORY_ORDER,
} from '../../utils/algorithms';

interface SidebarProps {
  activeId: AlgorithmId;
  searchQuery: string;
  isOpen: boolean;
  onSelect: (id: AlgorithmId) => void;
  onOpenInfo: (id: AlgorithmId) => void;
  onClose: () => void;
}

const ALGORITHM_ICONS: Record<AlgorithmId, ComponentType<{ className?: string }>> = {
  base64: FileCode2,
  url: Link2,
  hex: Code2,
  html: Code2,
  binary: Binary,
  'aes-gcm': Lock,
  'hmac-sha256': Shield,
  sha256: Hash,
  sha512: Hash,
  md5: Fingerprint,
  jwt: Ticket,
  json: FileJson,
  timestamp: Clock,
};

export function Sidebar({
  activeId,
  searchQuery,
  isOpen,
  onSelect,
  onOpenInfo,
  onClose,
}: SidebarProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && window.innerWidth < 768) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const query = searchQuery.trim().toLowerCase();

  const filteredAlgorithms = query
    ? ALGORITHMS.filter(
        (alg) =>
          alg.name.toLowerCase().includes(query) ||
          alg.description.toLowerCase().includes(query) ||
          alg.keywords.some((kw) => kw.toLowerCase().includes(query))
      )
    : ALGORITHMS;

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-[1px] md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        aria-hidden={!isOpen}
        className={`shrink-0 bg-white transition-all duration-200 ${
          isOpen
            ? 'fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] shadow-xl flex flex-col border-r border-slate-200 md:static md:inset-auto md:z-auto md:w-64 md:max-w-none md:shadow-none'
            : 'hidden md:block md:w-0 md:border-r-0 md:overflow-hidden'
        }`}
      >
        <div className="flex md:hidden items-center justify-between px-4 py-3 border-b border-slate-200 shrink-0">
          <span className="text-xs font-bold tracking-wider text-slate-500 uppercase">
            Algorithms
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav
          aria-label="Algorithms"
          className="p-3 space-y-5 flex-1 overflow-y-auto md:w-64"
        >
        {filteredAlgorithms.length === 0 ? (
          <div className="px-3 py-8 text-center">
            <KeyRound className="w-6 h-6 text-slate-300 mx-auto mb-2" />
            <p className="text-xs font-medium text-slate-500">
              No algorithms match &ldquo;{searchQuery}&rdquo;
            </p>
          </div>
        ) : (
          CATEGORY_ORDER.map((category) => {
            const items = filteredAlgorithms.filter(
              (alg) => alg.category === category
            );
            if (items.length === 0) return null;

            return (
              <div key={category}>
                <h2 className="px-3 mb-1.5 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                  {CATEGORY_LABELS[category]}
                </h2>
                <ul className="space-y-0.5">
                  {items.map((alg) => {
                    const Icon = ALGORITHM_ICONS[alg.id];
                    const isActive = alg.id === activeId;
                    const hasInfo = Boolean(ALGORITHM_INFO[alg.id]);
                    return (
                      <li key={alg.id} className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onSelect(alg.id)}
                          className={`flex-1 min-w-0 flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors text-left ${
                            isActive
                              ? 'bg-blue-50 text-blue-600 font-semibold'
                              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-medium'
                          }`}
                        >
                          <Icon
                            className={`w-4 h-4 shrink-0 ${
                              isActive ? 'text-blue-600' : 'text-slate-400'
                            }`}
                          />
                          <span className="truncate">{alg.name}</span>
                        </button>
                        {hasInfo && (
                          <button
                            type="button"
                            onClick={() => onOpenInfo(alg.id)}
                            aria-label={`${alg.name} info`}
                            title={`Info: ${alg.name}`}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors shrink-0"
                          >
                            <Info className="w-4 h-4" />
                          </button>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })
        )}
        </nav>
      </aside>
    </>
  );
}
