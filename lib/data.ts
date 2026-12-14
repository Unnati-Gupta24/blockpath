import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { courses, progressKey, type Course } from '@/lib/curriculum';

export type Note = {
  id: string;
  user_id: string;
  title: string;
  content: string;
  course_slug: string | null;
  lesson_slug: string | null;
  tags: string[];
  pinned: boolean;
  created_at: string;
  updated_at: string;
};

export type Profile = {
  id: string;
  email: string | null;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
};

/** Returns the signed-in user and a server Supabase client, or redirects to /login. */
export async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  return { supabase, user };
}

type Supa = Awaited<ReturnType<typeof createClient>>;

export async function getProfile(supabase: Supa, userId: string): Promise<Profile | null> {
  const { data } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle();
  return (data as Profile) ?? null;
}

export async function getCompleted(supabase: Supa): Promise<Map<string, string>> {
  const { data } = await supabase.from('lesson_progress').select('course_slug, lesson_slug, completed_at');
  const map = new Map<string, string>();
  (data ?? []).forEach((r: { course_slug: string; lesson_slug: string; completed_at: string }) =>
    map.set(progressKey(r.course_slug, r.lesson_slug), r.completed_at),
  );
  return map;
}

export async function getNotes(supabase: Supa, limit?: number): Promise<Note[]> {
  let q = supabase.from('notes').select('*').order('pinned', { ascending: false }).order('updated_at', { ascending: false });
  if (limit) q = q.limit(limit);
  const { data } = await q;
  return (data as Note[]) ?? [];
}

export async function getBookmarkIds(supabase: Supa): Promise<string[]> {
  const { data } = await supabase.from('bookmarks').select('resource_id');
  return (data ?? []).map((r: { resource_id: string }) => r.resource_id);
}

export function courseProgress(course: Course, completed: Map<string, string>) {
  const done = course.lessons.filter((l) => completed.has(progressKey(course.slug, l.slug))).length;
  return { done, total: course.lessons.length, pct: Math.round((done / course.lessons.length) * 100) };
}

/** First lesson (in curriculum order) that isn't completed yet. */
export function nextLesson(completed: Map<string, string>) {
  for (const course of courses) {
    for (const lesson of course.lessons) {
      if (!completed.has(progressKey(course.slug, lesson.slug))) return { course, lesson };
    }
  }
  return null;
}
