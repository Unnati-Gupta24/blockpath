'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { courses, type LibraryItem, type ResourceKind } from '@/lib/curriculum';
import BookmarkButton from './BookmarkButton';
import { KindIcon } from './Icons';

const KINDS: { id: 'all' | ResourceKind; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'video', label: 'Videos' },
  { id: 'channel', label: 'Channels' },
  { id: 'docs', label: 'Docs' },
  { id: 'course', label: 'Courses' },
  { id: 'practice', label: 'Practice' },
  { id: 'tool', label: 'Tools' },
  { id: 'book', label: 'Books' },
  { id: 'paper', label: 'Papers' },
];

const host = (url: string) => {
  const u = new URL(url);
  const h = u.hostname.replace(/^www\./, '');
  return h === 'youtube.com' || h === 'github.com' ? `${h.split('.')[0]}${u.pathname.split('/').slice(0, 2).join('/')}` : h;
};

type Props = { userId: string; items: LibraryItem[]; initialSaved: string[]; savedOnly: boolean };

export default function ResourceLibrary({ userId, items, initialSaved, savedOnly }: Props) {
  const [saved, setSaved] = useState(() => new Set(initialSaved));
  const [kind, setKind] = useState<'all' | ResourceKind>('all');
  const [course, setCourse] = useState('all');
  const [onlySaved, setOnlySaved] = useState(savedOnly);
  const [q, setQ] = useState('');

  const list = useMemo(() => {
    const query = q.trim().toLowerCase();
    return items.filter((i) => {
      if (kind !== 'all' && i.kind !== kind) return false;
      if (course !== 'all' && i.courseSlug !== course) return false;
      if (onlySaved && !saved.has(i.id)) return false;
      if (!query) return true;
      return [i.title, i.note, i.courseTitle, i.lessonTitle].some((s) => s?.toLowerCase().includes(query));
    });
  }, [items, kind, course, onlySaved, saved, q]);

  return (
    <>
      <div className="filters">
        <input className="input" style={{ maxWidth: 240 }} placeholder="Search resources" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="seg">
          {KINDS.map((k) => (
            <button key={k.id} className={kind === k.id ? 'on' : ''} onClick={() => setKind(k.id)}>{k.label}</button>
          ))}
        </div>
        <select className="input" style={{ maxWidth: 230 }} value={course} onChange={(e) => setCourse(e.target.value)}>
          <option value="all">All tracks</option>
          {courses.map((c) => <option key={c.slug} value={c.slug}>{c.number} — {c.title}</option>)}
        </select>
        <button className={`btn ${onlySaved ? 'btn-blue' : ''}`} onClick={() => setOnlySaved((s) => !s)}>★ Saved ({saved.size})</button>
        <span className="label dim" style={{ marginLeft: 'auto' }}>{list.length} results</span>
      </div>

      {list.length === 0 ? (
        <div className="empty">{onlySaved ? 'Nothing saved yet. Tap the star on any resource.' : 'No resources match those filters.'}</div>
      ) : (
        <div className="lib">
          {list.map((i) => (
            <div key={i.id} className="lib-card">
              <div className="meta-row" style={{ marginBottom: 0 }}>
                <span className="label">{i.kind}</span>
                <span className="label dim">{i.courseSlug ? `Track ${courses.find((c) => c.slug === i.courseSlug)?.number}` : 'Extra'}</span>
              </div>
              <div style={{ position: 'relative' }}>
              <a href={i.url} target="_blank" rel="noreferrer" className="media hover-zoom" style={{ display: 'block' }}>
                {i.videoId ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`https://i.ytimg.com/vi/${i.videoId}/mqdefault.jpg`} alt="" loading="lazy" />
                ) : (
                  <span className={`kindtile k-${i.kind}`}>
                    <KindIcon kind={i.kind} />
                    <span className="dom">{host(i.url)}</span>
                  </span>
                )}
              </a>
              <div className="star-wrap">
                <BookmarkButton
                  userId={userId}
                  resourceId={i.id}
                  initial={saved.has(i.id)}
                  onChange={(on) =>
                    setSaved((s) => {
                      const n = new Set(s);
                      if (on) n.add(i.id);
                      else n.delete(i.id);
                      return n;
                    })
                  }
                />
              </div>
              </div>
              <a className="title" href={i.url} target="_blank" rel="noreferrer">{i.title} ↗</a>
              {i.note && <span className="t-sm dim">{i.note}</span>}
              {i.courseSlug && i.lessonTitle && (
                <Link className="label dim" href={`/learn/${i.courseSlug}`} style={{ textDecoration: 'underline', textUnderlineOffset: 3 }}>
                  {i.lessonTitle}
                </Link>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
}
