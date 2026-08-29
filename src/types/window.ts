export type AppId =
  | 'about'
  | 'experience'
  | 'projects'
  | 'contact'
  | 'resume'
  | 'terminal';

export interface WindowPosition {
  x: number;
  y: number;
}

export interface WindowSize {
  width: number;
  height: number;
}

export interface WindowState {
  id: AppId;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: WindowPosition;
  size: WindowSize;
  title: string;
}

export type WindowAction =
  | { type: 'OPEN'; id: AppId }
  | { type: 'CLOSE'; id: AppId }
  | { type: 'MINIMIZE'; id: AppId }
  | { type: 'MAXIMIZE'; id: AppId }
  | { type: 'RESTORE'; id: AppId }
  | { type: 'FOCUS'; id: AppId }
  | { type: 'MOVE'; id: AppId; position: WindowPosition };

export interface AppDefinition {
  id: AppId;
  title: string;
  defaultSize: WindowSize;
  defaultPosition: WindowPosition;
  minSize?: WindowSize;
}
