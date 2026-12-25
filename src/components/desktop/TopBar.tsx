import { useEffect, useRef, useState } from 'react';
import { Search, SlidersHorizontal, Check, Moon, Sun } from 'lucide-react';
import { useClock } from '@/hooks/useClock';
import { portfolioConfig } from '@/config/portfolio';
import { APP_DEFINITIONS } from '@/hooks/useWindowManager';
import type { AppId, WindowState } from '@/types/window';

interface Props {
  windows: Map<AppId, WindowState>;
  open: (id: AppId) => void;
  minimize: (id: AppId) => void;
  maximize: (id: AppId) => void;
  close: (id: AppId) => void;
  wallpaper: string;
  selectWallpaper: (name: string) => void;
}

const apps = Object.values(APP_DEFINITIONS);
const wallpapers = ['wallpaper1.jpg', 'wallpaper2.jpg', 'wallpaper.jpg'];
const blog = 'https://portfolio.shubhranshu.in/blog';
const pages = [
  { title: 'Blog', url: blog },
  { title: 'Git Rebase vs Merge vs Squash', url: blog + '/git-rebase-vs-merge-vs-squash' },
  { title: 'Linux Commands I Keep Coming Back To', url: blog + '/linux-commands' },
  { title: 'GitHub', url: portfolioConfig.socials.github },
  { title: 'LinkedIn', url: portfolioConfig.socials.linkedin },
];

export function TopBar({ windows, open, minimize, maximize, close, wallpaper, selectWallpaper }: Props) {
  const { time, date } = useClock();
  const [menu, setMenu] = useState('');
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const [dim, setDim] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const running = [...windows.values()].filter(w => w.isOpen).sort((a,b) => b.zIndex-a.zIndex);
  const active = running.find(w => !w.isMinimized);
  const actions = [
    ...apps.map(a => ({ title: a.title, hint: 'Application', run: () => open(a.id) })),
    ...pages.map(p => ({ title: p.title, hint: 'Website ↗', run: () => window.open(p.url, '_blank', 'noopener,noreferrer') })),
  ];
  const results = actions.filter(a => a.title.toLowerCase().includes(query.trim().toLowerCase()));
  const toggle = (name: string) => setMenu(old => old === name ? '' : name);
  const launch = (fn: () => void) => { setMenu(''); fn(); };
  useEffect(() => {
    if (menu === 'search') {
      setQuery(''); setIndex(0); input.current?.focus();
    }
    function key(e: KeyboardEvent) {
      if (document.querySelector('dialog[open]')) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault(); toggle('search');
      } else if (menu && e.key === 'Escape') {
        e.stopPropagation(); e.preventDefault(); setMenu('');
      }
    }
    window.addEventListener('keydown', key, true);
    return () => window.removeEventListener('keydown', key, true);
  }, [menu]);

  return <>
    {dim && <div className="fixed inset-0 pointer-events-none bg-black/20" style={{zIndex: 580}} />}
    {menu && <div className="fixed inset-0" style={{zIndex: 590}} onPointerDown={() => setMenu('')} />}
    <header className="mac-bar no-select">
      <button aria-label="Apple menu" aria-expanded={menu === 'apple'} onClick={() => toggle('apple')}>
        <img src="/apple-128.png" width="16" height="16" alt="" />
      </button>
      <button className="font-semibold" onClick={() => toggle('apple')}>{active?.title ?? 'Finder'}</button>
      {['Go', 'Window', 'View'].map(name => <button className="mac-desktop-only" key={name}
        aria-expanded={menu === name} onClick={() => toggle(name)}>{name}</button>)}
      <div className="flex-1" />
      <button title="Spotlight (⌘ K)" aria-label="Spotlight" aria-expanded={menu === 'search'} onClick={() => toggle('search')}><Search size={15}/></button>
      <button aria-label="Control Center" aria-expanded={menu === 'control'} onClick={() => toggle('control')}><SlidersHorizontal size={16}/></button>
      <time className="px-2"><span className="hidden sm:inline">{date}&ensp;</span>{time}</time>
      {menu && menu !== 'search' && <div className="mac-pop" data-panel={menu}>
        {menu === 'apple' && <>
          <strong>{portfolioConfig.profile.name}</strong>
          <button onClick={() => launch(() => open('about'))}>About Me</button>
          <button onClick={() => launch(() => open('resume'))}>View Résumé</button>
          <button onClick={() => launch(() => open('contact'))}>Contact</button>
          <hr/><button onClick={() => toggle('control')}>Change Wallpaper…</button>
        </>}
        {menu === 'Go' && actions.map((a,i) => <button key={a.title} onClick={() => launch(a.run)}>{a.title}{i >= apps.length && ' ↗'}</button>)}
        {menu === 'Window' && <>
          <button disabled={!active} onClick={() => active && launch(() => minimize(active.id))}>Minimize</button>
          <button disabled={!active} onClick={() => active && launch(() => maximize(active.id))}>{active?.isMaximized ? 'Restore' : 'Zoom'}</button>
          <button disabled={!active} onClick={() => active && launch(() => close(active.id))}>Close Window</button>
          <button disabled={!active} onClick={() => launch(() => running.forEach(w => minimize(w.id)))}>Show Desktop</button>
          {running.length > 0 && <hr/>}
          {running.map(w => <button key={w.id} onClick={() => launch(() => open(w.id))}>
            {w.title}{w.isMinimized && ' (minimized)'}{w.id === active?.id && <Check size={14}/>}</button>)}
        </>}
        {(menu === 'View' || menu === 'control') && <>
          <strong>Wallpaper</strong>
          <div className="mac-wallpapers">{wallpapers.map((file,i) =>
            <button key={file} aria-label={`Wallpaper ${i+1}`} aria-pressed={file === wallpaper}
              onClick={() => selectWallpaper(file)} style={{backgroundImage: `url(/${file})`}} />)}</div>
          <button onClick={() => setDim(!dim)}>{dim ? 'Restore Brightness' : 'Dim Desktop'}{dim ? <Sun size={16}/> : <Moon size={16}/>}</button>
          <button onClick={() => toggle('search')}>Spotlight <span>⌘ K</span></button>
        </>}
      </div>}
    </header>
    {menu === 'search' && <div className="spotlight" role="dialog" aria-label="Spotlight search">
      <label><Search size={23}/><input ref={input} value={query} placeholder="Spotlight Search" aria-label="Search apps and links"
        onChange={e => { setQuery(e.target.value); setIndex(0); }}
        onKeyDown={e => {
          if (!results.length) return;
          if (e.key === 'Enter') launch(results[index].run);
          if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
            e.preventDefault();
            const next = (index + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length;
            setIndex(next);
            document.getElementById('result-'+next)?.scrollIntoView({block:'nearest'});
          }
        }} /></label>
      <div className="spot-results">
        {!results.length && <p className="p-4 text-sm">No results</p>}
        {results.map((a,i) => <button id={'result-'+i} key={a.title} data-selected={i===index}
          onClick={() => launch(a.run)}>{a.title}<small>{a.hint}</small></button>)}
      </div>
    </div>}
  </>;
}
