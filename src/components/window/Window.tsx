import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WindowHeader } from './WindowHeader';
import type { WindowState, WindowPosition, AppId } from '@/types/window';

interface WindowProps {
  state: WindowState;
  children: React.ReactNode;
  onClose: (id: AppId) => void;
  onMinimize: (id: AppId) => void;
  onMaximize: (id: AppId) => void;
  onFocus: (id: AppId) => void;
  onMove: (id: AppId, pos: WindowPosition) => void;
  isMobile: boolean;
  isActive: boolean;
}

const TOPBAR_HEIGHT = 32;   // matches the 32px height in TopBar.tsx
const DOCK_HEIGHT = 96;   // dock + bottom margin

function getMaximizedStyle(isMobile: boolean) {
  if (isMobile) {
    return {
      left: 0,
      top: TOPBAR_HEIGHT,
      width: '100vw',
      height: `calc(100dvh - ${TOPBAR_HEIGHT + 80}px)`,
    };
  }
  return {
    left: 8,
    top: TOPBAR_HEIGHT + 4,
    width: 'calc(100vw - 16px)',
    height: `calc(100dvh - ${TOPBAR_HEIGHT + 4 + DOCK_HEIGHT + 4}px)`,
  };
}

export function Window({
  state,
  children,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  onMove,
  isMobile,
  isActive,
}: WindowProps) {
  const { id, isOpen, isMinimized, isMaximized, zIndex, position, size, title } = state;

  const handleClose = useCallback(() => onClose(id), [onClose, id]);
  const handleMinimize = useCallback(() => onMinimize(id), [onMinimize, id]);
  const handleMaximize = useCallback(() => onMaximize(id), [onMaximize, id]);
  const handleFocus = useCallback(() => onFocus(id), [onFocus, id]);
  const handleMove = useCallback((pos: WindowPosition) => onMove(id, pos), [onMove, id]);

  // ESC closes the focused window
  useEffect(() => {
    if (!isActive || !isOpen || isMinimized) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && !e.defaultPrevented && !document.querySelector('dialog[open]')) handleClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isActive, isOpen, isMinimized, handleClose]);

  const [customSize, setCustomSize] = useState<typeof size>();
  useEffect(() => { if (!isOpen) setCustomSize(undefined); }, [isOpen]);
  const bounds = customSize ?? size;
  const positionStyle =
    isMaximized || isMobile
      ? getMaximizedStyle(isMobile)
      : {
          left: `min(${position.x}px, max(0px, 100vw - ${bounds.width}px - 8px))`,
          top: `min(${position.y}px, max(36px, 100dvh - ${bounds.height + DOCK_HEIGHT}px))`,
          width: `min(${bounds.width}px, 100vw - 16px)`,
          height: `min(${bounds.height}px, 100dvh - 136px)`,
        };

  // ── Visual distinction between active / inactive windows ──────────────────
  // Active: stronger shadow, slightly lighter border, full content brightness
  // Inactive: softer shadow, dimmer border, content opacity reduced a touch
  const shadow = isActive
    ? '0 24px 72px rgba(0,0,0,0.75), 0 6px 20px rgba(0,0,0,0.45), 0 0 0 0.5px rgba(0,0,0,0.7)'
    : '0 12px 36px rgba(0,0,0,0.50), 0 3px 10px rgba(0,0,0,0.28), 0 0 0 0.5px rgba(0,0,0,0.5)';

  const border = isActive
    ? '1px solid rgba(255,255,255,0.10)'
    : '1px solid rgba(255,255,255,0.05)';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key={id}
          role="dialog"
          aria-hidden={isMinimized}
          aria-label={title}
          className="fixed flex flex-col pointer-events-auto mac-window"
          style={{
            ...positionStyle,
            display: isMinimized ? 'none' : 'flex',
            zIndex,
            borderRadius: isMobile ? '0' : '10px',
            overflow: 'hidden',
            // macOS Tahoe dark graphite — neutral, no purple tint
            background: 'rgba(28, 28, 30, 0.96)',
            backdropFilter: 'blur(40px) saturate(110%)',
            WebkitBackdropFilter: 'blur(40px) saturate(110%)',
            border,
            boxShadow: shadow,
            transition: 'box-shadow 0.2s ease, border-color 0.2s ease',
          }}
          // Opening: barely-perceptible scale + tiny downward offset → appears native
          initial={{ opacity: 0, scale: 0.975, y: 5 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          // Closing: fast, slight shrink
          exit={{
            opacity: 0,
            scale: 0.975,
            y: 3,
            transition: { duration: 0.14, ease: [0.4, 0, 1, 1] },
          }}
          // Smooth ease-out — no spring bounce
          transition={{ duration: 0.21, ease: [0.0, 0.0, 0.2, 1.0] }}
          onPointerDown={handleFocus}
          onFocusCapture={isActive ? undefined : handleFocus}
        >
          <WindowHeader
            title={title}
            isMaximized={isMaximized || isMobile}
            isActive={isActive}
            onClose={handleClose}
            onMinimize={handleMinimize}
            onMaximize={handleMaximize}
            onMove={handleMove}
            currentPosition={position}
            isMobile={isMobile}
          />

          {/* Content area — scrolling happens inside apps, not here */}
          <div
            className="flex-1 overflow-hidden"
            style={{
              opacity: isActive ? 1 : 0.85,
              transition: 'opacity 0.2s',
            }}
          >
            {children}
          </div>
          {!isMaximized && !isMobile && (
            <div aria-hidden="true" className="mac-resize"
              onPointerDown={event => event.currentTarget.setPointerCapture(event.pointerId)}
              onPointerMove={event => {
                if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
                const rect = event.currentTarget.parentElement!.getBoundingClientRect();
                setCustomSize({
                  width: Math.max(540, Math.min(event.clientX - rect.left + 5, window.innerWidth - rect.left - 8)),
                  height: Math.max(310, Math.min(event.clientY - rect.top + 5, window.innerHeight - rect.top - DOCK_HEIGHT)),
                });
              }} />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
