import { useState } from 'react';
import { Download, Eye, FileText, Info } from 'lucide-react';
import { AppShell, type AppSection } from '@/components/window/AppShell';
import { portfolioConfig } from '@/config/portfolio';

// ── Design tokens — matches About Me ─────────────────────────────────────────
const C = {
  cardBg: 'rgba(255,255,255,0.04)',
  cardBorder: 'rgba(255,255,255,0.08)',
  sectionTitle: 'rgba(255,255,255,0.36)',
  textPrimary: 'rgba(255,255,255,0.88)',
  textSecondary: 'rgba(255,255,255,0.55)',
  textMuted: 'rgba(255,255,255,0.36)',
  btnBg: 'rgba(255,255,255,0.07)',
  btnBgHov: 'rgba(255,255,255,0.12)',
  btnBorder: 'rgba(255,255,255,0.10)',
  // Primary action button — macOS blue, not purple
  blueBg: 'rgba(10,132,255,0.85)',
  blueBorder: 'rgba(10,132,255,0.35)',
  font: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
  mono: '"SF Mono", "Fira Code", ui-monospace, monospace',
};

const SECTIONS: AppSection[] = [
  { key: 'view', label: 'View Resume' },
  { key: 'download', label: 'Download' },
];

export function ResumeApp() {
  const { resume } = portfolioConfig;
  const [active, setActive] = useState('view');

  const viewUrl = resume.url;
  const downloadUrl = resume.downloadUrl || resume.url;
  const isConfigured = viewUrl && !viewUrl.includes('YOUR_');

  function handleDownload() {
    if (!isConfigured) return;
    const a = document.createElement('a');
    a.href = downloadUrl;
    a.download = resume.filename || 'Resume.pdf';
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  return (
    <AppShell sections={SECTIONS} activeSection={active} onSection={setActive}>
      <div style={{ padding: '28px 32px', display: 'flex', flexDirection: 'column', gap: '32px', fontFamily: C.font }}>

        {/* ── View ── */}
        <section id="section-view">
          <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', color: C.sectionTitle, marginBottom: '16px', fontFamily: C.font }}>
            Resume
          </p>

          {!isConfigured ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px', padding: '48px 24px', textAlign: 'center' }}>
              <div style={{
                width: '64px', height: '64px', borderRadius: '16px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: C.cardBg, border: `1px solid ${C.cardBorder}`,
              }}>
                <FileText size={28} style={{ color: 'rgba(255,255,255,0.35)' }} strokeWidth={1.4} />
              </div>
              <div>
                <h3 style={{ fontSize: '13px', fontWeight: 600, color: C.textPrimary, margin: '0 0 4px', fontFamily: C.font }}>
                  Resume not configured
                </h3>
                <p style={{ fontSize: '12px', color: C.textMuted, margin: 0, maxWidth: '280px', lineHeight: 1.6, fontFamily: C.font }}>
                  Set <code style={{ fontFamily: C.mono, background: C.cardBg, padding: '1px 5px', borderRadius: '4px' }}>resume.url</code> in{' '}
                  <code style={{ fontFamily: C.mono, background: C.cardBg, padding: '1px 5px', borderRadius: '4px' }}>portfolioConfig</code>.
                </p>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
              {/* File card */}
              <div style={{
                width: '100%', maxWidth: '340px', borderRadius: '14px', padding: '24px',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px',
                background: C.cardBg, border: `1px solid ${C.cardBorder}`,
              }}>
                <div style={{
                  width: '64px', height: '64px', borderRadius: '14px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(255,255,255,0.06)', border: `1px solid ${C.cardBorder}`,
                }}>
                  <FileText size={32} style={{ color: 'rgba(255,255,255,0.55)' }} strokeWidth={1.3} />
                </div>
                <div style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: '14px', fontWeight: 600, color: C.textPrimary, margin: '0 0 3px', fontFamily: C.font }}>
                    {resume.filename || 'Resume'}
                  </p>
                  <p style={{ fontSize: '12px', color: C.textMuted, margin: 0, fontFamily: C.font }}>Hosted on Google Drive</p>
                </div>
              </div>

              {/* Notice */}
              <div style={{
                width: '100%', maxWidth: '340px',
                display: 'flex', alignItems: 'flex-start', gap: '8px',
                padding: '12px 14px', borderRadius: '10px',
                background: C.cardBg, border: `1px solid ${C.cardBorder}`,
              }}>
                <Info size={13} style={{ color: 'rgba(255,255,255,0.35)', flexShrink: 0, marginTop: '1px' }} />
                <p style={{ fontSize: '12px', color: C.textSecondary, lineHeight: 1.6, margin: 0, fontFamily: C.font }}>
                  Google Drive files can't be embedded directly. Use the buttons below to open or download.
                </p>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '10px' }}>
                <a href={viewUrl} target="_blank" rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '7px',
                    padding: '8px 18px', borderRadius: '10px',
                    fontSize: '13px', fontWeight: 500, color: C.textSecondary,
                    background: C.btnBg, border: `1px solid ${C.btnBorder}`,
                    textDecoration: 'none', fontFamily: C.font,
                  }}
                >
                  <Eye size={14} /> Open in Drive
                </a>
                <button onClick={handleDownload}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '7px',
                    padding: '8px 18px', borderRadius: '10px',
                    fontSize: '13px', fontWeight: 500, color: '#fff',
                    background: C.blueBg, border: `1px solid ${C.blueBorder}`,
                    cursor: 'pointer', fontFamily: C.font,
                  }}
                >
                  <Download size={14} /> Download PDF
                </button>
              </div>
            </div>
          )}
        </section>

        {/* ── Download ── */}
        <section id="section-download">
          <p style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', color: C.sectionTitle, marginBottom: '10px', fontFamily: C.font }}>
            Download
          </p>
          <div style={{
            borderRadius: '10px', padding: '14px 16px',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px',
            background: C.cardBg, border: `1px solid ${C.cardBorder}`,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <FileText size={18} style={{ color: 'rgba(255,255,255,0.40)', flexShrink: 0 }} strokeWidth={1.6} />
              <div>
                <p style={{ fontSize: '13px', fontWeight: 500, color: C.textPrimary, margin: '0 0 2px', fontFamily: C.font }}>
                  {resume.filename || 'Resume.pdf'}
                </p>
                <p style={{ fontSize: '11px', color: C.textMuted, margin: 0, fontFamily: C.font }}>PDF document</p>
              </div>
            </div>
            <button onClick={handleDownload} disabled={!isConfigured}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '5px',
                padding: '6px 14px', borderRadius: '7px',
                fontSize: '12px', fontWeight: 500, color: '#fff',
                background: C.blueBg, border: `1px solid ${C.blueBorder}`,
                cursor: isConfigured ? 'pointer' : 'not-allowed',
                opacity: isConfigured ? 1 : 0.4,
                fontFamily: C.font,
              }}
            >
              <Download size={13} /> Download
            </button>
          </div>
        </section>

      </div>
    </AppShell>
  );
}
