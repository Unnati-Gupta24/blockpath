import Link from 'next/link';
import { courses, totalLessons } from '@/lib/curriculum';

/** Big blue sign-off block with the giant wordmark, used at the bottom of every page. */
export default function Closer({ signedIn }: { signedIn: boolean }) {
  return (
    <>
      <div className="closer-wrap">
        <section className="closer">
          <div className="closer-panel">
            <span className="label">{courses.length} tracks · {totalLessons} lessons</span>
            <Link href={signedIn ? '/learn' : '/login'} className="btn">All tracks</Link>
          </div>
          <div className="closer-copy">
            <span className="label">Ready to start?</span>
            <h2>
              {signedIn
                ? 'Pick up where you left off. Your notes and progress are waiting.'
                : 'Whether you’ve never heard of a hash or you’re ready to audit, there’s a lesson for you.'}
            </h2>
            <div>
              <Link href={signedIn ? '/dashboard' : '/login'} className="btn btn-on-blue">
                {signedIn ? 'Open dashboard' : 'Sign in with Google'}
              </Link>
            </div>
          </div>
          <div className="giant" aria-hidden>Blockpath</div>
        </section>
      </div>
      <footer className="footer">
        <span className="label dim">© Blockpath — a free blockchain curriculum</span>
        <span className="label dim">Videos play from YouTube and belong to their creators</span>
      </footer>
    </>
  );
}
