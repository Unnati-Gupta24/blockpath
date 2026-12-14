import Link from 'next/link';
import TopBar from '@/components/TopBar';

export default function NotFound() {
  return (
    <>
      <TopBar label="404" />
      <main className="hero">
        <div className="wrap" style={{ textAlign: 'center', display: 'grid', justifyItems: 'center', gap: 24 }}>
          <span className="label dim">( Error 404 )</span>
          <h1 className="t-hero">This block isn’t on the chain.</h1>
          <Link href="/" className="btn btn-white btn-lg">Back home</Link>
        </div>
      </main>
    </>
  );
}
