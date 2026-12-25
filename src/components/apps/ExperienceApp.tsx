import { useState } from 'react';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { AppShell, type AppSection } from '@/components/window/AppShell';
import { portfolioConfig } from '@/config/portfolio';
import type { Experience } from '@/config/portfolio';

// ── Design tokens — mirrors About Me's C object exactly ──────────────────────
const C = {
  cardBg: 'rgba(255,255,255,0.04)',
  cardBorder: 'rgba(255,255,255,0.08)',
  sectionTitle: 'rgba(255,255,255,0.36)',
  textPrimary: 'rgba(255,255,255,0.88)',
  textSecondary: 'rgba(255,255,255,0.55)',
  textMuted: 'rgba(255,255,255,0.36)',
  tagBg: 'rgba(255,255,255,0.07)',
  tagBorder: 'rgba(255,255,255,0.10)',
  tagText: 'rgba(255,255,255,0.70)',
  divider: 'rgba(255,255,255,0.08)',
  connectorLine: 'rgba(255,255,255,0.08)',
  font: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
  mono: '"SF Mono", "Fira Code", ui-monospace, monospace',
};

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      padding: '2px 8px',
      borderRadius: '5px',
      fontSize: '11px',
      fontFamily: C.mono,
      background: C.tagBg,
      color: C.tagText,
      border: `1px solid ${C.tagBorder}`,
    }}>
      {children}
    </span>
  );
}

function CompanyLogo({ exp }: { exp: Experience }) {
  if (exp.logo) {
    return (
      <div style={{
        width: 36, height: 36, borderRadius: '8px', flexShrink: 0, overflow: 'hidden',
        background: 'rgba(255,255,255,0.06)',
        border: `1px solid ${C.cardBorder}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <img
          src={exp.logo}
          alt={exp.company}
          style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '3px' }}
          onError={(e) => {
            const parent = e.currentTarget.parentElement!;
            e.currentTarget.style.display = 'none';
            parent.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`;
          }}
        />
      </div>
    );
  }
  return (
    <div style={{
      width: 36, height: 36, borderRadius: '8px', flexShrink: 0,
      background: C.cardBg,
      border: `1px solid ${C.cardBorder}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <Briefcase size={14} style={{ color: 'rgba(255,255,255,0.35)' }} strokeWidth={1.8} />
    </div>
  );
}

function ExperienceCard({ exp }: { exp: Experience }) {
  return (
    <div style={{ display: 'flex', gap: '16px' }}>
      {/* Timeline column */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
        <CompanyLogo exp={exp} />
        <div style={{
          width: '1px', flex: 1, marginTop: '8px',
          background: C.connectorLine,
          minHeight: '24px',
        }} />
      </div>

      {/* Content */}
      <div style={{ flex: 1, paddingBottom: '24px' }}>
        {/* Header */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px', marginBottom: '8px' }}>
          <div>
            <h3 style={{ fontSize: '13px', fontWeight: 600, color: C.textPrimary, margin: 0, lineHeight: 1.3, fontFamily: C.font }}>
              {exp.position}
            </h3>
            <p style={{ fontSize: '12px', color: C.textSecondary, margin: '3px 0 0', fontFamily: C.font }}>
              {exp.company}{exp.id === "current" && <span className="tech-tag ml-2">Fulltime</span>}
            </p>
          </div>
          <span style={{
            fontSize: '11px', fontFamily: C.mono,
            color: C.textMuted,
            padding: '2px 8px', borderRadius: '5px', flexShrink: 0,
            background: C.cardBg, border: `1px solid ${C.cardBorder}`,
          }}>
            {exp.startDate} — {exp.endDate}
          </span>
        </div>

        <p style={{ fontSize: '12px', color: C.textSecondary, lineHeight: 1.65, margin: '0 0 10px', fontFamily: C.font }}>
          {exp.description}
        </p>

        {exp.achievements && exp.achievements.length > 0 && (
          <ul style={{ margin: '0 0 10px', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {exp.achievements.map((a, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', fontSize: '12px', color: C.textSecondary, fontFamily: C.font }}>
                <CheckCircle2 size={11} style={{ marginTop: '2px', flexShrink: 0, color: 'rgba(255,255,255,0.28)' }} strokeWidth={2} />
                {a}
              </li>
            ))}
          </ul>
        )}

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
          {exp.technologies.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ExperienceApp() {
  const { experience } = portfolioConfig;
  const [active, setActive] = useState('overview');

  const sections: AppSection[] = [
    { key: 'overview', label: 'Overview' },
    ...experience.map((exp) => ({ key: exp.id, label: exp.id === "current" ? "Mphasis · Fulltime" : exp.id === "exp-1" ? "Mphasis · Intern" : exp.id === "exp-2" ? "Freelance" : exp.company })),
  ];

  return (
    <AppShell sections={sections} activeSection={active} onSection={setActive}>
      <div style={{ padding: '28px 32px', display: 'flex', flexDirection: 'column', gap: '4px', fontFamily: C.font }}>

        {/* ── Header ── */}
        <section id="section-overview" style={{ marginBottom: '20px' }}>
          <h1 style={{ fontSize: '18px', fontWeight: 700, color: C.textPrimary, margin: '0 0 4px', letterSpacing: '-0.02em' }}>
            Experience
          </h1>
          <p style={{ fontSize: '12px', color: C.textMuted, margin: 0 }}>
            Professional journey &amp; work history
          </p>
        </section>

        {/* ── Divider ── */}
        <div style={{ height: '1px', background: C.divider, marginBottom: '20px' }} />

        {/* ── Timeline ── */}
        {experience.map((exp) => (
          <section key={exp.id} id={`section-${exp.id}`}>
            {exp.id === 'exp-2' && <h2 className="app-section-title">Freelance</h2>}
            {exp.id === 'exp-3' && <h2 className="app-section-title">Training</h2>}
            <ExperienceCard exp={exp} />
          </section>
        ))}

      </div>
    </AppShell>
  );
}
