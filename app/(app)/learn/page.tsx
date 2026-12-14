import Link from 'next/link';
import { courses } from '@/lib/curriculum';
import { courseProgress, getCompleted, requireUser } from '@/lib/data';
import { Glyph } from '@/components/Icons';

export const metadata = { title: 'Learn' };

export default async function LearnPage() {
  const { supabase } = await requireUser();
  const completed = await getCompleted(supabase);

  return (
    <main className="page">
      <div className="wrap">
        <header className="page-head center">
          <span className="label dim">( Curriculum )</span>
          <h1 className="t-xl" style={{ maxWidth: 760 }}>Seven tracks, from first block to first audit.</h1>
          <p className="t-body dim" style={{ margin: 0, maxWidth: 520 }}>Start at 01 if you’re new. Already write code? Jump to 04.</p>
        </header>

        <div className="grid cols-3" style={{ rowGap: 48 }}>
          {courses.map((c) => {
            const p = courseProgress(c, completed);
            const first = c.lessons.find((l) => l.videos.length)?.videos[0];
            return (
              <Link key={c.slug} href={`/learn/${c.slug}`} className="rail-card">
                <div className="meta-row" style={{ marginBottom: 0 }}>
                  <span className="label">Track {c.number}</span>
                  <span className="label dim">{p.done}/{p.total} done</span>
                </div>
                <div className="media" style={{ aspectRatio: '16 / 11' }}>
                  {first && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={`https://i.ytimg.com/vi/${first.id}/hqdefault.jpg`} alt="" loading="lazy" style={{ filter: p.done ? 'none' : 'grayscale(1)' }} />
                  )}
                  <div style={{ position: 'absolute', left: 12, bottom: 12 }}>
                    <div className="tile-glyph" style={{ width: 44, height: 44, borderRadius: 4 }}><Glyph name={c.glyph} className="" /></div>
                  </div>
                  {p.pct === 100 && <span className="tag ok" style={{ position: 'absolute', top: 12, right: 12 }}>Complete</span>}
                </div>
                <div className="bar"><span style={{ width: `${p.pct}%` }} /></div>
                <div className="t-md">{c.title}</div>
                <div className="t-sm dim">{c.description}</div>
                <div className="row"><span className="tag">{c.level}</span><span className="tag">{c.lessons.length} lessons</span></div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
