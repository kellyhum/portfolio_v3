import { useEffect, useMemo, useRef, useState } from 'react';

export type IndexPost = {
  id: string;
  href: string;
  title: string;
  description: string;
  tags: string[];
  year: string;
  date: string;
  minutes: string;
};

export default function WritingIndex({ posts }: { posts: IndexPost[] }) {
  const [tag, setTag] = useState('all');
  const [q, setQ] = useState('');
  const list = useRef<HTMLDivElement>(null);

  const tags = useMemo(() => {
    const count = new Map<string, number>();
    posts.forEach((p) => p.tags.forEach((t) => count.set(t, (count.get(t) ?? 0) + 1)));
    return ['all', ...[...count.entries()].sort((a, b) => b[1] - a[1]).map(([t]) => t)];
  }, [posts]);

  const ql = q.trim().toLowerCase();
  const hits = posts.filter(
    (p) =>
      (tag === 'all' || p.tags.includes(tag)) &&
      (!ql || `${p.title} ${p.description} ${p.tags.join(' ')}`.toLowerCase().includes(ql)),
  );
  const years = [...new Set(hits.map((p) => p.year))].map((y) => ({
    year: y,
    posts: hits.filter((p) => p.year === y),
  }));

  useEffect(() => {
    const mode = document.getElementById('sb-mode');
    const status = document.getElementById('sb-status');
    if (mode) mode.textContent = ql ? 'SEARCH' : 'NORMAL';
    if (status) status.textContent = ql ? `${hits.length} matching “${q}”` : tag === 'all' ? 'all posts' : tag;
  }, [ql, q, tag, hits.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement;
      if (/^(INPUT|TEXTAREA)$/.test(t.tagName) || t.isContentEditable) return;
      if (e.key !== 'j' && e.key !== 'k') return;
      const rows = [...(list.current?.querySelectorAll<HTMLAnchorElement>('a[data-row]') ?? [])];
      if (!rows.length) return;
      e.preventDefault();
      const i = rows.indexOf(document.activeElement as HTMLAnchorElement);
      const next = e.key === 'j' ? Math.min(rows.length - 1, i + 1) : Math.max(0, i - 1);
      rows[i === -1 ? 0 : next].focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <header className="flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-dotted border-rule pb-5 pt-7">
        <h1 className="m-0 shrink-0 basis-[168px] text-[22px] font-medium tracking-[-0.01em]">writing</h1>
        <div role="group" aria-label="Filter by tag" className="flex grow flex-wrap items-center gap-x-[22px] font-mono text-xs">
          {tags.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={t === tag}
              onClick={() => setTag(t)}
              className={`min-h-11 cursor-pointer border-0 bg-transparent p-0 ${
                t === tag
                  ? 'text-ink underline decoration-accent underline-offset-[6px]'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <label className="flex h-11 w-[280px] max-w-full items-center gap-2.5 border border-dotted border-rule-strong bg-paper-raised px-3 font-mono text-[13px]">
          <span className="text-accent">›</span>
          <input
            type="search"
            data-search-input
            aria-label="Search posts"
            placeholder="search posts"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                setQ('');
                (e.target as HTMLInputElement).blur();
              }
            }}
            className="min-w-0 flex-1 border-0 bg-transparent text-ink outline-none placeholder:text-muted"
          />
          <span className="kbd">/</span>
        </label>
      </header>

      <div ref={list}>
        {years.map((y) => (
          <section key={y.year} className="flex flex-col border-b border-dotted border-rule last:border-b-0 md:flex-row">
            <div className="shrink-0 pt-6 md:basis-[200px] md:pb-2.5 md:pt-[26px]">
              <h2 className="m-0 font-mono text-xs font-normal text-muted">{y.year}</h2>
            </div>
            <div className="min-w-0 flex-1 pb-[22px] pt-1 md:pt-2.5">
              {y.posts.map((p) => (
                <a
                  key={p.id}
                  href={p.href}
                  data-row
                  className="row -ml-3 flex flex-wrap items-baseline gap-x-5 gap-y-1 border-b border-dotted border-rule-soft py-4 pl-3 pr-0 transition-colors last-of-type:border-b-0"
                >
                  <span className="shrink-0 basis-16 font-mono text-xs text-muted tabular-nums">{p.date}</span>
                  <span className="flex min-w-0 flex-1 basis-[360px] flex-col gap-1">
                    <span className="row-title text-base font-medium">{p.title}</span>
                    {p.description && (
                      <span className="font-serif text-base leading-[1.45] text-sub">{p.description}</span>
                    )}
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {p.tags[0] ? `${p.tags[0]} · ` : ''}
                    {p.minutes}
                  </span>
                </a>
              ))}
            </div>
          </section>
        ))}
        {hits.length === 0 && (
          <p className="m-0 py-12 font-mono text-[13px] text-muted">
            no posts match “{q}”. press <span className="kbd">esc</span> to clear
          </p>
        )}
      </div>
    </>
  );
}
