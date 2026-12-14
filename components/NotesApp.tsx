'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { getLesson } from '@/lib/curriculum';
import type { Note } from '@/lib/data';

type Filter = 'all' | 'lesson' | 'free' | 'pinned';
type SaveState = 'saved' | 'saving' | 'error';

type Props = { userId: string; initialNotes: Note[]; initialId: string | null; startNew: boolean };

function sortNotes(list: Note[]) {
  return [...list].sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.updated_at.localeCompare(a.updated_at));
}

function download(filename: string, text: string) {
  const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function NotesApp({ userId, initialNotes, initialId, startNew }: Props) {
  const [supabase] = useState(() => createClient());
  const [notes, setNotes] = useState<Note[]>(sortNotes(initialNotes));
  const [activeId, setActiveId] = useState<string | null>(initialId ?? initialNotes[0]?.id ?? null);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [save, setSave] = useState<SaveState>('saved');
  const [tagDraft, setTagDraft] = useState('');
  const [error, setError] = useState<string | null>(null);
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  const pending = useRef<Record<string, Partial<Note>>>({});
  const created = useRef(false);

  const active = notes.find((n) => n.id === activeId) ?? null;

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notes.filter((n) => {
      if (filter === 'lesson' && !n.lesson_slug) return false;
      if (filter === 'free' && n.lesson_slug) return false;
      if (filter === 'pinned' && !n.pinned) return false;
      if (!q) return true;
      return n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q) || n.tags.some((t) => t.toLowerCase().includes(q));
    });
  }, [notes, query, filter]);

  // ---------- persistence ----------
  const flush = useCallback(
    async (id: string) => {
      const patch = pending.current[id];
      if (!patch) return;
      delete pending.current[id];
      setSave('saving');
      const { data, error } = await supabase.from('notes').update(patch).eq('id', id).select('updated_at').single();
      if (error) {
        pending.current[id] = { ...patch, ...pending.current[id] };
        setSave('error');
        return;
      }
      setNotes((list) => list.map((n) => (n.id === id ? { ...n, updated_at: data.updated_at } : n)));
      setSave(Object.keys(pending.current).length ? 'saving' : 'saved');
    },
    [supabase],
  );

  function patchNote(id: string, patch: Partial<Note>, immediate = false) {
    setNotes((list) => list.map((n) => (n.id === id ? { ...n, ...patch } : n)));
    pending.current[id] = { ...pending.current[id], ...patch };
    setSave('saving');
    clearTimeout(timers.current[id]);
    timers.current[id] = setTimeout(() => flush(id), immediate ? 0 : 700);
  }

  useEffect(() => {
    const flushAll = () => Object.keys(pending.current).forEach((id) => void flush(id));
    window.addEventListener('beforeunload', flushAll);
    return () => {
      window.removeEventListener('beforeunload', flushAll);
      flushAll();
    };
  }, [flush]);

  async function createNote() {
    setError(null);
    const { data, error } = await supabase
      .from('notes')
      .insert({ user_id: userId, title: 'Untitled note', content: '' })
      .select('*')
      .single();
    if (error) return setError('Couldn’t create the note. Check your connection.');
    setNotes((list) => sortNotes([data as Note, ...list]));
    setActiveId(data.id);
    setFilter('all');
    setQuery('');
  }

  // /notes?new=1 opens straight into a fresh note
  useEffect(() => {
    if (startNew && !created.current) {
      created.current = true;
      void createNote();
      window.history.replaceState(null, '', '/notes');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startNew]);

  async function deleteNote(id: string) {
    const note = notes.find((n) => n.id === id);
    if (!note || !window.confirm(`Delete “${note.title || 'Untitled'}”? This can’t be undone.`)) return;
    clearTimeout(timers.current[id]);
    delete pending.current[id];
    const { error } = await supabase.from('notes').delete().eq('id', id);
    if (error) return setError('Couldn’t delete the note.');
    const rest = notes.filter((n) => n.id !== id);
    setNotes(rest);
    setActiveId(rest[0]?.id ?? null);
  }

  function addTag() {
    if (!active) return;
    const t = tagDraft.trim().toLowerCase().replace(/\s+/g, '-');
    if (!t || active.tags.includes(t)) return setTagDraft('');
    patchNote(active.id, { tags: [...active.tags, t] }, true);
    setTagDraft('');
  }

  function exportAll() {
    const md = notes
      .map((n) => `# ${n.title || 'Untitled'}\n\n${n.tags.length ? `_Tags: ${n.tags.join(', ')}_\n\n` : ''}${n.content}\n`)
      .join('\n---\n\n');
    download('blockpath-notes.md', md);
  }

  const lessonRef = active?.course_slug && active.lesson_slug ? getLesson(active.course_slug, active.lesson_slug) : undefined;
  const saveLabel = save === 'saving' ? 'Saving…' : save === 'error' ? 'Not saved, will retry' : 'All changes saved';

  return (
    <>
      {error && <div className="notice notice-err" style={{ marginBottom: 12 }}>{error}</div>}
      <div className="notes">
        {/* ---------- sidebar ---------- */}
        <aside className="notes-side">
          <div className="row" style={{ gap: 6 }}>
            <input className="input" placeholder="Search notes" value={query} onChange={(e) => setQuery(e.target.value)} />
            <button className="btn btn-white" onClick={createNote} title="New note">+ New</button>
          </div>
          <div className="seg">
            {(['all', 'lesson', 'free', 'pinned'] as Filter[]).map((f) => (
              <button key={f} className={filter === f ? 'on' : ''} onClick={() => setFilter(f)}>
                {f === 'all' ? 'All' : f === 'lesson' ? 'Lessons' : f === 'free' ? 'Free' : 'Pinned'}
              </button>
            ))}
          </div>
          <div className="notes-scroll">
            {visible.length === 0 && <div className="t-sm dim" style={{ padding: 12 }}>No notes match.</div>}
            {visible.map((n) => (
              <button key={n.id} className={`nrow ${n.id === activeId ? 'on' : ''}`} onClick={() => setActiveId(n.id)}>
                <span className="between">
                  <span className="label dim">{n.pinned ? 'Pinned · ' : ''}{n.lesson_slug ? 'Lesson' : 'Note'}</span>
                  <span className="label dim">
                    {new Date(n.updated_at).toLocaleDateString(undefined, { day: '2-digit', month: '2-digit' })}
                  </span>
                </span>
                <span className="t">{n.title || 'Untitled'}</span>
                <span className="s">{n.content.split('\n').find((l) => l.trim()) || 'Empty note'}</span>
              </button>
            ))}
          </div>
          <button className="btn btn-block" onClick={exportAll} disabled={!notes.length}>Export all (.md)</button>
        </aside>

        {/* ---------- editor ---------- */}
        {active ? (
          <section className="editor">
            <div className="editor-top">
              <div className="between wrap-row">
                <span className={`save label dim ${save === 'saving' ? 'saving' : save === 'error' ? 'error' : 'saved'}`}>
                  <span className="dot" /> {saveLabel}
                </span>
                <div className="row" style={{ gap: 4, flexWrap: 'wrap' }}>
                  {lessonRef && (
                    <Link href={`/learn/${lessonRef.course.slug}/${lessonRef.lesson.slug}`} className="btn">Open lesson ↗</Link>
                  )}
                  <button className="btn" onClick={() => patchNote(active.id, { pinned: !active.pinned }, true)}>
                    {active.pinned ? 'Unpin' : 'Pin'}
                  </button>
                  <button className="btn" onClick={() => download(`${(active.title || 'note').replace(/[^\w\- ]+/g, '').trim() || 'note'}.md`, `# ${active.title}\n\n${active.content}\n`)}>
                    Download
                  </button>
                  <button className="btn btn-danger" onClick={() => deleteNote(active.id)}>Delete</button>
                </div>
              </div>
              <input
                className="editor-title"
                value={active.title}
                placeholder="Untitled note"
                onChange={(e) => patchNote(active.id, { title: e.target.value })}
              />
              <div className="row" style={{ flexWrap: 'wrap', gap: 6 }}>
                {lessonRef && <span className="tag tag-blue">Track {lessonRef.course.number} · {lessonRef.lesson.title}</span>}
                {active.tags.map((t) => (
                  <span key={t} className="tag">
                    #{t}
                    <button onClick={() => patchNote(active.id, { tags: active.tags.filter((x) => x !== t) }, true)} aria-label={`Remove ${t}`}>×</button>
                  </span>
                ))}
                <input
                  className="tag-input"
                  placeholder="+ Add tag, press enter"
                  value={tagDraft}
                  onChange={(e) => setTagDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ',') {
                      e.preventDefault();
                      addTag();
                    }
                  }}
                  onBlur={addTag}
                />
              </div>
            </div>
            <textarea
              className="editor-body"
              value={active.content}
              placeholder="Start writing…"
              onChange={(e) => patchNote(active.id, { content: e.target.value })}
            />
          </section>
        ) : (
          <section className="editor" style={{ display: 'grid', placeItems: 'center', minHeight: 420 }}>
            <div style={{ display: 'grid', gap: 16, justifyItems: 'center', textAlign: 'center', padding: 24 }}>
              <span className="label dim">( Empty )</span>
              <h2 className="t-lg">No note selected.</h2>
              <p className="t-sm dim" style={{ margin: 0 }}>Create a free-form note, or open a lesson and type in its notepad.</p>
              <button className="btn btn-white btn-lg" onClick={createNote}>+ New note</button>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
