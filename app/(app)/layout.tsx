import TopBar from '@/components/TopBar';
import Dock from '@/components/Dock';
import { APP_LINKS } from '@/lib/nav';
import { getProfile, requireUser } from '@/lib/data';

// Every page in this folder needs the signed-in user, so never cache them.
export const dynamic = 'force-dynamic';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { supabase, user } = await requireUser();
  const profile = await getProfile(supabase, user.id);
  const meta = user.user_metadata ?? {};
  const name = profile?.full_name || meta.full_name || meta.name || user.email || 'Learner';
  const avatar = profile?.avatar_url || meta.avatar_url || meta.picture || null;

  return (
    <>
      <TopBar user={{ name, avatarUrl: avatar }} home="/dashboard" label={`Signed in — ${name.split(' ')[0]}`} />
      {children}
      <footer className="footer" style={{ background: 'transparent' }}>
        <span className="label dim">© Blockpath — a free blockchain curriculum</span>
        <span className="label dim">Videos play from YouTube and belong to their creators</span>
      </footer>
      <Dock links={APP_LINKS} />
    </>
  );
}
