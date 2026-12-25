import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, X, CheckCircle2 } from 'lucide-react';
import type { Project } from '@/config/portfolio';

// ── Design tokens — matches About Me ─────────────────────────────────────────
const C = {
  cardBg: 'rgba(255,255,255,0.04)',
  cardBgHover: 'rgba(255,255,255,0.07)',
  cardBorder: 'rgba(255,255,255,0.08)',
  cardBorderHov: 'rgba(255,255,255,0.14)',
  overlayBg: 'rgba(22,22,24,0.97)',
  imageBg: 'rgba(255,255,255,0.04)',
  tagBg: 'rgba(255,255,255,0.07)',
  tagBorder: 'rgba(255,255,255,0.10)',
  tagText: 'rgba(255,255,255,0.70)',
  textPrimary: 'rgba(255,255,255,0.88)',
  textSecondary: 'rgba(255,255,255,0.55)',
  textMuted: 'rgba(255,255,255,0.36)',
  btnBg: 'rgba(255,255,255,0.07)',
  btnBgHov: 'rgba(255,255,255,0.12)',
  btnBorder: 'rgba(255,255,255,0.10)',
  sectionTitle: 'rgba(255,255,255,0.36)',
  font: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
  mono: '"SF Mono", "Fira Code", ui-monospace, monospace',
};

// Status badge colors — keep semantic meaning, no purple
const STATUS_STYLES: Record<Project['status'], { label: string; color: string; bg: string }> = {
  planned: { label: 'Planned', color: '#FFB340', bg: 'rgba(255,159,10,0.14)' },
  live: { label: 'Live', color: '#30D158', bg: 'rgba(48,209,88,0.12)' },
  completed: { label: 'Completed', color: '#A1A1A6', bg: 'rgba(161,161,166,0.12)' },
  'in-progress': { label: 'In Progress', color: '#FF9F0A', bg: 'rgba(255,159,10,0.12)' },
  archived: { label: 'Archived', color: '#636366', bg: 'rgba(99,99,102,0.12)' },
};

// ── Project detail overlay ────────────────────────────────────────────────────
function ProjectDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  const status = STATUS_STYLES[project.status];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 4 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, y: 4 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      style={{
        position: 'absolute', inset: 0, borderRadius: '10px', overflow: 'hidden',
        zIndex: 10, display: 'flex', flexDirection: 'column',
        background: C.overlayBg,
        border: `1px solid ${C.cardBorder}`,
        backdropFilter: 'blur(16px)',
      }}
    >
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 16px',
        borderBottom: `1px solid ${C.cardBorder}`,
        flexShrink: 0,
      }}>
        <div>
          <h3 style={{ fontSize: '13px', fontWeight: 700, color: C.textPrimary, margin: 0, fontFamily: C.font }}>{project.name}</h3>
          <span style={{
            fontSize: '11px', padding: '2px 7px', borderRadius: '20px',
            marginTop: '4px', display: 'inline-block',
            color: status.color, background: status.bg,
            fontFamily: C.font,
          }}>
            {status.label}
          </span>
        </div>
        <button
          onClick={onClose}
          aria-label="Close project detail"
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            width: '26px', height: '26px', borderRadius: '6px', border: `1px solid ${C.btnBorder}`,
            background: C.btnBg, color: C.textSecondary, cursor: 'default',
          }}
        >
          <X size={14} strokeWidth={2} />
        </button>
      </div>

      {/* Scrollable body */}
      <div className="custom-scrollbar" style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>

        {/* Image */}
        {project.imageUrl && (
          <div style={{ width: '100%', height: '136px', flexShrink: 0, borderRadius: '8px', overflow: 'hidden', background: C.imageBg, border: `1px solid ${C.cardBorder}` }}>
            <img src={project.imageUrl} alt={project.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} />
          </div>
        )}

        <div>
          <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', color: C.sectionTitle, marginBottom: '6px', fontFamily: C.font }}>Description</p>
          <p style={{ fontSize: '12px', color: C.textSecondary, lineHeight: 1.65, margin: 0, fontFamily: C.font }}>{project.longDescription}</p>
        </div>

        {project.highlights && project.highlights.filter(h => !h.includes('YOUR_')).length > 0 && (
          <div>
            <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', color: C.sectionTitle, marginBottom: '6px', fontFamily: C.font }}>{project.status === 'planned' ? 'Proposed architecture' : 'Architecture'}</p>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '5px' }}>
              {project.highlights.filter(h => !h.includes('YOUR_')).map((h, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', fontSize: '12px', color: C.textSecondary, fontFamily: C.font }}>
                  <CheckCircle2 size={11} style={{ marginTop: '2px', flexShrink: 0, color: 'rgba(255,255,255,0.28)' }} />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div>
          <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', color: C.sectionTitle, marginBottom: '6px', fontFamily: C.font }}>Stack</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
            {project.technologies.map((t) => (
              <span key={t} style={{
                display: 'inline-flex', alignItems: 'center', padding: '2px 8px',
                borderRadius: '5px', fontSize: '11px', fontFamily: C.mono,
                background: C.tagBg, color: C.tagText, border: `1px solid ${C.tagBorder}`,
              }}>{t}</span>
            ))}
          </div>
        </div>

        {/* Links */}
        <div style={{ display: 'flex', gap: '8px', paddingTop: '2px' }}>
          {project.githubUrl && !project.githubUrl.includes('YOUR_') && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '5px',
                padding: '5px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: 500,
                color: C.textSecondary, textDecoration: 'none',
                background: C.btnBg, border: `1px solid ${C.btnBorder}`,
                fontFamily: C.font,
              }}
            >
              <Github size={13} /> Source
            </a>
          )}
          {project.liveUrl && !project.liveUrl.includes('YOUR_') && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '5px',
                padding: '5px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: 500,
                color: C.textSecondary, textDecoration: 'none',
                background: C.btnBg, border: `1px solid ${C.btnBorder}`,
                fontFamily: C.font,
              }}
            >
              <ExternalLink size={13} /> Live
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ── Project card ──────────────────────────────────────────────────────────────
export function ProjectCard({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [hovered, setHovered] = useState(false);
  const status = STATUS_STYLES[project.status];

  return (
    <>
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        position: 'relative', borderRadius: '10px', overflow: 'hidden',
        display: 'flex', flexDirection: 'column', cursor: 'pointer',
        background: hovered ? C.cardBgHover : C.cardBg,
        border: `1px solid ${hovered ? C.cardBorderHov : C.cardBorder}`,
        boxShadow: hovered ? '0 4px 20px rgba(0,0,0,0.35)' : 'none',
        transition: 'background 0.15s, border-color 0.15s, box-shadow 0.15s',
      }}
      onClick={() => dialog.current?.showModal()}
      role="button"
      tabIndex={0}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); dialog.current?.showModal(); }
      }}
      aria-label={`View ${project.name} details`}
    >
      {/* Image area */}
      <div style={{ height: '112px', width: '100%', overflow: 'hidden', background: C.imageBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {project.imageUrl ? (
          <img src={project.imageUrl} alt={project.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} />
        ) : (
          <div style={{ fontSize: '28px', fontWeight: 700, color: 'rgba(255,255,255,0.14)', fontFamily: C.mono, userSelect: 'none' }}>
            {project.name.charAt(0)}
          </div>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: '12px', flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
          <h3 style={{ fontSize: '12px', fontWeight: 600, color: C.textPrimary, margin: 0, lineHeight: 1.3, fontFamily: C.font }}>
            {project.name}
          </h3>
          <span style={{
            fontSize: '10px', padding: '2px 6px', borderRadius: '20px', flexShrink: 0,
            fontWeight: 500, color: status.color, background: status.bg, fontFamily: C.font,
          }}>
            {status.label}
          </span>
        </div>

        <p style={{
          fontSize: '11px', color: C.textSecondary, lineHeight: 1.6, margin: 0, fontFamily: C.font,
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'
        }}>
          {project.shortDescription}
        </p>

        {/* Tech tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: 'auto', paddingTop: '4px' }}>
          {project.technologies.slice(0, 4).map((t) => (
            <span key={t} style={{
              display: 'inline-flex', alignItems: 'center', padding: '2px 7px',
              borderRadius: '5px', fontSize: '10px', fontFamily: C.mono,
              background: C.tagBg, color: C.tagText, border: `1px solid ${C.tagBorder}`,
            }}>{t}</span>
          ))}
          {project.technologies.length > 4 && (
            <span style={{
              display: 'inline-flex', alignItems: 'center', padding: '2px 7px',
              borderRadius: '5px', fontSize: '10px', fontFamily: C.mono,
              background: C.tagBg, color: C.tagText, border: `1px solid ${C.tagBorder}`,
            }}>+{project.technologies.length - 4}</span>
          )}
        </div>
      </div>

    </motion.div>
    <dialog className="mac-detail" ref={dialog} aria-label={project.name}>
      <ProjectDetail project={project} onClose={() => dialog.current?.close()} />
    </dialog>
    </>
  );
}
