import { useState, FormEvent } from 'react';
import { Mail, Github, Linkedin, Send, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { AppShell, type AppSection } from '@/components/window/AppShell';
import { portfolioConfig } from '@/config/portfolio';
import type { ContactFormData, ContactFormStatus } from '@/types/portfolio';

// ── Design tokens — matches About Me ─────────────────────────────────────────
const C = {
  cardBg: 'rgba(255,255,255,0.04)',
  cardBorder: 'rgba(255,255,255,0.08)',
  cardBorderErr: 'rgba(255,69,58,0.50)',
  sectionTitle: 'rgba(255,255,255,0.36)',
  textPrimary: 'rgba(255,255,255,0.88)',
  textSecondary: 'rgba(255,255,255,0.55)',
  textMuted: 'rgba(255,255,255,0.36)',
  inputBg: 'rgba(255,255,255,0.05)',
  inputBorder: 'rgba(255,255,255,0.10)',
  btnBg: 'rgba(255,255,255,0.07)',
  btnBorder: 'rgba(255,255,255,0.10)',
  // Primary CTA — macOS blue
  blueBg: 'rgba(10,132,255,0.85)',
  blueBorder: 'rgba(10,132,255,0.35)',
  // Status banners
  successBg: 'rgba(48,209,88,0.08)',
  successBorder: 'rgba(48,209,88,0.20)',
  successText: '#30D158',
  errorBg: 'rgba(255,69,58,0.08)',
  errorBorder: 'rgba(255,69,58,0.20)',
  errorText: '#FF453A',
  font: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
  mono: '"SF Mono", "Fira Code", ui-monospace, monospace',
};

async function submitContactForm(_data: ContactFormData): Promise<void> {
  await new Promise((_, reject) =>
    setTimeout(() => reject(new Error('Contact form not configured yet.')), 800)
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontSize: '11px', fontWeight: 600, textTransform: 'uppercase',
      letterSpacing: '0.07em', color: C.sectionTitle,
      marginBottom: '10px', fontFamily: C.font,
    }}>
      {children}
    </p>
  );
}

interface SocialLinkProps { href: string; icon: React.ReactNode; label: string; value: string; }

function SocialLink({ href, icon, label, value }: SocialLinkProps) {
  const isPlaceholder = value.includes('YOUR_') || !value.startsWith('http');
  const isMailto = href.startsWith('mailto:');
  return (
    <a
      href={isPlaceholder ? undefined : href}
      target={isMailto ? undefined : '_blank'}
      rel="noopener noreferrer"
      aria-label={label}
      style={{
        display: 'flex', alignItems: 'center', gap: '12px',
        padding: '12px 14px', borderRadius: '10px',
        background: C.cardBg, border: `1px solid ${C.cardBorder}`,
        cursor: isPlaceholder ? 'not-allowed' : 'pointer',
        opacity: isPlaceholder ? 0.45 : 1,
        textDecoration: 'none',
      }}
      onClick={isPlaceholder ? (e) => e.preventDefault() : undefined}
    >
      <span style={{ color: 'rgba(255,255,255,0.45)', display: 'flex' }}>{icon}</span>
      <div>
        <p style={{ fontSize: '12px', fontWeight: 500, color: C.textPrimary, margin: '0 0 2px', fontFamily: C.font }}>{label}</p>
        <p style={{
          fontSize: '11px', color: C.textMuted, margin: 0, fontFamily: C.mono,
          maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'
        }}>{value}</p>
      </div>
    </a>
  );
}

const SECTIONS: AppSection[] = [
  { key: 'connect', label: 'Connect' },
  { key: 'message', label: 'Send a Message' },
];

export function ContactApp() {
  const { profile, socials } = portfolioConfig;
  const [active, setActive] = useState('connect');
  const [form, setForm] = useState<ContactFormData>({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<ContactFormStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});

  function validate(): boolean {
    const errs: Partial<ContactFormData> = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email address';
    if (!form.message.trim()) errs.message = 'Message is required';
    else if (form.message.trim().length < 10) errs.message = 'Message must be at least 10 characters';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus('loading');
    setErrorMsg('');
    try {
      await submitContactForm(form);
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  }

  const inputStyle = (hasError: boolean): React.CSSProperties => ({
    width: '100%', padding: '8px 12px', borderRadius: '8px',
    fontSize: '13px', color: C.textPrimary,
    background: C.inputBg,
    border: `1px solid ${hasError ? C.cardBorderErr : C.inputBorder}`,
    outline: 'none', fontFamily: C.font,
    boxSizing: 'border-box',
  });

  return (
    <AppShell sections={SECTIONS} activeSection={active} onSection={setActive}>
      <div style={{ padding: '28px 32px', display: 'flex', flexDirection: 'column', gap: '32px', fontFamily: C.font }}>

        {/* ── Connect ── */}
        <section id="section-connect">
          <div style={{ marginBottom: '20px' }}>
            <h1 style={{ fontSize: '18px', fontWeight: 700, color: C.textPrimary, margin: '0 0 4px', letterSpacing: '-0.02em' }}>
              Let's build something.
            </h1>
            <p style={{ fontSize: '12px', color: C.textMuted, margin: 0 }}>
              Get in touch — I'd love to hear from you.
            </p>
          </div>

          <SectionHeading>Connect</SectionHeading>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '8px' }}>
            {profile.email && (
              <SocialLink href={`mailto:${profile.email}`} icon={<Mail size={16} strokeWidth={1.8} />} label="Email" value={profile.email} />
            )}
            {socials.github && (
              <SocialLink href={socials.github} icon={<Github size={16} strokeWidth={1.8} />} label="GitHub" value={socials.github.replace('https://', '')} />
            )}
            {socials.linkedin && (
              <SocialLink href={socials.linkedin} icon={<Linkedin size={16} strokeWidth={1.8} />} label="LinkedIn" value={socials.linkedin.replace('https://', '')} />
            )}
          </div>
        </section>

        {/* Divider */}
        <div style={{ height: '1px', background: C.cardBorder }} />

        {/* ── Message ── */}
        <section id="section-message">
          <SectionHeading>Send a Message</SectionHeading>

          {status === 'success' ? (
            <div style={{
              display: 'flex', alignItems: 'center', gap: '12px',
              padding: '14px 16px', borderRadius: '10px',
              background: C.successBg, border: `1px solid ${C.successBorder}`,
            }}>
              <CheckCircle size={18} style={{ color: C.successText, flexShrink: 0 }} />
              <div>
                <p style={{ fontSize: '13px', fontWeight: 500, color: C.successText, margin: '0 0 2px', fontFamily: C.font }}>Message sent!</p>
                <p style={{ fontSize: '12px', color: 'rgba(48,209,88,0.65)', margin: 0, fontFamily: C.font }}>I'll get back to you soon.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div>
                <input type="text" placeholder="Your name" value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  style={inputStyle(!!errors.name)} aria-label="Your name" />
                {errors.name && <p style={{ fontSize: '11px', color: C.errorText, margin: '4px 0 0 2px', fontFamily: C.font }}>{errors.name}</p>}
              </div>
              <div>
                <input type="email" placeholder="Your email" value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  style={inputStyle(!!errors.email)} aria-label="Your email" />
                {errors.email && <p style={{ fontSize: '11px', color: C.errorText, margin: '4px 0 0 2px', fontFamily: C.font }}>{errors.email}</p>}
              </div>
              <div>
                <textarea placeholder="Your message…" rows={4} value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  style={{ ...inputStyle(!!errors.message), resize: 'none' }} aria-label="Your message" />
                {errors.message && <p style={{ fontSize: '11px', color: C.errorText, margin: '4px 0 0 2px', fontFamily: C.font }}>{errors.message}</p>}
              </div>

              {status === 'error' && (
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '10px 12px', borderRadius: '8px',
                  background: C.errorBg, border: `1px solid ${C.errorBorder}`,
                }}>
                  <AlertCircle size={14} style={{ color: C.errorText, flexShrink: 0 }} />
                  <p style={{ fontSize: '12px', color: C.errorText, margin: 0, fontFamily: C.font }}>{errorMsg}</p>
                </div>
              )}

              <button type="submit" disabled={status === 'loading'}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '7px',
                  width: '100%', padding: '10px', borderRadius: '10px',
                  fontSize: '13px', fontWeight: 500, color: '#fff',
                  background: C.blueBg, border: `1px solid ${C.blueBorder}`,
                  cursor: status === 'loading' ? 'not-allowed' : 'pointer',
                  opacity: status === 'loading' ? 0.65 : 1,
                  fontFamily: C.font,
                }}
              >
                {status === 'loading'
                  ? <><Loader size={14} style={{ animation: 'spin 1s linear infinite' }} /> Sending…</>
                  : <><Send size={14} /> Send Message</>
                }
              </button>
            </form>
          )}
        </section>

      </div>
    </AppShell>
  );
}
