import type { Course, ResourceKind } from '@/lib/curriculum';

type P = { className?: string };
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

export function LogoMark({ className = 'logo-mark' }: P) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden>
      <defs>
        <linearGradient id="lm" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#f2728b" />
          <stop offset=".35" stopColor="#fde986" />
          <stop offset=".6" stopColor="#d5ffe0" />
          <stop offset="1" stopColor="#5dc8e9" />
        </linearGradient>
      </defs>
      <rect x="4" y="3" width="20" height="7" rx="3.5" fill="none" stroke="url(#lm)" strokeWidth="1.6" />
      <rect x="8" y="12.5" width="16" height="7" rx="3.5" fill="none" stroke="#dbe2fa" strokeWidth="1.6" />
      <rect x="4" y="22" width="20" height="7" rx="3.5" fill="none" stroke="url(#lm)" strokeWidth="1.6" />
    </svg>
  );
}

export function Glyph({ name, className = 'glyph' }: { name: Course['glyph']; className?: string }) {
  switch (name) {
    case 'chain':
      return (
        <svg className={className} viewBox="0 0 48 48" {...base}>
          <rect x="6" y="18" width="14" height="12" rx="3" />
          <rect x="28" y="18" width="14" height="12" rx="3" />
          <path d="M20 24h8" />
          <path d="M13 18v-6h22v6M13 30v6h22v-6" opacity=".45" />
        </svg>
      );
    case 'key':
      return (
        <svg className={className} viewBox="0 0 48 48" {...base}>
          <circle cx="16" cy="24" r="8" />
          <circle cx="16" cy="24" r="3" />
          <path d="M24 24h18M36 24v6M41 24v4" />
        </svg>
      );
    case 'cube':
      return (
        <svg className={className} viewBox="0 0 48 48" {...base}>
          <path d="M24 5 41 14v20L24 43 7 34V14z" />
          <path d="M7 14l17 9 17-9M24 23v20" />
        </svg>
      );
    case 'code':
      return (
        <svg className={className} viewBox="0 0 48 48" {...base}>
          <path d="M17 14 7 24l10 10M31 14l10 10-10 10M27 10l-6 28" />
        </svg>
      );
    case 'swap':
      return (
        <svg className={className} viewBox="0 0 48 48" {...base}>
          <circle cx="16" cy="16" r="9" />
          <circle cx="32" cy="32" r="9" />
          <path d="M30 8h8v8M18 40h-8v-8" />
        </svg>
      );
    case 'layers':
      return (
        <svg className={className} viewBox="0 0 48 48" {...base}>
          <path d="M24 6 42 15 24 24 6 15z" />
          <path d="M6 24l18 9 18-9M6 33l18 9 18-9" />
        </svg>
      );
    case 'shield':
      return (
        <svg className={className} viewBox="0 0 48 48" {...base}>
          <path d="M24 5 39 11v12c0 10-6.5 16.5-15 20-8.5-3.5-15-10-15-20V11z" />
          <path d="M17 24l5 5 9-10" />
        </svg>
      );
  }
}

export function KindIcon({ kind }: { kind: ResourceKind }) {
  const paths: Record<ResourceKind, React.ReactNode> = {
    video: <path d="M9 7l8 5-8 5z" />,
    channel: <><rect x="3" y="6" width="18" height="12" rx="3" /><path d="M10 9.5l4.5 2.5-4.5 2.5z" /></>,
    docs: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></>,
    paper: <><path d="M6 3h12v18H6z" /><path d="M9 8h6M9 12h6M9 16h4" /></>,
    book: <><path d="M5 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H5z" /><path d="M19 4h-6v16a2 2 0 0 1 2-2h4z" /></>,
    course: <><path d="M3 9l9-5 9 5-9 5z" /><path d="M7 11.5V16c3 2 7 2 10 0v-4.5" /></>,
    tool: <path d="M14.5 5.5a4 4 0 0 0-5 5L4 16l4 4 5.5-5.5a4 4 0 0 0 5-5L16 12l-4-4z" />,
    practice: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="1" /></>,
  };
  return (
    <svg viewBox="0 0 24 24" {...base} strokeWidth={1.5}>
      {paths[kind]}
    </svg>
  );
}

export function CheckIcon() {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 6.2 5 8.5l4.5-5" />
    </svg>
  );
}

export function StarIcon({ filled }: { filled?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
      <path d="M12 3.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 17l-5.4 3 1.2-6-4.5-4.2 6.1-.7z" />
    </svg>
  );
}

export function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

export function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="M4 8h16M4 16h16" />
    </svg>
  );
}

// Line-art illustrations for the landing page "how it works" section
export function StepIcon({ n }: { n: 1 | 2 | 3 }) {
  if (n === 1)
    return (
      <svg viewBox="0 0 72 72" {...base}>
        <path d="M36 6c2 14 16 28 30 30-14 2-28 16-30 30-2-14-16-28-30-30C20 34 34 20 36 6z" />
        <path d="M36 22c1 7 7 13 14 14-7 1-13 7-14 14-1-7-7-13-14-14 7-1 13-7 14-14z" opacity=".5" />
      </svg>
    );
  if (n === 2)
    return (
      <svg viewBox="0 0 72 72" {...base}>
        <circle cx="36" cy="36" r="10" />
        {[0, 45, 90, 135].map((a) => (
          <ellipse key={a} cx="36" cy="36" rx="28" ry="12" transform={`rotate(${a} 36 36)`} opacity=".7" />
        ))}
      </svg>
    );
  return (
    <svg viewBox="0 0 72 72" {...base}>
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <path key={a} d="M36 36c-4-8-4-18 0-28 4 10 4 20 0 28z" transform={`rotate(${a} 36 36)`} />
      ))}
      <circle cx="36" cy="36" r="4" />
    </svg>
  );
}
