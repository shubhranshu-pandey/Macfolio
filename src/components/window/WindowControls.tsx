import { useState } from 'react';

interface WindowControlsProps {
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  isMaximized: boolean;
  isActive: boolean;
}

// macOS-faithful traffic-light colors
const BUTTONS = [
  {
    key: 'close',
    label: 'Close',
    activeColor: '#ff5f57',
    // Symbol: × shown on group hover
    Symbol: () => (
      <svg width="6" height="6" viewBox="0 0 6 6" fill="none">
        <line x1="1.2" y1="1.2" x2="4.8" y2="4.8" stroke="rgba(80,0,0,0.7)" strokeWidth="1.3" strokeLinecap="round" />
        <line x1="4.8" y1="1.2" x2="1.2" y2="4.8" stroke="rgba(80,0,0,0.7)" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: 'minimize',
    label: 'Minimize',
    activeColor: '#febc2e',
    Symbol: () => (
      <svg width="6" height="6" viewBox="0 0 6 6" fill="none">
        <line x1="1" y1="3" x2="5" y2="3" stroke="rgba(80,40,0,0.65)" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: 'maximize',
    label: 'Maximize',
    activeColor: '#28c840',
    Symbol: () => (
      <svg width="6" height="6" viewBox="0 0 6 6" fill="none">
        {/* Two inward-facing arrows — macOS fullscreen icon */}
        <polyline
          points="1,2.5 1,1 2.5,1"
          stroke="rgba(0,50,0,0.65)"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <polyline
          points="5,3.5 5,5 3.5,5"
          stroke="rgba(0,50,0,0.65)"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    ),
  },
];

// Neutral gray for inactive windows — not purple
const INACTIVE_COLOR = '#404040';

export function WindowControls({
  onClose,
  onMinimize,
  onMaximize,
  isMaximized,
  isActive,
}: WindowControlsProps) {
  const [groupHovered, setGroupHovered] = useState(false);
  const actions = [onClose, onMinimize, onMaximize];

  return (
    <div
      style={{ display: 'flex', alignItems: 'center', gap: '7px' }}
      onMouseEnter={() => setGroupHovered(true)}
      onMouseLeave={() => setGroupHovered(false)}
      role="group"
      aria-label="Window controls"
    >
      {BUTTONS.map(({ key, label, activeColor, Symbol }, i) => {
        const btnLabel =
          key === 'maximize' ? (isMaximized ? 'Restore' : 'Maximize') : label;
        const showSymbol = groupHovered && isActive;

        return (
          <button
            key={key}
            onClick={e => { e.stopPropagation(); actions[i](); }}
            aria-label={btnLabel}
            title={btnLabel}
            className="relative flex items-center justify-center rounded-full cursor-default
              focus-visible:ring-1 focus-visible:ring-white/30"
            style={{
              width: '13px',
              height: '13px',
              background: isActive ? activeColor : INACTIVE_COLOR,
              // Subtle inner shadow gives a slight 3-D feel
              boxShadow: isActive
                ? '0 0 0 0.5px rgba(0,0,0,0.18) inset'
                : '0 0 0 0.5px rgba(0,0,0,0.3) inset',
              transition: 'background 0.15s',
              flexShrink: 0,
            }}
          >
            <span
              style={{
                opacity: showSymbol ? 1 : 0,
                transition: 'opacity 0.1s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Symbol />
            </span>
          </button>
        );
      })}
    </div>
  );
}
