export type DockLink = { href: string; label: string };

export const APP_LINKS: DockLink[] = [
  { href: '/dashboard', label: 'Home' },
  { href: '/learn', label: 'Learn' },
  { href: '/notes', label: 'Notes' },
  { href: '/library', label: 'Library' },
  { href: '/profile', label: 'Profile' },
];

export const PUBLIC_LINKS: DockLink[] = [
  { href: '/#tracks', label: 'Tracks' },
  { href: '/#about', label: 'About' },
  { href: '/#method', label: 'Method' },
  { href: '/login', label: 'Sign in' },
];
