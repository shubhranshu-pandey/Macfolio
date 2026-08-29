import { useState } from 'react';
import { AppShell, type AppSection } from '@/components/window/AppShell';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { portfolioConfig } from '@/config/portfolio';
import type { Project } from '@/config/portfolio';

// ── Design tokens — matches About Me ─────────────────────────────────────────
const C = {
  textPrimary: 'rgba(255,255,255,0.88)',
  textMuted: 'rgba(255,255,255,0.36)',
  font: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
  mono: '"SF Mono", "Fira Code", ui-monospace, monospace',
};

type FilterStatus = 'all' | Project['status'];

const FILTER_SECTIONS: AppSection[] = [
  { key: 'all', label: 'All Projects' },
  { key: 'completed', label: 'Completed' },
  { key: 'in-progress', label: 'In Progress' },
  { key: 'live', label: 'Live' },
  { key: 'archived', label: 'Archived' },
];

export function ProjectsApp() {
  const { projects } = portfolioConfig;
  const [filter, setFilter] = useState<FilterStatus>('all');

  const visible = filter === 'all' ? projects : projects.filter((p) => p.status === filter);

  return (
    <AppShell
      sections={FILTER_SECTIONS}
      activeSection={filter}
      onSection={(key) => setFilter(key as FilterStatus)}
    >
      <div style={{ padding: '28px 32px', fontFamily: C.font }}>

        {/* Count row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '13px', fontWeight: 600, color: C.textPrimary, margin: 0 }}>
            {FILTER_SECTIONS.find(s => s.key === filter)?.label ?? 'All Projects'}
          </h2>
          <span style={{ fontSize: '11px', color: C.textMuted, fontFamily: C.mono }}>
            {visible.length} project{visible.length !== 1 ? 's' : ''}
          </span>
        </div>

        {visible.length === 0 ? (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '160px', fontSize: '13px', color: C.textMuted }}>
            No projects found.
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
            {visible.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
