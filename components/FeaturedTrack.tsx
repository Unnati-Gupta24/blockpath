'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { Course } from '@/lib/curriculum';
import { Glyph } from './Icons';

// Deterministic pseudo-hashes so server and client render the same markup.
function hashes(seed: number, n: number) {
  let x = seed;
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    let h = '0x';
    for (let j = 0; j < 16; j++) {
      x = (Math.imul(x, 1664525) + 1013904223) >>> 0;
      h += (x >>> 28).toString(16);
    }
    out.push(h);
  }
  return out;
}
const ROWS = Array.from({ length: 14 }, (_, r) => hashes(r * 7919 + 13, 10));

type Props = { courses: Pick<Course, 'slug' | 'number' | 'title' | 'tagline' | 'glyph' | 'lessons'>[]; signedIn: boolean };

export default function FeaturedTrack({ courses, signedIn }: Props) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const c = courses[i];

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % courses.length), 5000);
    return () => clearInterval(t);
  }, [paused, courses.length]);

  return (
    <section className="wrap" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="feature-head">
        <span className="label dim">Featured track</span>
        <p className="center t-sm" style={{ margin: 0 }}>
          <span>{c.title}</span> <span className="dim">{c.tagline}</span>
        </p>
        <span className="end label dim">{i + 1}/{courses.length}</span>
      </div>
      <Link href={signedIn ? `/learn/${c.slug}` : '/login'} className="media ratio-wide" style={{ display: 'block' }} aria-label={`Open ${c.title}`}>
        <div className="hashfield" aria-hidden>
          {ROWS.map((row, r) => (
            <div key={r} className="hashrow">
              {[...row, ...row].map((h, k) => <span key={k}>{h}</span>)}
            </div>
          ))}
        </div>
        <div className="feature-center">
          <div className="feature-badge" key={c.slug}>
            <Glyph name={c.glyph} className="" />
          </div>
        </div>
        <div className="feature-foot">
          <span className="label">Track {c.number} — {c.lessons.length} lessons</span>
          <span className="btn btn-white">Open track</span>
        </div>
      </Link>
      <div className="between" style={{ marginTop: 14 }}>
        <div className="dots">
          {courses.map((x, k) => (
            <button key={x.slug} className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={`Show ${x.title}`} />
          ))}
        </div>
        <div className="row" style={{ gap: 4 }}>
          <button className="btn" onClick={() => setI((i - 1 + courses.length) % courses.length)} aria-label="Previous">←</button>
          <button className="btn" onClick={() => setI((i + 1) % courses.length)} aria-label="Next">→</button>
        </div>
      </div>
    </section>
  );
}
