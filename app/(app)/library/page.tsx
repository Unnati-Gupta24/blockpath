import { getLibrary } from '@/lib/curriculum';
import { getBookmarkIds, requireUser } from '@/lib/data';
import ResourceLibrary from '@/components/ResourceLibrary';

export const metadata = { title: 'Library' };

type Props = { searchParams: Promise<{ saved?: string }> };

export default async function LibraryPage({ searchParams }: Props) {
  const { saved } = await searchParams;
  const { supabase, user } = await requireUser();
  const bookmarks = await getBookmarkIds(supabase);
  const items = getLibrary();

  return (
    <main className="page">
      <div className="wrap">
        <header className="page-head center">
          <span className="label dim">( Library )</span>
          <h1 className="t-xl" style={{ maxWidth: 760 }}>Every resource, in one place.</h1>
          <p className="t-body dim" style={{ margin: 0, maxWidth: 520 }}>
            {items.length} videos, docs, tools, books and practice sites. Star anything to keep it in your saved list.
          </p>
        </header>
        <ResourceLibrary userId={user.id} items={items} initialSaved={bookmarks} savedOnly={saved === '1'} />
      </div>
    </main>
  );
}
