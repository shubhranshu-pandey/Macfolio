/**
 * macOS Tahoe Dark Mode design tokens
 * Single source of truth — imported by every app component.
 */
export const mac = {
  // ── Surfaces ────────────────────────────────────────────────────────────
  windowBg:   'rgba(28, 28, 30, 0.96)',    // #1C1C1E
  sidebarBg:  'rgba(28, 28, 30, 0.98)',    // #1C1C1E
  toolbarBg:  'rgba(44, 44, 46, 0.98)',    // #2C2C2E
  titleBarBg: 'rgba(44, 44, 46, 0.99)',    // #2C2C2E
  cardBg:     'rgba(58, 58, 60, 0.40)',    // #3A3A3C @ 40%
  inputBg:    'rgba(58, 58, 60, 0.50)',    // slightly lighter for inputs
  hoverBg:    'rgba(255,255,255,0.05)',

  // ── Borders / separators ─────────────────────────────────────────────────
  border:     'rgba(84, 84, 88, 0.55)',    // #54545588
  borderSubtle:'rgba(58, 58, 60, 0.80)',   // #3A3A3C80

  // ── Text ────────────────────────────────────────────────────────────────
  textPrimary:   '#F5F5F7',
  textSecondary: '#A1A1A6',
  textMuted:     '#8E8E93',
  textDisabled:  'rgba(255,255,255,0.28)',

  // ── Sidebar ──────────────────────────────────────────────────────────────
  sidebarItemActive: 'rgba(255,255,255,0.12)',
  sidebarItemHover:  'rgba(255,255,255,0.06)',
  sidebarTextActive: '#F5F5F7',
  sidebarTextDefault:'rgba(255,255,255,0.56)',

  // ── Accents ──────────────────────────────────────────────────────────────
  blue:    '#0A84FF',   // macOS blue
  blueDim: 'rgba(10,132,255,0.18)',
  green:   '#30D158',
  greenDim:'rgba(48,209,88,0.15)',
  orange:  '#FF9F0A',
  orangeDim:'rgba(255,159,10,0.15)',
  red:     '#FF453A',
  redDim:  'rgba(255,69,58,0.15)',

  // ── Status badge (projects) ───────────────────────────────────────────────
  statusCompleted:   { color: '#636366', bg: 'rgba(99,99,102,0.18)'  },
  statusLive:        { color: '#30D158', bg: 'rgba(48,209,88,0.14)'  },
  statusInProgress:  { color: '#FF9F0A', bg: 'rgba(255,159,10,0.14)' },
  statusArchived:    { color: '#636366', bg: 'rgba(99,99,102,0.14)'  },

  // ── Typography ───────────────────────────────────────────────────────────
  font: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
  mono: '"SF Mono", "Fira Code", ui-monospace, monospace',
} as const;
