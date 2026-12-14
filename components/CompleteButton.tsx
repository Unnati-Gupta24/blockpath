'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { CheckIcon } from './Icons';

type Props = { userId: string; courseSlug: string; lessonSlug: string; initialDone: boolean; nextHref: string | null };

export default function CompleteButton({ userId, courseSlug, lessonSlug, initialDone, nextHref }: Props) {
  const [done, setDone] = useState(initialDone);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function toggle() {
    setBusy(true);
    setError(null);
    const supabase = createClient();
    const { error } = done
      ? await supabase.from('lesson_progress').delete().match({ user_id: userId, course_slug: courseSlug, lesson_slug: lessonSlug })
      : await supabase
          .from('lesson_progress')
          .upsert({ user_id: userId, course_slug: courseSlug, lesson_slug: lessonSlug }, { ignoreDuplicates: true });
    setBusy(false);
    if (error) return setError('Couldn’t save progress. Check your connection and try again.');
    setDone(!done);
    router.refresh();
  }

  return (
    <div className="panel" style={{ display: 'grid', gap: 8, padding: 12 }}>
      <button className={`btn btn-lg btn-block ${done ? 'btn-done' : 'btn-white'}`} onClick={toggle} disabled={busy}>
        {done ? (
          <>
            <span style={{ width: 12, height: 12, display: 'inline-flex' }}><CheckIcon /></span> Completed
          </>
        ) : busy ? 'Saving…' : 'Mark lesson complete'}
      </button>
      {done && nextHref && (
        <Link href={nextHref} className="btn btn-lg btn-block">Next lesson →</Link>
      )}
      {error && <div className="notice notice-err">{error}</div>}
    </div>
  );
}
