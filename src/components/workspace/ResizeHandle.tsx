import { GripVertical } from 'lucide-react';
import type { MouseEvent as ReactMouseEvent } from 'react';

interface ResizeHandleProps {
  onMouseDown: (e: ReactMouseEvent<HTMLDivElement>) => void;
  onDoubleClick: () => void;
  ariaLabel: string;
}

export function ResizeHandle({
  onMouseDown,
  onDoubleClick,
  ariaLabel,
}: ResizeHandleProps) {
  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label={ariaLabel}
      title="Drag to resize panels (double-click to reset)"
      onMouseDown={onMouseDown}
      onDoubleClick={onDoubleClick}
      className="hidden lg:flex w-4 shrink-0 cursor-col-resize items-center justify-center group select-none"
    >
      <div className="w-1 h-12 rounded-full bg-slate-200 group-hover:bg-blue-400 group-active:bg-blue-600 transition-colors flex items-center justify-center">
        <GripVertical className="w-3 h-3 text-slate-400 group-hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </div>
  );
}
