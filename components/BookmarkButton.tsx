'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { StarIcon } from './Icons';

type Props = { userId: string; resourceId: string; initial: boolean; onChange?: (saved: boolean) => void };

export default function BookmarkButton({ userId, resourceId, initial, onChange }: Props) {
  const [saved, setSaved] = useState(initial);
  const [busy, setBusy] = useState(false);

  async function toggle() {
    if (busy) return;
    setBusy(true);
    const next = !saved;
    setSaved(next); // optimistic
    const supabase = createClient();
    const { error } = next
      ? await supabase.from('bookmarks').upsert({ user_id: userId, resource_id: resourceId }, { ignoreDuplicates: true })
      : await supabase.from('bookmarks').delete().match({ user_id: userId, resource_id: resourceId });
    if (error) setSaved(!next); // roll back
    else onChange?.(next);
    setBusy(false);
  }

  return (
    <button className={`star ${saved ? 'on' : ''}`} onClick={toggle} aria-pressed={saved} title={saved ? 'Remove from saved' : 'Save to library'}>
      <StarIcon filled={saved} />
    </button>
  );
}
