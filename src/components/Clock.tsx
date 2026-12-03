import { useEffect, useState } from 'react';

type Props = { timeZone: string; suffix?: string; className?: string };

export default function Clock({ timeZone, suffix = '', className }: Props) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const text = now
    ? new Intl.DateTimeFormat('en-GB', {
        timeZone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(now)
    : '--:--:--';

  return (
    <span className={className} style={{ fontVariantNumeric: 'tabular-nums' }} suppressHydrationWarning>
      {text}
      {suffix}
    </span>
  );
}
