import Link from 'next/link';
import { courses, totalLessons } from '@/lib/curriculum';
import { courseProgress, getBookmarkIds, getCompleted, getNotes, getProfile, nextLesson, requireUser } from '@/lib/data';
import { Glyph } from '@/components/Icons';

export const metadata = { title: 'Dashboard' };

function shortDate(iso: string) {
  const d = new Date(iso);
  return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export default async function Dashboard() {
  const { supabase, user } = await requireUser();
  const [profile, completed, notes, bookmarks, { count: notesCount }] = await Promise.all([
    getProfile(supabase, user.id),
    getCompleted(supabase),
    getNotes(supabase, 4),
    getBookmarkIds(supabase),
    supabase.from('notes').select('id', { count: 'exact', head: true }),
  ]);
  const firstName = (profile?.full_name || user.user_metadata?.full_name || 'there').split(' ')[0];
  const done = completed.size;
  const pct = Math.round((done / totalLessons) * 100);
  const up = nextLesson(completed);
  const upVideo = up?.lesson.videos[0];

  return (
    <main className="page">
      <div className="wrap stack-lg">
        <header className="page-head" style={{ marginBottom: 0 }}>
          <span className="label dim">( Dashboard )</span>
          <div className="between wrap-row" style={{ alignItems: 'end' }}>
            <h1 className="t-xl">Welcome back, {firstName}.</h1>
            <Link href="/notes?new=1" className="btn">+ New note</Link>
          </div>
        </header>

        {/* ---------- overview ---------- */}
        <section className="grid cols-2">
          <div className="panel" style={{ display: 'grid', alignContent: 'space-between', gap: 40, minHeight: 360 }}>
            <div className="between">
              <span className="label dim">Overall progress</span>
              <span className="label dim">{done}/{totalLessons} lessons</span>
            </div>
            <div style={{ display: 'grid', gap: 20 }}>
              <div className="bignum">{String(pct).padStart(2, '0')}<span className="dim">%</span></div>
              <div className="bar"><span style={{ width: `${pct}%` }} /></div>
            </div>
            <div className="mini-stats">
              <div style={{ display: 'grid', gap: 6 }}>
                <span className="label dim">Tracks done</span>
                <span className="statnum" style={{ fontSize: 40 }}>{courses.filter((c) => courseProgress(c, completed).pct === 100).length}</span>
              </div>
              <div style={{ display: 'grid', gap: 6 }}>
                <span className="label dim">Notes</span>
                <span className="statnum" style={{ fontSize: 40 }}>{notesCount ?? notes.length}</span>
              </div>
              <div style={{ display: 'grid', gap: 6 }}>
                <span className="label dim">Saved</span>
                <span className="statnum" style={{ fontSize: 40 }}>{bookmarks.length}</span>
              </div>
            </div>
          </div>

          {up ? (
            <Link href={`/learn/${up.course.slug}/${up.lesson.slug}`} className="panel" style={{ display: 'grid', gap: 16, alignContent: 'start' }}>
              <div className="between">
                <span className="label">{done === 0 ? 'Start here' : 'Up next'}</span>
                <span className="label dim">Track {up.course.number}</span>
              </div>
              <div className="media ratio-16x9">
                {upVideo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`https://i.ytimg.com/vi/${upVideo.id}/hqdefault.jpg`} alt="" />
                ) : (
                  <div className="tile-glyph" style={{ position: 'absolute', inset: 0 }}><Glyph name={up.course.glyph} className="" /></div>
                )}
              </div>
              <div className="between" style={{ alignItems: 'end' }}>
                <div style={{ display: 'grid', gap: 4 }}>
                  <span className="t-md">{up.lesson.title}</span>
                  <span className="t-sm dim">{up.course.title}</span>
                </div>
                <span className="btn btn-white">{done === 0 ? 'Start' : 'Continue'}</span>
              </div>
            </Link>
          ) : (
            <div className="panel" style={{ display: 'grid', placeItems: 'center', textAlign: 'center' }}>
              <div style={{ display: 'grid', gap: 12 }}>
                <span className="label">Complete</span>
                <span className="t-lg">You finished every lesson.</span>
              </div>
            </div>
          )}
        </section>

        {/* ---------- tracks ---------- */}
        <section>
          <div className="between" style={{ marginBottom: 20 }}>
            <span className="label dim">Your tracks</span>
            <Link href="/learn" className="label dim">All tracks →</Link>
          </div>
          <div className="lines">
            {courses.map((c) => {
              const p = courseProgress(c, completed);
              return (
                <Link key={c.slug} href={`/learn/${c.slug}`} className="line">
                  <span className="idx">{c.number}</span>
                  <div style={{ display: 'grid', gap: 4, minWidth: 0 }}>
                    <span className="t-md">{c.title}</span>
                    <span className="t-sm dim">{c.tagline}</span>
                  </div>
                  <div className="line-prog">
                    <span className="label dim">{p.done}/{p.total}{p.pct === 100 ? ' — done' : ''}</span>
                    <div className="bar" style={{ width: '100%' }}><span style={{ width: `${p.pct}%` }} /></div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ---------- notes ---------- */}
        <section>
          <div className="between" style={{ marginBottom: 20 }}>
            <span className="label dim">Recent notes</span>
            <Link href="/notes" className="label dim">Notebook →</Link>
          </div>
          {notes.length === 0 ? (
            <div className="empty">No notes yet. Open any lesson and start typing in the notepad beside the video.</div>
          ) : (
            <div className="grid cols-4">
              {notes.map((n) => (
                <Link key={n.id} href={`/notes?id=${n.id}`} className="panel" style={{ display: 'grid', gap: 14, alignContent: 'start', minHeight: 200 }}>
                  <div className="between">
                    <span className="label dim">{n.lesson_slug ? 'Lesson note' : 'Note'}</span>
                    <span className="label dim">{shortDate(n.updated_at)}</span>
                  </div>
                  <span className="t-md" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{n.title || 'Untitled'}</span>
                  <span className="t-sm dim" style={{ display: '-webkit-box', WebkitLineClamp: 4, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {n.content || 'Empty note'}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
