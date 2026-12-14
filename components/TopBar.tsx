import Link from 'next/link';

type Props = {
  /** Small mono label on the left. */
  label?: string;
  /** Signed-in user, or null for public pages. */
  user?: { name: string; avatarUrl: string | null } | null;
  home?: string;
  /** Hide the sign-in button (e.g. on the login page itself). */
  hideAction?: boolean;
};

export default function TopBar({ label = 'Learn blockchain — from zero', user = null, home = '/', hideAction = false }: Props) {
  return (
    <header className="topbar">
      <span className="left label dim">{label}</span>
      <Link href={home} className="wordmark" aria-label="Blockpath home">Blockpath</Link>
      <div className="right">
        {user ? (
          <Link href="/profile" className="row" style={{ gap: 10 }} title="Profile">
            {user.avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="avatar" src={user.avatarUrl} alt="" referrerPolicy="no-referrer" />
            ) : (
              <span className="avatar">{(user.name || '?').charAt(0).toUpperCase()}</span>
            )}
          </Link>
        ) : hideAction ? null : (
          <Link href="/login" className="btn">Sign in</Link>
        )}
      </div>
    </header>
  );
}
