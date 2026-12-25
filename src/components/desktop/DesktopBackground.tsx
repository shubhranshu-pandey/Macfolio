export function DesktopBackground({ wallpaper }: { wallpaper: string }) {
  return <div aria-hidden="true" className="fixed inset-0 bg-cover bg-center"
    style={{ backgroundImage: `url(/${wallpaper})` }} />;
}
