'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

type Props = {
  userId: string;
  courseSlug: string;
  lessonSlug: string;
  lessonTitle: string;
  initialNote: { id: string; content: string; updatedAt: string } | null;
};

type State = 'idle' | 'saving' | 'saved' | 'error';

/**
 * One note per lesson, autosaved to Supabase ~0.8s after you stop typing.
 * Uses upsert on (user_id, course_slug, lesson_slug) so it can never create duplicates.
 */
export default function LessonNotepad({ userId, courseSlug, lessonSlug, lessonTitle, initialNote }: Props) {
  const [content, setContent] = useState(initialNote?.content ?? '');
  const [noteId, setNoteId] = useState(initialNote?.id ?? null);
  const noteIdRef = useRef<string | null>(initialNote?.id ?? null);
  const [state, setState] = useState<State>(initialNote ? 'saved' : 'idle');
  const [savedAt, setSavedAt] = useState<Date | null>(initialNote ? new Date(initialNote.updatedAt) : null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latest = useRef(content);
  const dirty = useRef(false);
  const [supabase] = useState(() => createClient());

  const save = useCallback(async () => {
    if (!dirty.current) return;
    dirty.current = false;
    setState('saving');
    // Existing note: update content only (keeps any title you set in the notebook).
    // First save: upsert, which is safe even if two saves race.
    const query = noteIdRef.current
      ? supabase.from('notes').update({ content: latest.current }).eq('id', noteIdRef.current)
      : supabase.from('notes').upsert(
          {
            user_id: userId,
            course_slug: courseSlug,
            lesson_slug: lessonSlug,
            title: lessonTitle,
            content: latest.current,
            tags: [courseSlug],
          },
          { onConflict: 'user_id,course_slug,lesson_slug' },
        );
    const { data, error } = await query.select('id, updated_at').single();
    if (error && noteIdRef.current && error.code === 'PGRST116') {
      // The note was deleted from the notebook: create it again.
      noteIdRef.current = null;
      dirty.current = true;
      return save();
    }
    if (error) {
      dirty.current = true; // retry on next keystroke / blur
      setState('error');
      return;
    }
    setNoteId(data.id);
    noteIdRef.current = data.id;
    setSavedAt(new Date(data.updated_at));
    setState(dirty.current ? 'saving' : 'saved');
  }, [supabase, userId, courseSlug, lessonSlug, lessonTitle]);

  function onChange(value: string) {
    setContent(value);
    latest.current = value;
    dirty.current = true;
    setState('saving');
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(save, 800);
  }

  // Save on tab close / navigation away.
  useEffect(() => {
    const flush = () => {
      if (timer.current) clearTimeout(timer.current);
      void save();
    };
    window.addEventListener('beforeunload', flush);
    return () => {
      window.removeEventListener('beforeunload', flush);
      flush();
    };
  }, [save]);

  const label =
    state === 'saving' ? 'Saving…' : state === 'error' ? 'Not saved, retrying' : state === 'saved' && savedAt ? `Saved ${savedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : 'Autosaves as you type';

  return (
    <div className="notepad">
      <div className="notepad-head">
        <div style={{ display: 'grid', gap: 6 }}>
          <span className="label">Lesson notes</span>
          <span className={`save label dim ${state}`}>
            <span className="dot" /> {label}
          </span>
        </div>
        {noteId && (
          <Link href={`/notes?id=${noteId}`} className="btn">Notebook ↗</Link>
        )}
      </div>
      <textarea
        value={content}
        onChange={(e) => onChange(e.target.value)}
        onBlur={() => {
          if (timer.current) clearTimeout(timer.current);
          void save();
        }}
        placeholder={'Write what you learned in your own words…\n\nKey idea —\nStill unsure about —\nLink / timestamp —'}
        spellCheck
      />
    </div>
  );
}
