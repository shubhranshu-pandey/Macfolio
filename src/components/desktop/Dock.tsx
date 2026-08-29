/**
 * Dock.tsx — macOS-style magnifying dock
 *
 * TOOLTIP FIX
 * ═══════════
 * The tooltip is rendered once as a single `position:fixed` element at the
 * top level of the component (outside the cell layout).  Its `left` and
 * `bottom` are written directly via a ref in the same rAF loop that applies
 * icon scales.  This means the tooltip always tracks the icon's *actual*
 * scaled viewport position — no CSS offset from the cell, no lag.
 *
 * MAGNIFICATION
 * ═════════════
 * Direct DOM writes via pointermove → rAF.  Centers are read after clearing
 * all transforms so getBoundingClientRect() returns unscaled positions.
 */

import React, { useRef, useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { AppId } from '@/types/window';
import type { WindowState } from '@/types/window';
import { portfolioConfig } from '@/config/portfolio';
import type { IconId } from './DesktopIcon';

// ─── Constants ────────────────────────────────────────────────────────────────

const BASE = 54;
const MAX = 80;
const RADIUS = 120;
const ICON_TRANSITION = 'transform 0.13s cubic-bezier(0.25, 0.46, 0.45, 0.94)';

function scaleForDist(dist: number): number {
  if (dist >= RADIUS) return 1;
  const t = Math.cos((dist / RADIUS) * (Math.PI / 2));
  return 1 + (MAX / BASE - 1) * t * t;
}

// ─── Icons ────────────────────────────────────────────────────────────────────

function AboutIcon() { return <img src="/macosaboutme.png" alt="About Me" width={BASE} height={BASE} style={{ objectFit: 'contain', display: 'block' }} />; }
function ExperienceIcon() { return <img src="/workexperience.png" alt="Experience" width={BASE} height={BASE} style={{ objectFit: 'contain', display: 'block' }} />; }
function ProjectsIcon() { return <img src="/projects.png" alt="Projects" width={BASE} height={BASE} style={{ objectFit: 'contain', display: 'block' }} />; }
function ContactIcon() { return <img src="/macoscontact.png" alt="Contact" width={BASE} height={BASE} style={{ objectFit: 'contain', display: 'block' }} />; }
function ResumeIcon() { return <img src="/resume.png" alt="Resume" width={BASE} height={BASE} style={{ objectFit: 'contain', display: 'block' }} />; }
function TerminalIcon() { return <img src="/macosterminal.png" alt="Terminal" width={BASE} height={BASE} style={{ objectFit: 'contain', display: 'block' }} />; }
function GithubIcon() { return <img src="/github.png" alt="GitHub" width={BASE} height={BASE} style={{ objectFit: 'contain', display: 'block' }} />; }
function LinkedinIcon() { return <img src="/linkedin.png" alt="LinkedIn" width={BASE} height={BASE} style={{ objectFit: 'contain', display: 'block' }} />; }

// ─── Items ────────────────────────────────────────────────────────────────────

interface DockItemDef {
  id: IconId;
  label: string;
  icon: React.ReactNode;
  isExternal?: boolean;
  href?: string;
}

const ITEMS: DockItemDef[] = [
  { id: 'about', label: 'About Me', icon: <AboutIcon /> },
  { id: 'experience', label: 'Experience', icon: <ExperienceIcon /> },
  { id: 'projects', label: 'Projects', icon: <ProjectsIcon /> },
  { id: 'contact', label: 'Contact', icon: <ContactIcon /> },
  { id: 'resume', label: 'Resume', icon: <ResumeIcon /> },
  { id: 'terminal', label: 'Terminal', icon: <TerminalIcon /> },
  { id: 'github', label: 'GitHub', icon: <GithubIcon />, isExternal: true, href: portfolioConfig.socials.github },
  { id: 'linkedin', label: 'LinkedIn', icon: <LinkedinIcon />, isExternal: true, href: portfolioConfig.socials.linkedin },
];

const N = ITEMS.length;
// Vertical separator is rendered immediately BEFORE this index (Terminal | GitHub)
const SEP_BEFORE_IDX = ITEMS.findIndex(i => i.id === 'github');

// ─── Dock ─────────────────────────────────────────────────────────────────────

interface DockProps {
  onOpen: (id: AppId) => void;
  onRestore: (id: AppId) => void;
  windows: Map<AppId, WindowState>;
}

export function Dock({ onOpen, onRestore, windows }: DockProps) {
  const glassRef = useRef<HTMLDivElement>(null);

  // Each icon's inner div — receives direct transform:scale() writes
  const iconRefs = useRef<(HTMLDivElement | null)[]>(Array.from({ length: N }, () => null));

  // Single floating tooltip element — positioned via its own ref, no React state on move
  const tipElRef = useRef<HTMLDivElement>(null);

  // Tooltip label — React state (only changes on mouseenter/leave, not every frame)
  const [tipLabel, setTipLabel] = useState<string | null>(null);
  const [tipVisible, setTipVisible] = useState(false);

  // Which icon is hovered (kept for potential future use)
  const [, setTipIdx] = useState(-1);

  // ── Magnification + tooltip positioning ─────────────────────────────────

  useEffect(() => {
    const glass = glassRef.current;
    if (!glass) return;

    let rafId = -1;
    let lastMx = -1;
    let activeIdx = -1;  // index of the icon whose tooltip is shown

    function applyScales(mx: number) {
      const els = iconRefs.current;

      // 1. Clear all transforms so getBoundingClientRect() returns unscaled rects
      els.forEach(el => { if (el) el.style.transform = 'none'; });

      // 2. Read unscaled centers (single reflow)
      const centers = els.map(el => {
        if (!el) return -1;
        const r = el.getBoundingClientRect();
        return r.left + r.width / 2;
      });

      // 3. Write new scales (no layout read after this)
      els.forEach((el, i) => {
        if (!el || centers[i] < 0) return;
        const s = scaleForDist(Math.abs(mx - centers[i]));
        el.style.transform = `scale(${s.toFixed(5)})`;
      });

      // 4. Reposition floating tooltip to the hovered icon's actual scaled bounds
      if (activeIdx >= 0) {
        const el = els[activeIdx];
        const tip = tipElRef.current;
        if (el && tip) {
          // Read the rect AFTER scales are written (scaled position)
          const r = el.getBoundingClientRect();
          const cx = r.left + r.width / 2;
          // Center the tooltip horizontally by subtracting half its rendered width.
          // We do NOT use CSS translateX(-50%) because Framer Motion replaces the
          // element's `transform` property during its y-animation, which would drop
          // the translateX and cause the tooltip to appear left-shifted.
          const tipW = tip.offsetWidth;
          tip.style.left = `${cx - tipW / 2}px`;
          // 12px gap: clear space between icon's scaled top edge and tooltip bottom.
          tip.style.top = `${r.top - 12}px`;
        }
      }
    }

    function resetScales() {
      if (rafId !== -1) { cancelAnimationFrame(rafId); rafId = -1; }
      iconRefs.current.forEach(el => {
        if (el) el.style.transform = 'scale(1)';
      });
    }

    function onPointerMove(e: PointerEvent) {
      lastMx = e.clientX;
      if (rafId !== -1) return;
      rafId = requestAnimationFrame(() => {
        rafId = -1;
        applyScales(lastMx);
      });
    }

    function onPointerLeave() {
      resetScales();
    }

    // Expose setter so React mouseenter/leave handlers can update activeIdx
    (glass as HTMLDivElement & { _setActiveIdx?: (i: number) => void })._setActiveIdx =
      (i: number) => { activeIdx = i; };

    glass.addEventListener('pointermove', onPointerMove, { passive: true });
    glass.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      glass.removeEventListener('pointermove', onPointerMove);
      glass.removeEventListener('pointerleave', onPointerLeave);
      if (rafId !== -1) cancelAnimationFrame(rafId);
    };
  }, []);

  function handleClick(item: DockItemDef) {
    if (item.isExternal && item.href) {
      const u = item.href;
      if (u && !u.includes('YOUR_') && u.startsWith('http')) {
        window.open(u, '_blank', 'noopener,noreferrer');
      }
      return;
    }
    const id = item.id as AppId;
    const win = windows.get(id);
    if (win?.isMinimized) onRestore(id);
    else onOpen(id);
  }

  function handleMouseEnter(item: DockItemDef, idx: number) {
    setTipLabel(item.label);
    setTipIdx(idx);
    setTipVisible(true);
    // Tell the rAF loop which icon to track
    const g = glassRef.current as (HTMLDivElement & { _setActiveIdx?: (i: number) => void }) | null;
    g?._setActiveIdx?.(idx);
  }

  function handleMouseLeave() {
    setTipLabel(null);
    setTipIdx(-1);
    setTipVisible(false);
    const g = glassRef.current as (HTMLDivElement & { _setActiveIdx?: (i: number) => void }) | null;
    g?._setActiveIdx?.(-1);
  }

  return (
    <>
      {/*
       * FLOATING TOOLTIP — position:fixed, outside the dock layout.
       * Positioned by the rAF loop via tipElRef.style.left/top.
       * Using transform: translateX(-50%) translateY(-100%) centres it
       * horizontally and sits it above the icon top edge.
       */}
      <AnimatePresence>
        {tipVisible && tipLabel && (
          <motion.div
            ref={tipElRef}
            key="dock-tooltip"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 3 }}
            transition={{ duration: 0.09, ease: 'easeOut' }}
            aria-hidden="true"
            style={{
              position: 'fixed',
              // left/top set imperatively by rAF; start offscreen to prevent flash
              left: '-9999px',
              top: '0',
              // translateY(-100%) moves tooltip up by its own height.
              // Horizontal centering is done in JS (cx - tipW/2) so Framer Motion's
              // transform animation does not overwrite a translateX here.
              transform: 'translateY(-100%)',
              // relative so the ::after caret child can use position:absolute
              // (the caret div uses position:absolute relative to this element)
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
              userSelect: 'none',
              zIndex: 500,
              background: 'rgba(22, 20, 26, 0.95)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.09)',
              borderRadius: '7px',
              padding: '3px 9px',
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '-0.01em',
              color: 'rgba(255,255,255,0.88)',
              fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
              boxShadow: '0 4px 12px rgba(0,0,0,0.40)',
            }}
          >
            {tipLabel}
            {/* Downward-pointing caret — centered below the tooltip bubble */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                bottom: '-5px',        // sits flush against the tooltip's bottom edge
                left: '50%',
                transform: 'translateX(-50%)',
                width: 0,
                height: 0,
                borderLeft: '5px solid transparent',
                borderRight: '5px solid transparent',
                borderTop: '5px solid rgba(22, 20, 26, 0.95)',
                // Hairline border to match the tooltip border colour
                filter: 'drop-shadow(0 1px 0 rgba(255,255,255,0.07))',
                pointerEvents: 'none',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <nav
        aria-label="Application dock"
        style={{
          position: 'fixed',
          bottom: '14px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 50,
          overflow: 'visible',
        }}
      >
        <div
          ref={glassRef}
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            gap: '10px',
            paddingLeft: '12px',
            paddingRight: '12px',
            paddingTop: '9px',
            paddingBottom: '8px',
            background: 'rgba(28, 26, 32, 0.62)',
            backdropFilter: 'blur(24px) saturate(140%)',
            WebkitBackdropFilter: 'blur(24px) saturate(140%)',
            borderRadius: '20px',
            border: '1px solid rgba(255,255,255,0.13)',
            boxShadow:
              '0 8px 30px rgba(0,0,0,0.40), ' +
              '0 2px 8px rgba(0,0,0,0.24), ' +
              '0 1px 0 rgba(255,255,255,0.09) inset',
            overflow: 'visible',
            position: 'relative',
          }}
        >
          {/* Glass top highlight */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '20px',
              background: 'linear-gradient(to bottom, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 40%, transparent 70%)',
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />

          {ITEMS.map((item, idx) => {
            const win = windows.get(item.id as AppId);
            const isRunning = win?.isOpen ?? false;
            const isMinimized = win?.isMinimized ?? false;

            return (
              <React.Fragment key={item.id}>
                {/* Separator between Terminal and GitHub */}
                {idx === SEP_BEFORE_IDX && (
                  <div
                    aria-hidden="true"
                    style={{
                      alignSelf: 'center',
                      width: '1px',
                      height: '28px',
                      background: 'rgba(255,255,255,0.18)',
                      borderRadius: '1px',
                      flexShrink: 0,
                      marginLeft: '2px',
                      marginRight: '2px',
                    }}
                  />
                )}

                {/* Stable BASE×BASE cell — layout never changes */}
                <div
                  style={{
                    position: 'relative',
                    width: `${BASE}px`,
                    flexShrink: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    overflow: 'visible',
                    zIndex: 1,
                  }}
                >
                  {/* Inner icon div — receives transform:scale() writes */}
                  <div
                    ref={el => { iconRefs.current[idx] = el; }}
                    style={{
                      width: `${BASE}px`,
                      height: `${BASE}px`,
                      flexShrink: 0,
                      transformOrigin: 'bottom center',
                      transform: 'scale(1)',
                      transition: ICON_TRANSITION,
                      position: 'relative',
                      overflow: 'visible',
                      borderRadius: '12px',
                    }}
                  >
                    <button
                      onClick={() => handleClick(item)}
                      onMouseEnter={() => handleMouseEnter(item, idx)}
                      onMouseLeave={handleMouseLeave}
                      aria-label={item.label}
                      style={{
                        width: '100%',
                        height: '100%',
                        cursor: 'default',
                        outline: 'none',
                        border: 'none',
                        padding: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'relative',
                        background: 'transparent',
                        boxShadow: 'none',
                        borderRadius: 0,
                        overflow: 'visible',
                      }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: `${BASE}px`, height: `${BASE}px` }}>
                        {item.icon}
                      </span>

                      {isMinimized && (
                        <span
                          aria-label="minimized"
                          style={{
                            position: 'absolute',
                            top: '-2px',
                            right: '-2px',
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            background: '#febc2e',
                            border: '1.5px solid rgba(0,0,0,0.4)',
                            zIndex: 2,
                          }}
                        />
                      )}
                    </button>
                  </div>

                  {/* Running dot */}
                  <div
                    aria-hidden="true"
                    style={{
                      marginTop: '4px',
                      width: '3px',
                      height: '3px',
                      borderRadius: '50%',
                      flexShrink: 0,
                      background: isRunning && !isMinimized
                        ? 'rgba(255,255,255,0.55)'
                        : 'transparent',
                      transition: 'background 0.2s',
                    }}
                  />
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </nav>
    </>
  );
}
