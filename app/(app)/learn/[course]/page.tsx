import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCourse, progressKey } from '@/lib/curriculum';
import { courseProgress, getCompleted, requireUser } from '@/lib/data';
import { CheckIcon, Glyph } from '@/components/Icons';

type Props = { params: Promise<{ course: string }> };

export async function generateMetadata({ params }: Props) {
  const { course } = await params;
  return { title: getCourse(course)?.title ?? 'Course' };
}

export default async function CoursePage({ params }: Props) {
  const { course: slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  const { supabase } = await requireUser();
  const completed = await getCompleted(supabase);
  const p = courseProgress(course, completed);
  const firstOpen = course.lessons.find((l) => !completed.has(progressKey(course.slug, l.slug))) ?? course.lessons[0];
  const cover = course.lessons.find((l) => l.videos.length)?.videos[0];

  return (
    <main className="page">
      <div className="wrap">
        <nav className="crumbs label dim" style={{ marginBottom: 40 }}>
          <Link href="/learn">Learn</Link><span>/</span><span>Track {course.number}</span>
        </nav>

        <section className="grid cols-2" style={{ gap: 40, alignItems: 'end', marginBottom: 80 }}>
          <div style={{ display: 'grid', gap: 22 }}>
            <div className="row"><span className="tag tag-blue">Track {course.number}</span><span className="tag">{course.level}</span></div>
            <h1 className="t-xl">{course.title}</h1>
            <p className="t-body dim" style={{ margin: 0, maxWidth: 520 }}>{course.description}</p>
            <div style={{ display: 'grid', gap: 10, maxWidth: 420 }}>
              <div className="between"><span className="label dim">Progress</span><span className="label">{p.done}/{p.total}</span></div>
              <div className="bar"><span style={{ width: `${p.pct}%` }} /></div>
            </div>
            <div>
              <Link href={`/learn/${course.slug}/${firstOpen.slug}`} className="btn btn-white btn-lg">
                {p.done === 0 ? 'Start track' : p.done === p.total ? 'Review track' : 'Continue track'}
              </Link>
            </div>
          </div>
          <div className="media ratio-16x9">
            {cover && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`https://i.ytimg.com/vi/${cover.id}/hqdefault.jpg`} alt="" />
            )}
            <div style={{ position: 'absolute', left: 14, bottom: 14 }}>
              <div className="tile-glyph" style={{ width: 56, height: 56, borderRadius: 4 }}><Glyph name={course.glyph} className="" /></div>
            </div>
          </div>
        </section>

        <div className="between" style={{ marginBottom: 16 }}>
          <span className="label dim">Lessons</span>
          <span className="label dim">{course.lessons.length} total</span>
        </div>
        <div className="lines">
          {course.lessons.map((l, i) => {
            const isDone = completed.has(progressKey(course.slug, l.slug));
            return (
              <Link key={l.slug} href={`/learn/${course.slug}/${l.slug}`} className="line">
                <span className="row" style={{ gap: 12 }}>
                  <span className={`check ${isDone ? 'on' : ''}`}>{isDone && <CheckIcon />}</span>
                  <span className="idx">{String(i + 1).padStart(2, '0')}</span>
                </span>
                <div style={{ display: 'grid', gap: 4, minWidth: 0 }}>
                  <span className="t-md">{l.title}</span>
                  <span className="t-sm dim" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{l.summary}</span>
                </div>
                <span className="label dim">{l.videos.length ? `${l.videos.length} video${l.videos.length > 1 ? 's' : ''}` : 'Reading'}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
