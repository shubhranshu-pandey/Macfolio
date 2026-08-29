import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface WelcomeBannerProps {
  onDismiss: () => void;
}

export function WelcomeBanner({ onDismiss }: WelcomeBannerProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onDismiss, 350);
    }, 5000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  function dismiss() {
    setVisible(false);
    setTimeout(onDismiss, 350);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          className="fixed inset-0 flex items-center justify-center z-40 pointer-events-none"
          style={{ paddingBottom: '100px', paddingTop: '28px' }}
          aria-live="polite"
          aria-label="Welcome message"
        >
          <div
            className="text-center pointer-events-auto cursor-default"
            style={{
              padding: '28px 40px',
              borderRadius: '18px',
              background: 'rgba(12, 8, 24, 0.78)',
              backdropFilter: 'blur(32px)',
              WebkitBackdropFilter: 'blur(32px)',
              border: '1px solid rgba(255, 255, 255, 0.09)',
              boxShadow: '0 32px 80px rgba(0,0,0,0.55)',
            }}
            onClick={dismiss}
          >
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
            >
              <p
                className="font-semibold"
                style={{
                  fontSize: '22px',
                  color: 'rgba(255,255,255,0.92)',
                  letterSpacing: '-0.02em',
                  fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif',
                  marginBottom: '6px',
                }}
              >
                Welcome.
              </p>
              <p
                style={{
                  fontSize: '14px',
                  color: 'rgba(255,255,255,0.45)',
                  marginBottom: '16px',
                  fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
                }}
              >
                Explore my desktop.
              </p>
              <p
                style={{
                  fontSize: '12px',
                  color: 'rgba(255,255,255,0.28)',
                  fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
                }}
              >
                Click icons in the dock to get started
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
