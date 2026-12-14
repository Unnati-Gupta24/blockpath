import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getLesson, progressKey } from '@/lib/curriculum';
import { getBookmarkIds, requireUser, type Note } from '@/lib/data';
import { KindIcon } from '@/components/Icons';
import VideoPlayer from '@/components/VideoPlayer';
import LessonNotepad from '@/components/LessonNotepad';
import CompleteButton from '@/components/CompleteButton';
import BookmarkButton from '@/components/BookmarkButton';

type Props = { params: Promise<{ course: string; lesson: string }> };

export async function generateMetadata({ params }: Props) {
  const { course, lesson } = await params;
  return { title: getLesson(course, lesson)?.lesson.title ?? 'Lesson' };
}

const host = (url: string) => new URL(url).hostname.replace(/^www\./, '');

export default async function LessonPage({ params }: Props) {
  const { course: courseSlug, lesson: lessonSlug } = await params;
  const found = getLesson(courseSlug, lessonSlug);
  if (!found) notFound();
  const { course, lesson, index, prev, next } = found;

  const { supabase, user } = await requireUser();
  const [{ data: progressRow }, { data: noteRow }, bookmarks] = await Promise.all([
    supabase.from('lesson_progress').select('completed_at').eq('course_slug', course.slug).eq('lesson_slug', lesson.slug).maybeSingle(),
    supabase.from('notes').select('*').eq('course_slug', course.slug).eq('lesson_slug', lesson.slug).maybeSingle(),
    getBookmarkIds(supabase),
  ]);
  const saved = new Set(bookmarks);
  const note = (noteRow as Note | null) ?? null;

  return (
    <main className="page" style={{ paddingTop: 96 }}>
      <div className="wrap">
        {/* label row, like a featured-work header */}
        <div className="feature-head" style={{ marginBottom: 12 }}>
          <nav className="crumbs label dim">
            <Link href="/learn">Learn</Link><span>/</span>
            <Link href={`/learn/${course.slug}`}>Track {course.number}</Link>
          </nav>
          <p className="center t-sm" style={{ margin: 0 }}>
            {course.title} <span className="dim">— {course.tagline}</span>
          </p>
          <span className="end label dim">{index + 1}/{course.lessons.length}</span>
        </div>

        <div className="lesson">
          {/* ---------- main ---------- */}
          <div style={{ display: 'grid', gap: 72, minWidth: 0 }}>
            <div>
              {lesson.videos.length > 0 ? (
                <VideoPlayer videos={lesson.videos} />
              ) : (
                <div className="player-empty">
                  <span className="label">Reading & practice lesson</span>
                  <span className="t-lg" style={{ maxWidth: 420, position: 'relative', zIndex: 1 }}>
                    Work through the resources below and write what you learn in the notepad.
                  </span>
                  <div className="giant" aria-hidden>Read</div>
                </div>
              )}
            </div>

            <header style={{ display: 'grid', gap: 22 }}>
              <span className="label dim">( Lesson {String(index + 1).padStart(2, '0')} )</span>
              <h1 className="t-xl">{lesson.title}</h1>
              <p className="t-body dim-2" style={{ margin: 0, maxWidth: 640 }}>{lesson.summary}</p>
            </header>

            <section>
              <div className="between" style={{ marginBottom: 14 }}>
                <span className="label dim">Key takeaways</span>
                <span className="label dim">{lesson.takeaways.length}</span>
              </div>
              <ul className="takeaways">
                {lesson.takeaways.map((t, i) => (
                  <li key={t}><span>{String(i + 1).padStart(2, '0')}</span>{t}</li>
                ))}
              </ul>
            </section>

            {lesson.practice && (
              <section className="panel" style={{ background: 'var(--blue)', display: 'grid', gap: 14 }}>
                <span className="label">Try it yourself</span>
                <p className="t-md" style={{ margin: 0 }}>{lesson.practice}</p>
              </section>
            )}

            {(lesson.links.length > 0 || lesson.videos.length > 0) && (
              <section>
                <div className="between" style={{ marginBottom: 14 }}>
                  <span className="label dim">Resources</span>
                  <span className="label dim">{lesson.links.length + lesson.videos.length}</span>
                </div>
                <div>
                  {lesson.videos.map((v) => (
                    <div key={v.id} className="res">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="thumb" src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`} alt="" loading="lazy" />
                      <div style={{ display: 'grid', gap: 4, minWidth: 0 }}>
                        <a className="title" href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noreferrer">{v.title} ↗</a>
                        <span className="label dim">Video — {v.creator}</span>
                      </div>
                      <BookmarkButton resourceId={`yt:${v.id}`} initial={saved.has(`yt:${v.id}`)} userId={user.id} />
                    </div>
                  ))}
                  {lesson.links.map((r) => (
                    <div key={r.url} className="res">
                      <span className="thumb"><KindIcon kind={r.kind} /></span>
                      <div style={{ display: 'grid', gap: 4, minWidth: 0 }}>
                        <a className="title" href={r.url} target="_blank" rel="noreferrer">{r.title} ↗</a>
                        <span className="label dim">{r.kind} — {r.note ?? host(r.url)}</span>
                      </div>
                      <BookmarkButton resourceId={r.url} initial={saved.has(r.url)} userId={user.id} />
                    </div>
                  ))}
                </div>
              </section>
            )}

            <nav className="lesson-nav">
              {prev ? (
                <Link href={`/learn/${course.slug}/${prev.slug}`}>
                  <span className="label dim">← Previous</span>
                  <span className="t-md">{prev.title}</span>
                </Link>
              ) : <span />}
              {next ? (
                <Link href={`/learn/${course.slug}/${next.slug}`} className="next">
                  <span className="label dim">Next →</span>
                  <span className="t-md">{next.title}</span>
                </Link>
              ) : (
                <Link href="/learn" className="next">
                  <span className="label dim">Track complete →</span>
                  <span className="t-md">Back to all tracks</span>
                </Link>
              )}
            </nav>
          </div>

          {/* ---------- side ---------- */}
          <aside className="lesson-side">
            <CompleteButton
              userId={user.id}
              courseSlug={course.slug}
              lessonSlug={lesson.slug}
              initialDone={Boolean(progressRow)}
              nextHref={next ? `/learn/${course.slug}/${next.slug}` : null}
            />
            <LessonNotepad
              key={progressKey(course.slug, lesson.slug)}
              userId={user.id}
              courseSlug={course.slug}
              lessonSlug={lesson.slug}
              lessonTitle={lesson.title}
              initialNote={note ? { id: note.id, content: note.content, updatedAt: note.updated_at } : null}
            />
          </aside>
        </div>
      </div>
    </main>
  );
}
