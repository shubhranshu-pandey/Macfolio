import { useEffect } from 'react';
import { portfolioConfig } from '@/config/portfolio';

export function WelcomeBanner({ onDismiss }: {onDismiss: () => void}) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, 6500);
    return () => clearTimeout(timer);
  }, [onDismiss]);
  return <button className="mac-notice" onClick={onDismiss} aria-label="Dismiss welcome">
    <img src={portfolioConfig.profile.avatar} alt="" />
    <span><b>{portfolioConfig.profile.name}</b>
      <span>Software Engineer · DevOps</span>
      <small>Open an app from the Dock or use Spotlight.</small>
    </span>
  </button>;
}
