import { motion } from 'framer-motion';
import type { AppId } from '@/types/window';

export type IconId = AppId | 'github' | 'linkedin';

export interface IconConfig {
  gradient: string;
  shadowColor: string;
  iconColor: string;
}

// Restrained, desaturated gradients — no neon, no bright bloom
export const ICON_CONFIGS: Record<IconId, IconConfig> = {
  about: {
    gradient: 'transparent',
    shadowColor: 'rgba(55, 48, 163, 0.20)',
    iconColor: '#c7d2fe',
  },
  experience: {
    gradient: 'transparent',
    shadowColor: 'rgba(29, 78, 216, 0.20)',
    iconColor: '#bfdbfe',
  },
  projects: {
    gradient: 'transparent',
    shadowColor: 'rgba(109, 40, 217, 0.20)',
    iconColor: '#e9d5ff',
  },
  contact: {
    gradient: 'transparent',
    shadowColor: 'rgba(194, 65, 12, 0.20)',
    iconColor: '#fed7aa',
  },
  resume: {
    gradient: 'transparent',
    shadowColor: 'rgba(8, 145, 178, 0.20)',
    iconColor: '#a5f3fc',
  },
  terminal: {
    gradient: 'transparent',
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    iconColor: '#34d058',
  },
  github: {
    gradient: 'linear-gradient(145deg, #2a2a2e 0%, #1f1f23 50%, #161618 100%)',
    shadowColor: 'rgba(0, 0, 0, 0.35)',
    iconColor: '#e6e6e8',
  },
  linkedin: {
    gradient: 'linear-gradient(145deg, #1252a0 0%, #0a66c2 50%, #0957a8 100%)',
    shadowColor: 'rgba(10, 102, 194, 0.28)',
    iconColor: '#dbeafe',
  },
};

interface DesktopIconProps {
  id: IconId;
  label: string;
  icon: React.ReactNode;
  onOpen?: () => void;
  isOpen?: boolean;
}

export function DesktopIcon({ id, label, icon, onOpen, isOpen = false }: DesktopIconProps) {
  const config = ICON_CONFIGS[id] ?? ICON_CONFIGS.about;

  return (
    <motion.button
      onClick={onOpen}
      whileHover={{ scale: 1.07, y: -2 }}
      whileTap={{ scale: 0.93 }}
      transition={{ type: 'spring', stiffness: 380, damping: 26 }}
      className="flex flex-col items-center cursor-default focus-visible:outline-none"
      style={{ width: '64px', gap: '5px' }}
      aria-label={`Open ${label}`}
    >
      {/* Icon container — fixed 54×54, no background, clean */}
      <div className="relative" style={{ width: '54px', height: '54px' }}>
        <div
          className="w-full h-full flex items-center justify-center"
          style={{ color: config.iconColor }}
        >
          {icon}
        </div>

        {/* Running indicator */}
        {isOpen && (
          <div
            className="absolute -bottom-2 left-1/2 -translate-x-1/2"
            style={{
              width: '3px',
              height: '3px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.55)',
            }}
            aria-hidden="true"
          />
        )}
      </div>

      {/* Label */}
      <span
        style={{
          fontSize: '11px',
          fontWeight: 500,
          color: 'rgba(255,255,255,0.76)',
          textShadow: '0 1px 4px rgba(0,0,0,0.80)',
          maxWidth: '64px',
          textAlign: 'center',
          lineHeight: 1.2,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          userSelect: 'none',
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
        }}
      >
        {label}
      </span>
    </motion.button>
  );
}
