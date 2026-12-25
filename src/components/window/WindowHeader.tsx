import { useRef, useCallback } from 'react';
import { WindowControls } from './WindowControls';
import type { WindowPosition } from '@/types/window';

interface WindowHeaderProps {
  title: string;
  isMaximized: boolean;
  isActive: boolean;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onMove: (pos: WindowPosition) => void;
  currentPosition: WindowPosition;
  isMobile: boolean;
}

export function WindowHeader({
  title,
  isMaximized,
  isActive,
  onClose,
  onMinimize,
  onMaximize,
  onMove,
  currentPosition,
  isMobile,
}: WindowHeaderProps) {
  const dragOrigin = useRef<{
    mouseX: number;
    mouseY: number;
    winX: number;
    winY: number;
  } | null>(null);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (e.button !== 0 || isMaximized || isMobile) return;
      const target = e.target as HTMLElement;
      if (
        target.closest('[data-window-controls]') ||
        target.closest('button') ||
        target.closest('a')
      ) return;

      e.preventDefault();
      dragOrigin.current = {
        mouseX: e.clientX,
        mouseY: e.clientY,
        winX: currentPosition.x,
        winY: currentPosition.y,
      };

      function onMouseMove(ev: MouseEvent) {
        if (!dragOrigin.current) return;
        onMove({
          x: dragOrigin.current.winX + (ev.clientX - dragOrigin.current.mouseX),
          y: dragOrigin.current.winY + (ev.clientY - dragOrigin.current.mouseY),
        });
      }

      function onMouseUp() {
        dragOrigin.current = null;
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);
      }

      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
    },
    [isMaximized, isMobile, currentPosition, onMove]
  );

  return (
    /*
     * Title bar layout:
     *   - position: relative so the absolute title is anchored to the bar
     *   - Traffic lights flush left inside a flex child
     *   - Title uses position:absolute + left/right:0 + text-center
     *     → always genuinely centred regardless of traffic-light width
     */
    <div
      className="no-select flex-shrink-0"
      style={{
        position: 'relative',
        height: '38px',
        display: 'flex',
        alignItems: 'center',
        paddingLeft: '12px',
        paddingRight: '12px',
        // macOS Tahoe dark graphite title bar
        background: isActive
          ? 'rgba(44, 44, 46, 0.99)'
          : 'rgba(36, 36, 38, 0.99)',
        borderBottom: `1px solid ${isActive ? 'rgba(84,84,88,0.55)' : 'rgba(58,58,60,0.70)'
          }`,
        cursor: isMaximized || isMobile ? 'default' : 'grab',
        transition: 'background 0.2s',
        borderTopLeftRadius: 'inherit',
        borderTopRightRadius: 'inherit',
      }}
      onMouseDown={handleMouseDown}
      onDoubleClick={e => {
        if (!isMobile && !(e.target as HTMLElement).closest('button')) onMaximize();
      }}
    >
      {/* Traffic lights — z-index so they sit above the absolute title */}
      <div data-window-controls style={{ position: 'relative', zIndex: 1 }}>
        <WindowControls
          onClose={onClose}
          onMinimize={onMinimize}
          onMaximize={onMaximize}
          isMaximized={isMaximized}
          isActive={isActive}
        />
      </div>

      {/* Title — absolutely centred across the full bar width */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            fontSize: '13px',
            fontWeight: 600,
            letterSpacing: '-0.02em',
            color: isActive ? 'rgba(255,255,255,0.82)' : 'rgba(255,255,255,0.36)',
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
            transition: 'color 0.2s',
            userSelect: 'none',
          }}
        >
          {title}
        </span>
      </div>
    </div>
  );
}
