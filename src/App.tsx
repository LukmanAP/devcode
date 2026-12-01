import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { ConfigPanel } from './components/workspace/ConfigPanel';
import { InputPanel } from './components/workspace/InputPanel';
import { OutputPanel } from './components/workspace/OutputPanel';
import type {
  AlgorithmConfigMap,
  AlgorithmId,
  ProcessResult,
} from './types/algorithm';
import {
  ALGORITHMS,
  DEFAULT_CONFIGS,
  getSampleInput,
  runAlgorithm,
} from './utils/algorithms';

export function App() {
  const [activeId, setActiveId] = useState<AlgorithmId>('base64');
  const [searchQuery, setSearchQuery] = useState('');
  const [configs, setConfigs] = useState<AlgorithmConfigMap>(DEFAULT_CONFIGS);
  const [input, setInput] = useState<string>(() =>
    getSampleInput('base64', DEFAULT_CONFIGS)
  );
  const [result, setResult] = useState<ProcessResult>({ output: '' });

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
      setInput(getSampleInput(id, configs));
    },
    [configs]
  );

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

  const handleLoadSample = useCallback(() => {
    setInput(getSampleInput(activeId, configs));
  }, [activeId, configs]);

  const handleSetNowTimestamp = useCallback(() => {
    const mode = configs.timestamp.mode;
    setInput(
      mode === 'unix-to-date'
        ? String(Math.floor(Date.now() / 1000))
        : new Date().toISOString()
    );
  }, [configs.timestamp.mode]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <div className="flex-1 flex flex-col md:flex-row min-h-0">
        <Sidebar
          activeId={activeId}
          searchQuery={searchQuery}
          onSelect={handleSelectAlgorithm}
        />

        <main className="flex-1 p-5 lg:p-6 overflow-y-auto">
          {/* Active Tool Header */}
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                {activeAlgorithm?.name}
              </h1>
              <p className="text-sm text-slate-500 mt-0.5">
                {activeAlgorithm?.description}
              </p>
            </div>
          </div>

          {/* Balanced 3-Column Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            <InputPanel
              value={input}
              onChange={setInput}
              onLoadSample={handleLoadSample}
            />

            <ConfigPanel
              activeId={activeId}
              configs={configs}
              onUpdateConfig={handleUpdateConfig}
              onSetNowTimestamp={handleSetNowTimestamp}
            />

            <OutputPanel
              activeId={activeId}
              input={input}
              configs={configs}
              result={result}
            />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
