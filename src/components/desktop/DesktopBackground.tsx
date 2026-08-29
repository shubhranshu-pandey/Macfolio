/**
 * DesktopBackground
 *
 * Renders the uploaded wallpaper as a true macOS-style desktop background.
 * - Covers the full viewport (object-fit: cover / background-size: cover).
 * - Fixed positioning — never scrolls or moves behind windows.
 * - No CSS gradients, no SVG waves, no canvas animations layered on top.
 * - Image is displayed exactly as provided; no recoloring or heavy overlays.
 */
export function DesktopBackground() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        // The wallpaper itself
        backgroundImage: 'url(/wallpaper1.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        // Keeps the bg pinned when the user scrolls (shouldn't happen, but safe)
        backgroundAttachment: 'fixed',
      }}
    />
  );
}
