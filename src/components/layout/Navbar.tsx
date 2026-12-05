import {
  CheckCircle2,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useEffect, useRef } from 'react';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export function Navbar({
  searchQuery,
  onSearchChange,
  sidebarOpen,
  onToggleSidebar,
}: NavbarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      } else if (e.key === 'Escape' && document.activeElement === inputRef.current) {
        onSearchChange('');
        inputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSearchChange]);

  return (
    <header className="sticky top-0 z-40 min-h-14 py-2 sm:py-0 sm:h-14 bg-blue-600 text-white px-3 sm:px-4 lg:px-6 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 sm:gap-4 shrink-0 shadow-sm">
      {/* Left: Sidebar Toggle + Brand */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
          aria-expanded={sidebarOpen}
          title={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
          className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors"
        >
          {sidebarOpen ? (
            <PanelLeftClose className="w-4 h-4" />
          ) : (
            <PanelLeftOpen className="w-4 h-4" />
          )}
        </button>
        <div className="w-8 h-8 rounded-lg bg-white/15 border border-white/20 flex items-center justify-center">
          <ShieldCheck className="w-5 h-5 text-white" />
        </div>
        <span className="text-base sm:text-lg font-bold tracking-tight text-white">
          DevCodec
        </span>
      </div>

      {/* Compact Mobile Badge */}
      <div className="flex md:hidden items-center shrink-0 sm:order-last">
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-white/12 border border-white/20 text-white">
          <CheckCircle2 className="w-3 h-3 text-emerald-300" />
          Local Only
        </span>
      </div>

      {/* Center: Search */}
      <div className="order-last w-full sm:order-none sm:w-auto sm:flex-1 sm:max-w-md">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-blue-100 absolute left-3 pointer-events-none" />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search algorithms (Base64, AES, JWT...)"
            aria-label="Search algorithms"
            className="w-full h-9 pl-9 pr-8 sm:pr-16 rounded-lg bg-blue-700/70 border border-blue-400/40 text-sm text-white placeholder:text-blue-200 focus:outline-none focus:bg-blue-700 focus:border-white/60 transition-colors"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 p-0.5 rounded text-blue-200 hover:text-white hover:bg-white/10"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-block absolute right-2.5 px-1.5 py-0.5 text-[11px] font-medium text-blue-100 bg-blue-800/70 border border-blue-400/30 rounded">
              ⌘ K
            </kbd>
          )}
        </div>
      </div>

      {/* Right: Security Badges */}
      <div className="hidden md:flex items-center gap-2 shrink-0">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-white/12 border border-white/20 text-white">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
          Local Processing Only
        </span>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-white/12 border border-white/20 text-white">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
          Zero-Trust
        </span>
      </div>
    </header>
  );
}
