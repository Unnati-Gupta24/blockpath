import Link from 'next/link';
import TopBar from '@/components/TopBar';
import GoogleButton from './GoogleButton';
import { isSupabaseConfigured } from '@/lib/supabase/env';
import { courses, totalLessons } from '@/lib/curriculum';

export const metadata = { title: 'Sign in' };

type Props = { searchParams: Promise<{ next?: string; error?: string }> };

export default async function LoginPage({ searchParams }: Props) {
  const { next, error } = await searchParams;
  const safeNext = next && next.startsWith('/') && !next.startsWith('//') ? next : '/dashboard';

  return (
    <>
      <TopBar label="Sign in" hideAction />
      <main className="auth">
        <div className="auth-left">
          <div className="auth-box">
            <span className="label dim">( Account )</span>
            <h1 className="t-xl">Sign in to start learning.</h1>
            <p className="t-body dim" style={{ margin: 0 }}>
              One click with Google. Your notes, progress and saved resources are private to your account.
            </p>

            {error && (
              <div className="notice notice-err">
                Sign-in didn’t complete. Try again — if it keeps happening, check the redirect URLs in your Supabase Auth
                settings.
              </div>
            )}
            {!isSupabaseConfigured && (
              <div className="notice notice-warn">
                Supabase isn’t connected yet. Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and{' '}
                <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code> to your environment (see README), then redeploy.
              </div>
            )}

            <GoogleButton next={safeNext} disabled={!isSupabaseConfigured} />

            <div className="between hairline" style={{ paddingTop: 14 }}>
              <span className="label dim">Name, email & photo only</span>
              <Link href="/" className="label dim" style={{ textDecoration: 'underline', textUnderlineOffset: 3 }}>Back home</Link>
            </div>
          </div>
        </div>
        <aside className="auth-right" aria-hidden>
          <div className="giant">Start<br />here</div>
          <div className="between" style={{ position: 'relative' }}>
            <span className="label">{courses.length} tracks</span>
            <span className="label">{totalLessons} lessons</span>
            <span className="label">Free</span>
          </div>
        </aside>
      </main>
    </>
  );
}
