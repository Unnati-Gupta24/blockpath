'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import type { DockLink } from '@/lib/nav';

export default function Dock({ links }: { links: DockLink[] }) {
  const pathname = usePathname();
  return (
    <nav className="dock" aria-label="Main">
      {links.map((l) => {
        const on = !l.href.includes('#') && (pathname === l.href || pathname.startsWith(`${l.href}/`));
        return (
          <Link key={l.href} href={l.href} className={on ? 'on' : ''}>
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
