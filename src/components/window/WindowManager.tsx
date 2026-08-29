import { Window } from './Window';
import { AboutApp } from '@/components/apps/AboutApp';
import { ExperienceApp } from '@/components/apps/ExperienceApp';
import { ProjectsApp } from '@/components/apps/ProjectsApp';
import { ContactApp } from '@/components/apps/ContactApp';
import { ResumeApp } from '@/components/apps/ResumeApp';
import { TerminalApp } from '@/components/apps/TerminalApp';
import type { AppId, WindowState, WindowPosition } from '@/types/window';

const APP_CONTENT: Record<AppId, React.ReactNode> = {
  about: <AboutApp />,
  experience: <ExperienceApp />,
  projects: <ProjectsApp />,
  contact: <ContactApp />,
  resume: <ResumeApp />,
  terminal: <TerminalApp />,
};

interface WindowManagerProps {
  windows: Map<AppId, WindowState>;
  onClose: (id: AppId) => void;
  onMinimize: (id: AppId) => void;
  onMaximize: (id: AppId) => void;
  onFocus: (id: AppId) => void;
  onMove: (id: AppId, pos: WindowPosition) => void;
  isMobile: boolean;
}

export function WindowManager({
  windows,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  onMove,
  isMobile,
}: WindowManagerProps) {
  // Sort by zIndex so the highest renders last (visually on top)
  const sorted = Array.from(windows.values()).sort((a, b) => a.zIndex - b.zIndex);

  // The active window is the one with the highest zIndex that is open and not minimized
  const maxZ = sorted.reduce((max, w) => {
    if (w.isOpen && !w.isMinimized && w.zIndex > max) return w.zIndex;
    return max;
  }, -1);

  return (
    <>
      {sorted.map((win) => (
        <Window
          key={win.id}
          state={win}
          onClose={onClose}
          onMinimize={onMinimize}
          onMaximize={onMaximize}
          onFocus={onFocus}
          onMove={onMove}
          isMobile={isMobile}
          isActive={win.zIndex === maxZ}
        >
          {APP_CONTENT[win.id]}
        </Window>
      ))}
    </>
  );
}
