/**
 * AppShell — macOS Tahoe-style two-panel chrome
 *
 * Visual target: Mac User Guide reference screenshot.
 * - Dark neutral charcoal surfaces (no purple wash)
 * - Subtle gray borders and separators
 * - White/light-gray text, restrained translucency
 * - macOS-blue for interactive/active elements
 * - Sidebar toggle button in the toolbar strip (like the Hide Sidebar button)
 *
 * Layout:
 *   ┌──────────────────────────────────────────────────────────┐
 *   │  title bar (Window.tsx — traffic lights + centered title) │
 *   ├──────────────────────────────────────────────────────────┤
 *   │  toolbar strip: [⊟ sidebar toggle]   [optional extras]  │
 *   ├──────────────┬───────────────────────────────────────────┤
 *   │   Sidebar    │  Scrollable content                       │
 *   │  (nav list)  │                                           │
 *   └──────────────┴───────────────────────────────────────────┘
 */

import { useState, useRef, useCallback } from 'react';

export interface AppSection {
  key: string;
  label: string;
  icon?: React.ReactNode;
}

interface AppShellProps {
  sections: AppSection[];
  activeSection: string;
  onSection: (key: string) => void;
  children: React.ReactNode;
}

// ── Design tokens (macOS Tahoe dark neutral) ──────────────────────────────────
const T = {
  // Surfaces
  sidebarBg: 'rgba(28, 28, 30, 0.98)',   // #1C1C1E
  toolbarBg: 'rgba(44, 44, 46, 0.98)',   // #2C2C2E

  // Borders
  separator: 'rgba(84, 84, 88, 0.55)',   // #545458

  // Sidebar item
  itemActive: '#086acf',
  itemHover: 'rgba(255,255,255,0.06)',
  textActive: '#F5F5F7',
  textDefault: 'rgba(255,255,255,0.56)',

  // Toolbar button
  btnBg: 'rgba(255,255,255,0.07)',
  btnBgHover: 'rgba(255,255,255,0.13)',
  btnBorder: 'rgba(255,255,255,0.10)',
  btnText: 'rgba(255,255,255,0.65)',

  // Font
  font: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
};

const SIDEBAR_WIDTH = 200;

// ── Sidebar-toggle icon — matches the Mac User Guide toolbar icon ─────────────
function SidebarToggleIcon({ mirrored }: { mirrored?: boolean }) {
  return (
    <svg
      width="16" height="16" viewBox="0 0 16 16" fill="none"
      style={{ transform: mirrored ? 'scaleX(-1)' : undefined }}
    >
      {/* Outer rounded rect representing the window */}
      <rect x="1.5" y="2.5" width="13" height="11" rx="2"
        stroke="currentColor" strokeWidth="1.2" fill="none" />
      {/* Vertical divider between sidebar and content */}
      <line x1="5.5" y1="2.5" x2="5.5" y2="13.5"
        stroke="currentColor" strokeWidth="1.2" />
      {/* Three sidebar rows */}
      <line x1="2.5" y1="5.5" x2="4.5" y2="5.5"
        stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <line x1="2.5" y1="8" x2="4.5" y2="8"
        stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <line x1="2.5" y1="10.5" x2="4.5" y2="10.5"
        stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

export function AppShell({ sections, activeSection, onSection, children }: AppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(() => window.innerWidth >= 768);
  const [btnHovered, setBtnHovered] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const handleNav = useCallback(
    (key: string) => {
      onSection(key);
      if (window.innerWidth < 768) setSidebarOpen(false);
      const el = contentRef.current?.querySelector(`#section-${key}`);
      if (!el) contentRef.current?.scrollTo({top:0});
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [onSection]
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', overflow: 'hidden' }}>

      {/* ── Toolbar strip ──────────────────────────────────────────────────── */}
      <div
        style={{
          flexShrink: 0,
          height: '36px',
          display: 'flex',
          alignItems: 'center',
          paddingLeft: '10px',
          paddingRight: '12px',
          gap: '8px',
          background: T.toolbarBg,
          borderBottom: `1px solid ${T.separator}`,
        }}
      >
        {/* Sidebar toggle button — mirrors the Mac User Guide "Hide Sidebar" control */}
        <button
          onClick={() => setSidebarOpen((v) => !v)}
          onMouseEnter={() => setBtnHovered(true)}
          onMouseLeave={() => setBtnHovered(false)}
          title={sidebarOpen ? 'Hide Sidebar' : 'Show Sidebar'}
          aria-label={sidebarOpen ? 'Hide Sidebar' : 'Show Sidebar'}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '28px',
            height: '22px',
            borderRadius: '5px',
            border: `1px solid ${T.btnBorder}`,
            background: btnHovered ? T.btnBgHover : T.btnBg,
            color: T.btnText,
            cursor: 'default',
            transition: 'background 0.12s, color 0.12s',
            flexShrink: 0,
          }}
        >
          <SidebarToggleIcon mirrored={!sidebarOpen} />
        </button>
        <span className="truncate text-xs font-medium text-white/75">
          {sections.find(section => section.key === activeSection)?.label}
        </span>
      </div>

      {/* ── Body: sidebar + content ────────────────────────────────────────── */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden', minHeight: 0 }}>

        {/* Sidebar */}
        <aside hidden={!sidebarOpen} className="app-sidebar"
          style={{
            width: sidebarOpen ? `${SIDEBAR_WIDTH}px` : '0px',
            flexShrink: 0,
            overflow: 'hidden',
            display: sidebarOpen ? 'flex' : 'none',
            flexDirection: 'column',
            background: T.sidebarBg,
            borderRight: sidebarOpen ? `1px solid ${T.separator}` : 'none',
            transition: 'width 0.22s cubic-bezier(0.4,0,0.2,1)',
          }}
        >
          <nav
            className="custom-scrollbar"
            style={{ flex: 1, overflowY: 'auto', padding: '8px 0 16px', whiteSpace: 'nowrap' }}
            aria-label="Section navigation"
          >
            {sections.map((sec) => {
              const isActive = sec.key === activeSection;
              return (
                <SidebarItem
                  key={sec.key}
                  sec={sec}
                  isActive={isActive}
                  onClick={() => handleNav(sec.key)}
                />
              );
            })}
          </nav>
        </aside>

        {/* Content */}
        <div
          ref={contentRef} data-app-body
          className="custom-scrollbar"
          style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', minWidth: 0 }}
        >
          {children}
        </div>

      </div>
    </div>
  );
}

// ── Sidebar nav item ──────────────────────────────────────────────────────────
function SidebarItem({
  sec,
  isActive,
  onClick,
}: {
  sec: AppSection;
  isActive: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-current={isActive ? 'true' : undefined}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '7px',
        width: 'calc(100% - 12px)',
        padding: '5px 12px',
        margin: '1px 6px',
        border: 'none',
        borderRadius: '6px',
        cursor: 'default',
        textAlign: 'left',
        background: isActive ? T.itemActive : hovered ? T.itemHover : 'transparent',
        transition: 'background 0.1s',
      }}
    >
      {sec.icon && (
        <span style={{ flexShrink: 0, color: isActive ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.35)', display: 'flex' }}>
          {sec.icon}
        </span>
      )}
      <span
        style={{
          fontSize: '13px',
          fontWeight: isActive ? 500 : 400,
          color: isActive ? T.textActive : T.textDefault,
          lineHeight: 1.35,
          fontFamily: T.font,
          letterSpacing: '-0.01em',
          userSelect: 'none',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
      >
        {sec.label}
      </span>
    </button>
  );
}
