import Link from 'next/link';
import TopBar from '@/components/TopBar';
import Dock from '@/components/Dock';
import { PUBLIC_LINKS } from '@/lib/nav';
import Closer from '@/components/Closer';
import FeaturedTrack from '@/components/FeaturedTrack';
import { Glyph } from '@/components/Icons';
import { courses, totalLessons } from '@/lib/curriculum';
import { isSupabaseConfigured } from '@/lib/supabase/env';
import { createClient } from '@/lib/supabase/server';

const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

// Four lessons to float around the "about" copy.
const FLOATS = [
  { course: 'foundations', lesson: 'how-bitcoin-works' },
  { course: 'ethereum', lesson: 'ethereum-in-30-minutes' },
  { course: 'cryptography', lesson: 'key-pairs' },
  { course: 'scaling', lesson: 'zero-knowledge' },
]
  .map(({ course, lesson }) => {
    const c = courses.find((x) => x.slug === course);
    const l = c?.lessons.find((x) => x.slug === lesson);
    return c && l && l.videos[0] ? { c, l, v: l.videos[0] } : null;
  })
  .filter(Boolean) as { c: (typeof courses)[number]; l: (typeof courses)[number]['lessons'][number]; v: { id: string; title: string; creator: string } }[];

const SOURCES = ['3Blue1Brown', 'Finematics', 'Cyfrin Updraft', 'ethereum.org', 'OpenZeppelin', 'ETH.BUILD'];

export default async function Home() {
  let signedIn = false;
  let user: { name: string; avatarUrl: string | null } | null = null;
  if (isSupabaseConfigured) {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    if (data.user) {
      signedIn = true;
      const m = data.user.user_metadata ?? {};
      user = { name: m.full_name || m.name || data.user.email || 'You', avatarUrl: m.avatar_url || m.picture || null };
    }
  }
  const videoCount = courses.reduce((n, c) => n + c.lessons.reduce((m, l) => m + l.videos.length, 0), 0);
  const cta = signedIn ? '/dashboard' : '/login';
  const dockLinks = signedIn ? [...PUBLIC_LINKS.slice(0, 3), { href: '/dashboard', label: 'Dashboard' }] : PUBLIC_LINKS;

  return (
    <>
      <TopBar user={user} />

      {/* ---------- hero ---------- */}
      <section className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <div className="hero-title">
              <span className="label dim">( A free curriculum, 0 → on-chain )</span>
              <h1 className="t-hero" style={{ marginTop: 28 }}>
                Learn blockchain from first principles.
              </h1>
              <p className="hero-sub t-body">
                The best free videos, docs and practice on the internet, put in order. A notepad sits beside every lesson
                and your progress follows you everywhere.
              </p>
              <div className="hero-actions">
                <Link href={cta} className="btn btn-white btn-lg">{signedIn ? 'Continue learning' : 'Start learning'}</Link>
                <a href="#tracks" className="btn btn-lg">See the tracks</a>
              </div>
            </div>
          </div>
          <div className="stats">
            <div><span className="label dim">Tracks</span><b>{String(courses.length).padStart(2, '0')}</b></div>
            <div><span className="label dim">Lessons</span><b>{totalLessons}</b></div>
            <div><span className="label dim">Curated videos</span><b>{videoCount}</b></div>
            <div><span className="label dim">Cost</span><b className="blue">FREE</b></div>
          </div>
        </div>
      </section>

      {/* ---------- featured track ---------- */}
      <FeaturedTrack
        signedIn={signedIn}
        courses={courses.map(({ slug, number, title, tagline, glyph, lessons }) => ({ slug, number, title, tagline, glyph, lessons }))}
      />

      {/* ---------- about ---------- */}
      <section className="section" id="about" style={{ paddingTop: 100 }}>
        <div className="wrap about">
          {FLOATS.map(({ c, l, v }, k) => (
            <Link key={v.id} href={signedIn ? `/learn/${c.slug}/${l.slug}` : '/login'} className={`float float-${k + 1}`}>
              <div className="media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={thumb(v.id)} alt="" loading="lazy" />
              </div>
              <div className="t-sm">{l.title}</div>
              <div className="t-sm dim">{v.creator}</div>
            </Link>
          ))}
          <div className="about-copy">
            <span className="label">What this is</span>
            <p>
              Learning blockchain usually means forty open tabs and no idea what to watch next. Blockpath is one ordered
              path, from “what is a hash?” to auditing real smart contracts.
            </p>
            <p>
              Every lesson pairs the clearest video we could find with the docs and tools that go with it. You write
              notes as you watch, tick lessons off, and save anything worth keeping — all synced to your account.
            </p>
            <div>
              <a href="#tracks" className="btn">See the curriculum</a>
            </div>
          </div>
        </div>
        <div className="wrap">
          <div className="logos" style={{ marginTop: 140 }}>
            {SOURCES.map((s) => <div key={s} className="logo-tile">{s}</div>)}
          </div>
          <div className="between" style={{ marginTop: 12 }}>
            <span className="label dim">Curated from</span>
            <span className="label dim">Free & open sources</span>
          </div>
        </div>
      </section>

      {/* ---------- tracks ---------- */}
      <section className="section band" id="tracks">
        <div className="wrap">
          <div className="feature-head" style={{ marginBottom: 40 }}>
            <span className="label dim">The curriculum</span>
            <h2 className="center t-lg">Seven tracks, in order</h2>
            <span className="end label dim">01 — {String(courses.length).padStart(2, '0')}</span>
          </div>
          <div className="rail">
            {courses.map((c) => {
              const first = c.lessons.find((l) => l.videos.length)?.videos[0];
              return (
                <Link key={c.slug} href={signedIn ? `/learn/${c.slug}` : '/login'} className="rail-card">
                  <div className="meta-row" style={{ marginBottom: 0 }}>
                    <span className="label">Track {c.number}</span>
                    <span className="label dim">{c.lessons.length} lessons</span>
                  </div>
                  <div className="media ratio-4x5">
                    {first ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={thumb(first.id)} alt="" style={{ filter: 'grayscale(1) contrast(1.05)' }} />
                    ) : null}
                    <div style={{ position: 'absolute', left: 12, bottom: 12 }}>
                      <div className="tile-glyph" style={{ width: 44, height: 44, borderRadius: 4 }}>
                        <Glyph name={c.glyph} className="" />
                      </div>
                    </div>
                  </div>
                  <div className="t-md">{c.title}</div>
                  <div className="t-sm dim">{c.tagline}</div>
                  <div><span className="tag">{c.level}</span></div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- method ---------- */}
      <section className="section" id="method">
        <div className="wrap">
          <div className="feature-head" style={{ marginBottom: 56 }}>
            <span className="label dim">How it works</span>
            <h2 className="center t-lg">Watch. Write. Track.</h2>
            <span />
          </div>
          <div className="method">
            {[
              ['01', 'Watch', 'Each lesson embeds the single best video on the topic, with the docs, tools and practice that go with it.'],
              ['02', 'Write', 'A notepad sits beside every video and autosaves to your account. Free-form notes live in your notebook.'],
              ['03', 'Track', 'Tick lessons off, star resources, and pick up exactly where you left off on any device.'],
            ].map(([n, t, d]) => (
              <div key={n}>
                <span className="num">{n}</span>
                <h3 className="t-lg">{t}</h3>
                <p className="t-body dim" style={{ margin: 0, maxWidth: 360 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Closer signedIn={signedIn} />
      <Dock links={dockLinks} />
    </>
  );
}
