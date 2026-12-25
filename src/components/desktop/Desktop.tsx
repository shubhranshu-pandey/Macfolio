import { useState, useEffect } from 'react';
import { DesktopBackground } from './DesktopBackground';
import { TopBar } from './TopBar';
import { Dock } from './Dock';
import { DesktopIcon } from './DesktopIcon';
import { WelcomeBanner } from './WelcomeBanner';
import { WindowManager } from '@/components/window/WindowManager';
import { useWindowManager } from '@/hooks/useWindowManager';
import type { AppId } from '@/types/window';
import { portfolioConfig } from '@/config/portfolio';

// ── Mobile detection ──────────────────────────────────────────────────────────
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);
  return isMobile;
}

// ── Desktop icon definitions ──────────────────────────────────────────────────
const DESKTOP_ICON_DEFS = [
  { id: 'about' as AppId, label: 'About Me' },
  { id: 'experience' as AppId, label: 'Experience' },
  { id: 'projects' as AppId, label: 'Projects' },
  { id: 'contact' as AppId, label: 'Contact' },
  { id: 'resume' as AppId, label: 'Resume' },
];

// ── Desktop ───────────────────────────────────────────────────────────────────
export function Desktop() {
  const isMobile = useIsMobile();
  const [showWelcome, setShowWelcome] = useState(true);
  const [wallpaper, setWallpaper] = useState(() => {
    try { return localStorage.getItem('macfolio.wallpaper') || 'wallpaper1.jpg'; }
    catch { return 'wallpaper1.jpg'; }
  });

  const {
    windows,
    openWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    restoreWindow,
    focusWindow,
    moveWindow,
    getWindow,
  } = useWindowManager();

  function handleOpenApp(id: AppId) {
    setShowWelcome(false);
    const win = getWindow(id);
    if (win?.isOpen && !win.isMinimized) {
      focusWindow(id);
    } else if (win?.isMinimized) {
      restoreWindow(id);
    } else {
      openWindow(id);
    }
  }

  function handleExternalLink(url: string) {
    if (url && !url.includes('YOUR_') && url.startsWith('http')) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  }

  return (
    <div className="fixed inset-0 overflow-hidden" style={{ zIndex: 1 }}>
      {/* Layer 0 — background */}
      <DesktopBackground wallpaper={wallpaper} />

      {/* Layer 1 — top system bar */}
      <TopBar windows={windows} open={handleOpenApp} minimize={minimizeWindow}
        maximize={maximizeWindow} close={closeWindow} wallpaper={wallpaper}
        selectWallpaper={value => {
          setWallpaper(value);
          try { localStorage.setItem('macfolio.wallpaper', value); } catch { /* Private browsing */ }
        }} />

      {/* Layer 2 — right-side desktop icon column (desktop only) */}
      {!isMobile && (
        <aside
          className="desktop-files fixed right-5 flex flex-col z-10 no-select"
          style={{ top: '44px', bottom: '18px' }}
          aria-label="Desktop shortcuts"
        >
          {DESKTOP_ICON_DEFS.map((item) => {
            const win = getWindow(item.id);
            return (
              <DesktopIcon
                key={item.id}
                id={item.id}
                label={item.label}
                icon={<img src={`/icons/${item.id}.svg`} alt="" width={54} height={54} />}
                isOpen={win?.isOpen ?? false}
                onOpen={() => handleOpenApp(item.id)}
              />
            );
          })}

          <DesktopIcon
            id="github"
            label="GitHub"
            icon={<img src="/icons/github.svg" alt="" width={54} height={54} />}
            onOpen={() => handleExternalLink(portfolioConfig.socials.github)}
          />
          <DesktopIcon
            id="linkedin"
            label="LinkedIn"
            icon={<img src="/icons/linkedin.svg" alt="" width={54} height={54} />}
            onOpen={() => handleExternalLink(portfolioConfig.socials.linkedin)}
          />
        </aside>
      )}

      {/* Layer 3 — application windows */}
      <div className="fixed inset-0 z-20 pointer-events-none">
      <WindowManager
        windows={windows}
        onClose={closeWindow}
        onMinimize={minimizeWindow}
        onMaximize={maximizeWindow}
        onFocus={focusWindow}
        onMove={moveWindow}
        isMobile={isMobile}
      />

      </div>

      {/* Layer 4 — dock */}
      <Dock
        onOpen={handleOpenApp}
        onRestore={restoreWindow}
        windows={windows}
      />

      {/* Layer 5 — welcome banner */}
      {showWelcome && (
        <WelcomeBanner onDismiss={() => setShowWelcome(false)} />
      )}
    </div>
  );
}
