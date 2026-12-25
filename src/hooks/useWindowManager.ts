import { useReducer, useCallback } from 'react';
import type { AppId, WindowState, WindowAction, AppDefinition, WindowPosition } from '@/types/window';

// ── App definitions ──────────────────────────────────────────────────────────

export const APP_DEFINITIONS: Record<AppId, AppDefinition> = {
  about: {
    id: 'about',
    title: 'About Me',
    defaultSize: { width: 820, height: 600 },
    defaultPosition: { x: 120, y: 60 },
    minSize: { width: 560, height: 420 },
  },
  experience: {
    id: 'experience',
    title: 'Experience',
    defaultSize: { width: 820, height: 600 },
    defaultPosition: { x: 140, y: 60 },
    minSize: { width: 560, height: 420 },
  },
  projects: {
    id: 'projects',
    title: 'Projects',
    defaultSize: { width: 900, height: 620 },
    defaultPosition: { x: 100, y: 60 },
    minSize: { width: 600, height: 440 },
  },
  contact: {
    id: 'contact',
    title: 'Contact',
    defaultSize: { width: 760, height: 580 },
    defaultPosition: { x: 180, y: 60 },
    minSize: { width: 520, height: 420 },
  },
  resume: {
    id: 'resume',
    title: 'Resume',
    defaultSize: { width: 760, height: 540 },
    defaultPosition: { x: 140, y: 60 },
    minSize: { width: 480, height: 380 },
  },
  terminal: {
    id: 'terminal',
    title: 'Terminal',
    defaultSize: { width: 780, height: 520 },
    defaultPosition: { x: 160, y: 80 },
    minSize: { width: 520, height: 360 },
  },
};

// ── Helpers ───────────────────────────────────────────────────────────────────

function getViewport(): { w: number; h: number } {
  return { w: window.innerWidth, h: window.innerHeight };
}

function clampPosition(
  pos: WindowPosition,
  size: { width: number; height: number }
): WindowPosition {
  const { w, h } = getViewport();
  const TOPBAR_HEIGHT = 32;
  const DOCK_HEIGHT = 96;
  const MARGIN = Math.min(size.width, 130);
  return {
    x: Math.min(Math.max(pos.x, 0), w - MARGIN),
    y: Math.min(Math.max(pos.y, TOPBAR_HEIGHT + 4), h - DOCK_HEIGHT - 40),
  };
}

function centeredPosition(size: { width: number; height: number }): WindowPosition {
  const { w, h } = getViewport();
  const TOPBAR_HEIGHT = 32;
  const DOCK_HEIGHT = 96;
  const availH = h - TOPBAR_HEIGHT - DOCK_HEIGHT;
  return {
    x: Math.max(0, Math.floor((w - size.width) / 2)),
    y: Math.max(TOPBAR_HEIGHT + 8, Math.floor(TOPBAR_HEIGHT + (availH - size.height) / 2)),
  };
}

// ── Initial state ─────────────────────────────────────────────────────────────

function buildInitialState(): Map<AppId, WindowState> {
  const map = new Map<AppId, WindowState>();
  let z = 10;
  for (const def of Object.values(APP_DEFINITIONS)) {
    map.set(def.id, {
      id: def.id,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: z++,
      position: def.defaultPosition,
      size: def.defaultSize,
      title: def.title,
    });
  }
  return map;
}

// ── Reducer ───────────────────────────────────────────────────────────────────

function getMaxZ(map: Map<AppId, WindowState>): number {
  let max = 10;
  map.forEach((w) => { if (w.zIndex > max) max = w.zIndex; });
  return max;
}

function windowReducer(
  state: Map<AppId, WindowState>,
  action: WindowAction
): Map<AppId, WindowState> {
  const next = new Map(state);
  const win = next.get(action.id);

  switch (action.type) {
    case 'OPEN': {
      if (!win) break;
      const def = APP_DEFINITIONS[action.id];
      const size = def.defaultSize;
      const position = centeredPosition(size);
      next.set(action.id, {
        ...win,
        isOpen: true,
        isMinimized: false,
        isMaximized: false,
        zIndex: getMaxZ(next) + 1,
        position,
        size,
      });
      break;
    }
    case 'CLOSE': {
      if (!win) break;
      next.set(action.id, { ...win, isOpen: false, isMinimized: false, isMaximized: false });
      break;
    }
    case 'MINIMIZE': {
      if (!win) break;
      next.set(action.id, { ...win, isMinimized: true });
      break;
    }
    case 'MAXIMIZE': {
      if (!win) break;
      next.set(action.id, { ...win, isMaximized: !win.isMaximized, isMinimized: false });
      break;
    }
    case 'RESTORE': {
      if (!win) break;
      next.set(action.id, {
        ...win,
        isMinimized: false,
        zIndex: getMaxZ(next) + 1,
      });
      break;
    }
    case 'FOCUS': {
      if (!win || (win.zIndex === getMaxZ(next) && !win.isMinimized)) return state;
      next.set(action.id, { ...win, zIndex: getMaxZ(next) + 1, isMinimized: false });
      break;
    }
    case 'MOVE': {
      if (!win) break;
      const clamped = clampPosition(action.position, win.size);
      next.set(action.id, { ...win, position: clamped });
      break;
    }
  }
  return next;
}

// ── Hook ──────────────────────────────────────────────────────────────────────

export interface WindowManagerReturn {
  windows: Map<AppId, WindowState>;
  openWindow: (id: AppId) => void;
  closeWindow: (id: AppId) => void;
  minimizeWindow: (id: AppId) => void;
  maximizeWindow: (id: AppId) => void;
  restoreWindow: (id: AppId) => void;
  focusWindow: (id: AppId) => void;
  moveWindow: (id: AppId, position: WindowPosition) => void;
  getWindow: (id: AppId) => WindowState | undefined;
  isAnyOpen: boolean;
  openWindows: WindowState[];
  minimizedWindows: WindowState[];
}

export function useWindowManager(): WindowManagerReturn {
  const [windows, dispatch] = useReducer(windowReducer, undefined, buildInitialState);

  const openWindow = useCallback((id: AppId) => dispatch({ type: 'OPEN', id }), []);
  const closeWindow = useCallback((id: AppId) => dispatch({ type: 'CLOSE', id }), []);
  const minimizeWindow = useCallback((id: AppId) => dispatch({ type: 'MINIMIZE', id }), []);
  const maximizeWindow = useCallback((id: AppId) => dispatch({ type: 'MAXIMIZE', id }), []);
  const restoreWindow = useCallback((id: AppId) => dispatch({ type: 'RESTORE', id }), []);
  const focusWindow = useCallback((id: AppId) => dispatch({ type: 'FOCUS', id }), []);
  const moveWindow = useCallback(
    (id: AppId, position: WindowPosition) => dispatch({ type: 'MOVE', id, position }),
    []
  );
  const getWindow = useCallback((id: AppId) => windows.get(id), [windows]);

  const openWindows: WindowState[] = [];
  const minimizedWindows: WindowState[] = [];
  windows.forEach((w) => {
    if (w.isOpen) openWindows.push(w);
    if (w.isOpen && w.isMinimized) minimizedWindows.push(w);
  });

  return {
    windows,
    openWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    restoreWindow,
    focusWindow,
    moveWindow,
    getWindow,
    isAnyOpen: openWindows.length > 0,
    openWindows,
    minimizedWindows,
  };
}
