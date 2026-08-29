import { useClock } from '@/hooks/useClock';
import { portfolioConfig } from '@/config/portfolio';

export function TopBar() {
  const { time, date } = useClock();

  return (
    <header
      role="banner"
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between no-select"
      style={{
        height: '30px',
        background: 'rgba(10, 8, 8, 0.72)',
        backdropFilter: 'blur(20px) saturate(150%)',
        WebkitBackdropFilter: 'blur(20px) saturate(150%)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.07)',
        paddingLeft: '12px',
        paddingRight: '14px',
        color: 'rgba(255,255,255,0.88)',
      }}
    >
      {/* LEFT — Apple logo + name */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
        <img
          src="/apple-128.png"
          alt=""
          aria-hidden="true"
          style={{
            width: '16px',
            height: '16px',
            objectFit: 'contain',
            flexShrink: 0,
            display: 'block',
          }}
        />
        <span
          style={{
            fontSize: '13px',
            fontWeight: 600,
            letterSpacing: '-0.01em',
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif',
          }}
        >
          {portfolioConfig.profile.firstName}
        </span>
      </div>

      {/* RIGHT — date, time only */}
      <div style={{ display: 'flex', alignItems: 'center' }}>

        <time
          dateTime={new Date().toISOString()}
          aria-label={`Current time: ${time}, date: ${date}`}
          style={{
            fontSize: '13px',
            color: 'rgba(255,255,255,0.82)',
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
            letterSpacing: '-0.01em',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          <span className="hidden sm:inline">{date}&ensp;</span>
          <span>{time}</span>
        </time>
      </div>
    </header>
  );
}
