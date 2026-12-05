import { RotateCcw } from 'lucide-react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { AlgorithmInfoModal } from './components/workspace/AlgorithmInfoModal';
import { ConfigPanel } from './components/workspace/ConfigPanel';
import { InputPanel } from './components/workspace/InputPanel';
import { OutputPanel } from './components/workspace/OutputPanel';
import { ResizeHandle } from './components/workspace/ResizeHandle';
import type {
  AlgorithmConfigMap,
  AlgorithmId,
  ProcessResult,
} from './types/algorithm';
import {
  ALGORITHMS,
  DEFAULT_CONFIGS,
  getDefaultInput,
  getInputPlaceholder,
  runAlgorithm,
} from './utils/algorithms';

const DEFAULT_PANEL_WIDTHS: [number, number, number] = [33.33, 33.34, 33.33];
const MIN_PANEL_PCT = 18;
const HANDLE_TOTAL_WIDTH_PX = 32; // Two w-4 (16px) resize handles

export function App() {
  const [activeId, setActiveId] = useState<AlgorithmId>('base64');
  const [infoModalId, setInfoModalId] = useState<AlgorithmId | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [panelWidths, setPanelWidths] =
    useState<[number, number, number]>(DEFAULT_PANEL_WIDTHS);
  const [configs, setConfigs] = useState<AlgorithmConfigMap>(DEFAULT_CONFIGS);
  const [input, setInput] = useState<string>(() =>
    getDefaultInput('base64', DEFAULT_CONFIGS)
  );
  const [result, setResult] = useState<ProcessResult>({ output: '' });
  const workspaceRef = useRef<HTMLDivElement>(null);

  const activeAlgorithm = ALGORITHMS.find((a) => a.id === activeId);

  useEffect(() => {
    let cancelled = false;

    runAlgorithm(activeId, input, configs).then((res) => {
      if (!cancelled) {
        setResult(res);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [activeId, input, configs]);

  const handleSelectAlgorithm = useCallback(
    (id: AlgorithmId) => {
      setActiveId(id);
      setInput(getDefaultInput(id, configs));
      if (typeof window !== 'undefined' && window.innerWidth < 768) {
        setSidebarOpen(false);
      }
    },
    [configs]
  );

  const handleOpenInfo = useCallback((id: AlgorithmId) => {
    setInfoModalId(id);
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  }, []);

  const handleUpdateConfig = useCallback(
    <K extends AlgorithmId>(id: K, patch: Partial<AlgorithmConfigMap[K]>) => {
      setConfigs((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          ...patch,
        },
      }));
    },
    []
  );

  const handleSetNowTimestamp = useCallback(() => {
    const mode = configs.timestamp.mode;
    setInput(
      mode === 'unix-to-date'
        ? String(Math.floor(Date.now() / 1000))
        : new Date().toISOString()
    );
  }, [configs.timestamp.mode]);

  const handleResetPanelWidths = useCallback(() => {
    setPanelWidths(DEFAULT_PANEL_WIDTHS);
  }, []);

  const startResize = useCallback(
    (handleIndex: 0 | 1) => (e: ReactMouseEvent<HTMLDivElement>) => {
      e.preventDefault();
      const container = workspaceRef.current;
      if (!container) return;

      const availableWidth =
        container.getBoundingClientRect().width - HANDLE_TOTAL_WIDTH_PX;
      if (availableWidth <= 0) return;

      const startX = e.clientX;
      const startWidths: [number, number, number] = [...panelWidths];

      const handleMouseMove = (moveEvent: MouseEvent) => {
        const deltaPct = ((moveEvent.clientX - startX) / availableWidth) * 100;
        const pairSum = startWidths[handleIndex] + startWidths[handleIndex + 1];
        const nextLeft = Math.max(
          MIN_PANEL_PCT,
          Math.min(pairSum - MIN_PANEL_PCT, startWidths[handleIndex] + deltaPct)
        );
        const nextRight = pairSum - nextLeft;

        const updated: [number, number, number] = [...startWidths];
        updated[handleIndex] = nextLeft;
        updated[handleIndex + 1] = nextRight;
        setPanelWidths(updated);
      };

      const handleMouseUp = () => {
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };

      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    },
    [panelWidths]
  );

  const isCustomLayout =
    Math.abs(panelWidths[0] - DEFAULT_PANEL_WIDTHS[0]) > 0.5 ||
    Math.abs(panelWidths[1] - DEFAULT_PANEL_WIDTHS[1]) > 0.5;

  const trimmedSearch = searchQuery.trim().toLowerCase();
  const mobileSearchMatches = trimmedSearch
    ? ALGORITHMS.filter(
        (alg) =>
          alg.name.toLowerCase().includes(trimmedSearch) ||
          alg.description.toLowerCase().includes(trimmedSearch) ||
          alg.keywords.some((kw) => kw.toLowerCase().includes(trimmedSearch))
      )
    : [];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
      />

      <div className="flex-1 flex flex-col md:flex-row min-h-0">
        <Sidebar
          activeId={activeId}
          searchQuery={searchQuery}
          isOpen={sidebarOpen}
          onSelect={handleSelectAlgorithm}
          onOpenInfo={handleOpenInfo}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="flex-1 p-3 sm:p-5 lg:p-6 overflow-y-auto min-w-0">
          {/* Mobile quick search matches when sidebar is closed */}
          {trimmedSearch && !sidebarOpen && (
            <div className="md:hidden mb-4 p-3 rounded-xl bg-white border border-slate-200 shadow-xs">
              <div className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase mb-2">
                Search Results
              </div>
              {mobileSearchMatches.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No algorithms match &ldquo;{searchQuery}&rdquo;
                </p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {mobileSearchMatches.map((alg) => (
                    <button
                      key={alg.id}
                      type="button"
                      onClick={() => {
                        handleSelectAlgorithm(alg.id);
                        setSearchQuery('');
                      }}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                        alg.id === activeId
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {alg.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Active Tool Header */}
          <div className="mb-4 sm:mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                {activeAlgorithm?.name}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                {activeAlgorithm?.description}
              </p>
            </div>

            {isCustomLayout && (
              <button
                type="button"
                onClick={handleResetPanelWidths}
                className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 bg-white border border-slate-200 hover:bg-slate-100 hover:text-slate-900 transition-colors shadow-2xs"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset panel sizes
              </button>
            )}
          </div>

          {/* Resizable 3-Column Workspace */}
          <div
            ref={workspaceRef}
            className="flex flex-col lg:flex-row gap-4 lg:gap-0 items-stretch"
          >
            <div
              className="w-full lg:basis-0 lg:min-w-0 flex"
              style={{ flexGrow: panelWidths[0] }}
            >
              <InputPanel
                value={input}
                onChange={setInput}
                placeholder={getInputPlaceholder(activeId, configs)}
              />
            </div>

            <ResizeHandle
              ariaLabel="Resize Input and Configuration panels"
              onMouseDown={startResize(0)}
              onDoubleClick={handleResetPanelWidths}
            />

            <div
              className="w-full lg:basis-0 lg:min-w-0 flex"
              style={{ flexGrow: panelWidths[1] }}
            >
              <ConfigPanel
                activeId={activeId}
                configs={configs}
                onUpdateConfig={handleUpdateConfig}
                onSetNowTimestamp={handleSetNowTimestamp}
              />
            </div>

            <ResizeHandle
              ariaLabel="Resize Configuration and Output panels"
              onMouseDown={startResize(1)}
              onDoubleClick={handleResetPanelWidths}
            />

            <div
              className="w-full lg:basis-0 lg:min-w-0 flex"
              style={{ flexGrow: panelWidths[2] }}
            >
              <OutputPanel
                activeId={activeId}
                input={input}
                configs={configs}
                result={result}
              />
            </div>
          </div>
        </main>
      </div>

      <AlgorithmInfoModal
        algorithmId={infoModalId}
        onClose={() => setInfoModalId(null)}
      />
    </div>
  );
}

export default App;
