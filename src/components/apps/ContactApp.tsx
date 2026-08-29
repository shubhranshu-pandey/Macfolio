import { useState } from 'react';
import { Mail, Github, Linkedin } from 'lucide-react';
import { AppShell, type AppSection } from '@/components/window/AppShell';
import { portfolioConfig } from '@/config/portfolio';

// ── Design tokens — matches About Me ─────────────────────────────────────────
const C = {
  cardBg: 'rgba(255,255,255,0.04)',
  cardBgHover: 'rgba(255,255,255,0.08)',
  cardBorder: 'rgba(255,255,255,0.08)',
  cardBorderHov: 'rgba(255,255,255,0.14)',
  sectionTitle: 'rgba(255,255,255,0.36)',
  textPrimary: 'rgba(255,255,255,0.88)',
  textMuted: 'rgba(255,255,255,0.36)',
  font: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
  mono: '"SF Mono", "Fira Code", ui-monospace, monospace',
};

// ── Single connect card ───────────────────────────────────────────────────────
interface CardProps {
  href: string;
  icon: React.ReactNode;
  label: string;
  value: string;
  openInNewTab?: boolean;
}

function ConnectCard({ href, icon, label, value, openInNewTab }: CardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={href}
      target={openInNewTab ? '_blank' : undefined}
      rel={openInNewTab ? 'noopener noreferrer' : undefined}
      aria-label={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: '12px',
        padding: '12px 14px', borderRadius: '10px',
        background: hovered ? C.cardBgHover : C.cardBg,
        border: `1px solid ${hovered ? C.cardBorderHov : C.cardBorder}`,
        textDecoration: 'none', cursor: 'pointer',
        transition: 'background 0.12s, border-color 0.12s',
      }}
    >
      <span style={{ color: hovered ? 'rgba(255,255,255,0.65)' : 'rgba(255,255,255,0.40)', display: 'flex', transition: 'color 0.12s' }}>
        {icon}
      </span>
      <div style={{ minWidth: 0 }}>
        <p style={{ fontSize: '12px', fontWeight: 500, color: C.textPrimary, margin: '0 0 2px', fontFamily: C.font }}>{label}</p>
        <p style={{
          fontSize: '11px', color: C.textMuted, margin: 0, fontFamily: C.mono,
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        }}>{value}</p>
      </div>
    </a>
  );
}

// ── Single sidebar section ────────────────────────────────────────────────────
const SECTIONS: AppSection[] = [
  { key: 'connect', label: 'Connect' },
];

export function ContactApp() {
  const { profile, socials } = portfolioConfig;
  const [active, setActive] = useState('connect');

  return (
    <AppShell sections={SECTIONS} activeSection={active} onSection={setActive}>
      <div style={{ padding: '28px 32px', fontFamily: C.font }}>

        {/* ── Header ── */}
        <div style={{ marginBottom: '20px' }}>
          <h1 style={{ fontSize: '18px', fontWeight: 700, color: C.textPrimary, margin: '0 0 4px', letterSpacing: '-0.02em' }}>
            Let's build something.
          </h1>
          <p style={{ fontSize: '12px', color: C.textMuted, margin: 0 }}>
            Get in touch — I'd love to hear from you.
          </p>
        </div>

        {/* ── Section label ── */}
        <p style={{
          fontSize: '11px', fontWeight: 600, textTransform: 'uppercase',
          letterSpacing: '0.07em', color: C.sectionTitle,
          marginBottom: '10px', fontFamily: C.font,
        }}>
          Connect
        </p>

        {/* ── Cards ── */}
        <section id="section-connect" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {profile.email && (
            <ConnectCard
              href={`mailto:${profile.email}`}
              icon={<Mail size={16} strokeWidth={1.8} />}
              label="Email"
              value={profile.email}
              openInNewTab={false}
            />
          )}
          {socials.github && (
            <ConnectCard
              href={socials.github}
              icon={<Github size={16} strokeWidth={1.8} />}
              label="GitHub"
              value={socials.github.replace('https://', '')}
              openInNewTab
            />
          )}
          {socials.linkedin && (
            <ConnectCard
              href={socials.linkedin}
              icon={<Linkedin size={16} strokeWidth={1.8} />}
              label="LinkedIn"
              value={socials.linkedin.replace('https://', '')}
              openInNewTab
            />
          )}
        </section>

      </div>
    </AppShell>
  );
}
