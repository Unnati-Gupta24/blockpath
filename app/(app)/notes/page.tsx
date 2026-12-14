import { getNotes, requireUser } from '@/lib/data';
import NotesApp from '@/components/NotesApp';

export const metadata = { title: 'Notes' };

type Props = { searchParams: Promise<{ id?: string; new?: string }> };

export default async function NotesPage({ searchParams }: Props) {
  const { id, new: createNew } = await searchParams;
  const { supabase, user } = await requireUser();
  const notes = await getNotes(supabase);

  return (
    <main className="page">
      <div className="wrap">
        <header className="page-head">
          <span className="label dim">( Notebook )</span>
          <div className="between wrap-row" style={{ alignItems: 'end' }}>
            <h1 className="t-xl">Your notes.</h1>
            <span className="label dim">Autosaved to your account</span>
          </div>
        </header>
        <NotesApp userId={user.id} initialNotes={notes} initialId={id ?? null} startNew={createNew === '1'} />
      </div>
    </main>
  );
}
