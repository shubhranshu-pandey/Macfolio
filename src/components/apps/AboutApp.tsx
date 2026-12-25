import { useState } from 'react';
import { MapPin, Mail, CheckCircle, Award } from 'lucide-react';
import { AppShell, type AppSection } from '@/components/window/AppShell';
import { portfolioConfig } from '@/config/portfolio';

// ── Design tokens — macOS Tahoe neutral dark ──────────────────────────────────
const C = {
  // Cards / inset surfaces
  cardBg: 'rgba(255,255,255,0.04)',
  cardBorder: 'rgba(255,255,255,0.08)',

  // Section heading
  sectionTitle: 'rgba(255,255,255,0.36)',

  // Body text
  textPrimary: 'rgba(255,255,255,0.88)',
  textSecondary: 'rgba(255,255,255,0.55)',
  textMuted: 'rgba(255,255,255,0.36)',

  // Tags
  tagBg: 'rgba(255,255,255,0.07)',
  tagBorder: 'rgba(255,255,255,0.10)',
  tagText: 'rgba(255,255,255,0.70)',

  // Accent (macOS blue, used sparingly)
  blue: '#3b82f6',

  // Font
  font: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
  mono: '"SF Mono", "Fira Code", ui-monospace, monospace',
};

const EDUCATION = [
  {
    degree: 'Bachelor of Technology – Computer Science & Engineering',
    institution: 'Lovely Professional University',
    location: 'Punjab, India',
    grade: 'CGPA: 7.39',
    period: 'Aug 2022 – Aug 2026',
    logo: '/lpu.png',
  },
];

const CERTIFICATIONS = [
  { name: 'AWS Certified Cloud Practitioner', date: 'Preparing' },
  { name: 'Azure Administrator Associate', date: 'March 2025' },
  { name: 'Google Cloud Fundamentals: Core Infrastructure', date: 'December 2024' },
  { name: 'Full-Stack Web Development', date: 'February 2024' },
];

const SECTIONS: AppSection[] = [
  { key: 'profile', label: 'Profile' },
  { key: 'about', label: 'About' },
  { key: 'skills', label: 'Skills & Technologies' },
  { key: 'education', label: 'Education' },
  { key: 'certifications', label: 'Certifications' },
  { key: 'interests', label: 'Interests' },
];

// ── Small reusable atoms ──────────────────────────────────────────────────────

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontSize: '11px',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.07em',
      color: C.sectionTitle,
      marginBottom: '10px',
      fontFamily: C.font,
    }}>
      {children}
    </p>
  );
}

function Card({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{
      background: C.cardBg,
      border: `1px solid ${C.cardBorder}`,
      borderRadius: '10px',
      padding: '14px 16px',
      ...style,
    }}>
      {children}
    </div>
  );
}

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

// ── Component ─────────────────────────────────────────────────────────────────

export function AboutApp() {
  const { profile, skills, interests } = portfolioConfig;
  const [active, setActive] = useState('profile');

  return (
    <AppShell sections={SECTIONS} activeSection={active} onSection={setActive}>
      <div style={{ padding: '28px 32px', display: 'flex', flexDirection: 'column', gap: '28px', fontFamily: C.font }}>

        {/* ── Profile ── */}
        <section id="section-profile">
          <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
            {/* Avatar */}
            <div style={{
              flexShrink: 0, width: 72, height: 72, borderRadius: '14px', overflow: 'hidden',
              border: `1px solid ${C.cardBorder}`,
              boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
            }}>
              <img
                src={profile.avatar}
                alt={profile.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement!.innerHTML =
                    `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:700;background:#2a2a2e;color:rgba(255,255,255,0.7)">${profile.firstName.charAt(0)}</div>`;
                }}
              />
            </div>

            {/* Name + meta */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <h1 style={{ fontSize: '18px', fontWeight: 700, color: C.textPrimary, margin: 0, lineHeight: 1.25, letterSpacing: '-0.02em' }}>
                Hi, I'm {profile.name}.
              </h1>
              <p style={{ fontSize: '13px', color: C.textSecondary, margin: '4px 0 0', fontWeight: 400 }}>
                {profile.subtitle}
              </p>
              <div style={{ marginTop: '8px', display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <MetaItem icon={<MapPin size={11} />} text={profile.location} />
                <a href={`mailto:${profile.email}`} style={{ textDecoration: 'none' }}>
                  <MetaItem icon={<Mail size={11} />} text={profile.email} clickable />
                </a>
                {profile.availableForWork && (
                  <MetaItem icon={<CheckCircle size={11} />} text="Open to opportunities" green />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ── Divider ── */}
        <div style={{ height: '1px', background: C.cardBorder }} />

        {/* ── About ── */}
        <section id="section-about">
          <SectionHeading>About</SectionHeading>
          <Card>
            <p style={{ fontSize: '13px', color: C.textSecondary, lineHeight: 1.65, margin: 0 }}>
              {profile.longBio} <a className="mac-link" href="https://portfolio.shubhranshu.in/blog" target="_blank" rel="noreferrer">Read my blog ↗</a>
            </p>
          </Card>
        </section>

        {/* ── Skills ── */}
        <section id="section-skills">
          <SectionHeading>Skills & Technologies</SectionHeading>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {skills.map((cat) => (
              <div key={cat.category}>
                <p style={{ fontSize: '11.5px', fontWeight: 500, color: C.textMuted, marginBottom: '6px', marginTop: 0 }}>
                  {cat.category}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                  {cat.skills.map((skill) => <Tag key={skill}>{skill}</Tag>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Education ── */}
        <section id="section-education">
          <SectionHeading>Education</SectionHeading>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {EDUCATION.map((edu) => (
              <Card key={edu.degree} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', padding: '14px 16px' }}>
                {/* Logo */}
                <div style={{
                  flexShrink: 0, width: 36, height: 36, borderRadius: '8px', overflow: 'hidden',
                  background: 'rgba(255,255,255,0.06)', border: `1px solid ${C.cardBorder}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <img
                    src={edu.logo}
                    alt={edu.institution}
                    style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '3px' }}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.parentElement!.innerHTML =
                        `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`;
                    }}
                  />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: '13px', fontWeight: 600, color: C.textPrimary, margin: 0, lineHeight: 1.3 }}>{edu.degree}</p>
                  <p style={{ fontSize: '12px', color: C.textSecondary, margin: '3px 0 8px' }}>{edu.institution}, {edu.location}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                    <Tag>{edu.grade}</Tag>
                    <Tag>{edu.period}</Tag>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* ── Certifications ── */}
        <section id="section-certifications">
          <SectionHeading>Certifications</SectionHeading>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.name} style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                padding: '10px 14px', borderRadius: '8px',
                background: C.cardBg, border: `1px solid ${C.cardBorder}`,
              }}>
                <Award size={14} style={{ color: 'rgba(255,255,255,0.35)', flexShrink: 0 }} />
                <p style={{ flex: 1, fontSize: '13px', color: C.textSecondary, margin: 0, fontWeight: 500 }}>{cert.name}</p>
                <span style={{ fontSize: '11px', color: C.textMuted, flexShrink: 0, fontFamily: C.mono }}>{cert.date}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── Interests ── */}
        <section id="section-interests">
          <SectionHeading>Interests</SectionHeading>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {interests.map((interest) => (
              <span key={interest} style={{
                display: 'inline-flex', alignItems: 'center',
                padding: '4px 12px', borderRadius: '20px',
                fontSize: '12px', color: C.textSecondary,
                background: C.cardBg, border: `1px solid ${C.cardBorder}`,
                fontFamily: C.font,
              }}>
                {interest}
              </span>
            ))}
          </div>
        </section>

      </div>
    </AppShell>
  );
}

// ── Small helper ──────────────────────────────────────────────────────────────
function MetaItem({ icon, text, green, clickable }: {
  icon: React.ReactNode; text: string; green?: boolean; clickable?: boolean;
}) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '4px',
      fontSize: '11.5px',
      color: green ? '#34d399' : clickable ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.45)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
    }}>
      {icon}{text}
    </span>
  );
}
