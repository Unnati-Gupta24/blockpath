import Link from 'next/link';
import { courses, totalLessons } from '@/lib/curriculum';
import { courseProgress, getBookmarkIds, getCompleted, getNotes, getProfile, requireUser } from '@/lib/data';

export const metadata = { title: 'Profile' };

export default async function ProfilePage() {
  const { supabase, user } = await requireUser();
  const [profile, completed, notes, bookmarks] = await Promise.all([
    getProfile(supabase, user.id),
    getCompleted(supabase),
    getNotes(supabase),
    getBookmarkIds(supabase),
  ]);
  const meta = user.user_metadata ?? {};
  const name = profile?.full_name || meta.full_name || meta.name || 'Learner';
  const avatar = profile?.avatar_url || meta.avatar_url || meta.picture;
  const joined = new Date(profile?.created_at ?? user.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  const finishedTracks = courses.filter((c) => courseProgress(c, completed).pct === 100).length;
  const words = notes.reduce((n, x) => n + (x.content.trim() ? x.content.trim().split(/\s+/).length : 0), 0);

  const stats = [
    { k: 'Lessons', v: completed.size, of: totalLessons },
    { k: 'Tracks finished', v: finishedTracks, of: courses.length },
    { k: 'Notes', v: notes.length, sub: `${words.toLocaleString()} words` },
    { k: 'Saved', v: bookmarks.length },
  ];

  return (
    <main className="page">
      <div className="wrap stack-lg">
        <header className="page-head" style={{ marginBottom: 0 }}>
          <span className="label dim">( Profile )</span>
          <div className="between wrap-row" style={{ alignItems: 'end', gap: 24 }}>
            <div className="row" style={{ gap: 22, alignItems: 'end' }}>
              {avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="avatar avatar-lg" src={avatar} alt="" referrerPolicy="no-referrer" />
              ) : (
                <span className="avatar avatar-lg">{name.charAt(0).toUpperCase()}</span>
              )}
              <div style={{ display: 'grid', gap: 8 }}>
                <h1 className="t-xl">{name}</h1>
                <span className="label dim">{user.email} — Google — since {joined}</span>
              </div>
            </div>
            <form action="/auth/signout" method="post">
              <button className="btn btn-lg" type="submit">Sign out</button>
            </form>
          </div>
        </header>

        <section className="grid cols-4">
          {stats.map((s) => (
            <div key={s.k} className="panel" style={{ display: 'grid', gap: 26, minHeight: 180, alignContent: 'space-between' }}>
              <span className="label dim">{s.k}</span>
              <div style={{ display: 'grid', gap: 6 }}>
                <span className="statnum">
                  {s.v}
                  {s.of !== undefined && <span className="dim" style={{ fontSize: 28 }}> / {s.of}</span>}
                </span>
                {s.sub && <span className="label dim">{s.sub}</span>}
              </div>
            </div>
          ))}
        </section>

        <section className="grid cols-2" style={{ gap: 40 }}>
          <div style={{ display: 'grid', gap: 18, alignContent: 'start' }}>
            <span className="label dim">Your data</span>
            <p className="t-lg" style={{ margin: 0 }}>
              Notes, progress and bookmarks live in a Postgres database with row-level security. Only your account can
              read or change them.
            </p>
          </div>
          <div className="lines" style={{ alignSelf: 'end' }}>
            <Link href="/notes" className="line" style={{ gridTemplateColumns: '1fr auto' }}>
              <span className="t-md">Open notebook</span><span className="label dim">→</span>
            </Link>
            <Link href="/library?saved=1" className="line" style={{ gridTemplateColumns: '1fr auto' }}>
              <span className="t-md">Saved resources</span><span className="label dim">→</span>
            </Link>
            <Link href="/learn" className="line" style={{ gridTemplateColumns: '1fr auto' }}>
              <span className="t-md">All tracks</span><span className="label dim">→</span>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
