import { useEffect, useState } from 'react';

const KEY = 'booted';

export default function BootLabel({ className }: { className?: string }) {
  const [pct, setPct] = useState<number | null>(null);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === '1';
      sessionStorage.setItem(KEY, '1');
    } catch {}
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (seen || reduce) return setPct(100);

    setPct(0);
    const id = setInterval(() => {
      setPct((p) => {
        const next = Math.min(100, (p ?? 0) + 4);
        if (next >= 100) clearInterval(id);
        return next;
      });
    }, 40);
    return () => clearInterval(id);
  }, []);

  if (pct === null) return <span className={className}>&nbsp;</span>;
  return (
    <span className={className} aria-hidden="true">
      {pct < 100 ? `booting… ${String(pct).padStart(2, '0')}%` : 'ready'}
    </span>
  );
}
