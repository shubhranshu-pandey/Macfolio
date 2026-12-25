import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { portfolioConfig } from '@/config/portfolio';

interface TerminalLine {
  type: 'input' | 'output' | 'error' | 'system';
  content: string;
}

const { profile, socials, experience, projects, skills } = portfolioConfig;

const COMMANDS: Record<string, () => string[]> = {
  help: () => [
    'Available commands:',
    '  whoami       — who am I?',
    '  ls           — list portfolio sections',
    '  cat about    — show bio',
    '  cat skills   — show skills',
    '  cat contact  — show contact info',
    '  cat projects — list projects',
    '  cat exp      — show experience',
    '  blog         — blog URL',
    '  resume       — latest CV',
    '  social       — social links',
    '  clear        — clear terminal',
    '  neofetch     — system info',
    '',
  ],
  resume: () => [portfolioConfig.resume.url, ''],
  blog: () => ['https://portfolio.shubhranshu.in/blog', ''],
  whoami: () => [profile.name, profile.title, ''],
  ls: () => ['about/', 'experience/', 'projects/', 'contact/', 'resume/', ''],
  neofetch: () => [
    `       ████████       ${profile.name}`,
    `      ██      ██      ─────────────────`,
    `     ██  ████  ██     OS: Portfolio OS v1.0`,
    `     ██  ████  ██     Host: ${profile.location}`,
    `      ██      ██      Shell: zsh`,
    `       ████████       Terminal: PortfolioTerm`,
    `                      Languages: ${skills.find(s => s.category.startsWith('Programming'))?.skills.slice(0, 3).join(', ')}`,
    `                      Status: ${profile.availableForWork ? 'Open to opportunities 🟢' : 'Not available'}`,
    '',
  ],
  social: () => {
    const lines = ['Social links:'];
    if (socials.github) lines.push(`  GitHub:   ${socials.github}`);
    if (socials.linkedin) lines.push(`  LinkedIn: ${socials.linkedin}`);
    lines.push('');
    return lines;
  },
};

function evalCommand(input: string): TerminalLine[] {
  const trimmed = input.trim().toLowerCase();
  const parts = trimmed.split(/\s+/);
  const cmd = parts[0];
  const arg = parts.slice(1).join(' ');

  if (cmd === 'clear') return [{ type: 'system', content: '__CLEAR__' }];

  if (cmd === 'cat') {
    switch (arg) {
      case 'about':
        return [
          { type: 'output', content: profile.longBio.replace(/\n/g, ' ') },
          { type: 'output', content: '' },
        ];
      case 'skills':
        return skills.flatMap((cat) => [
          { type: 'output', content: `[${cat.category}]` },
          { type: 'output', content: cat.skills.join('  ·  ') },
          { type: 'output', content: '' },
        ]);
      case 'contact':
        return [
          { type: 'output', content: `Email:    ${profile.email}` },
          { type: 'output', content: `GitHub:   ${socials.github}` },
          { type: 'output', content: `LinkedIn: ${socials.linkedin}` },
          { type: 'output', content: '' },
        ];
      case 'projects':
        return (projects.flatMap((p) => [
          { type: 'output' as const, content: `  ${p.name}  [${p.status}]` },
          { type: 'output' as const, content: `    ${p.shortDescription}` },
        ]) as TerminalLine[]).concat([{ type: 'output', content: '' }]);
      case 'exp':
        return experience.flatMap((e) => [
          { type: 'output', content: `  ${e.company} — ${e.position}` },
          { type: 'output', content: `  ${e.startDate} → ${e.endDate}` },
          { type: 'output', content: '' },
        ]);
      default:
        return [{ type: 'error', content: `cat: ${arg}: No such file or directory` }];
    }
  }

  if (cmd in COMMANDS) {
    return COMMANDS[cmd]().map((line) => ({ type: 'output' as const, content: line }));
  }

  if (trimmed === '') return [];

  return [
    { type: 'error', content: `zsh: command not found: ${cmd}` },
    { type: 'output', content: "Type 'help' for available commands." },
  ];
}

const WELCOME: TerminalLine[] = [
  { type: 'system', content: `Portfolio Terminal — ${profile.firstName}'s dev environment` },
  { type: 'system', content: "Type 'help' to get started." },
  { type: 'output', content: '' },
];

// ── Terminal color palette ────────────────────────────────────────────────────
const lineColor: Record<TerminalLine['type'], string> = {
  input: '#c4b5fd',   // light violet — keeps terminal's own character
  output: '#a0a0b8',
  error: '#f87171',
  system: '#6b7280',
};

export function TerminalApp() {
  const [lines, setLines] = useState<TerminalLine[]>(WELCOME);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  function handleSubmit() {
    const trimmed = input.trim();
    const newLines: TerminalLine[] = [];
    if (trimmed) {
      setHistory((h) => [trimmed, ...h].slice(0, 50));
      setHistoryIdx(-1);
      newLines.push({ type: 'input', content: trimmed });
    }
    const results = evalCommand(input);
    const shouldClear = results.some((l) => l.content === '__CLEAR__');
    if (shouldClear) setLines(WELCOME);
    else setLines((l) => [...l, ...newLines, ...results]);
    setInput('');
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      handleSubmit();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(next);
      setInput(history[next] ?? '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = Math.max(historyIdx - 1, -1);
      setHistoryIdx(next);
      setInput(next === -1 ? '' : history[next]);
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setLines(WELCOME);
    }
  }

  return (
    /* Full-width terminal — no sidebar, no toolbar strip */
    <div
      className="flex flex-col h-full font-mono text-xs"
      style={{ minHeight: 0 }}
      onClick={() => inputRef.current?.focus()}
    >
      {/* Output area */}
      <div
        className="flex-1 overflow-y-auto custom-scrollbar px-4 py-4 space-y-0.5"
      >
        {lines.map((line, i) => (
          <div key={i} className="leading-5" style={{ color: lineColor[line.type] }}>
            {line.type === 'input' ? (
              <span>
                <span className="select-none" style={{ color: '#a78bfa' }}>~ $ </span>
                {line.content}
              </span>
            ) : (
              <span className="whitespace-pre-wrap">{line.content}</span>
            )}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Input row */}
      <div
        className="flex items-center gap-2 px-4 py-3 flex-shrink-0"
        style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
      >
        <span className="select-none" style={{ color: '#a78bfa' }}>~ $</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent outline-none font-mono text-xs"
          style={{ color: '#e2e8f0', caretColor: '#a78bfa' }}
          placeholder="type a command…"
          aria-label="Terminal input"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
        />
      </div>
    </div>
  );
}
