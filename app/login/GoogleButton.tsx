'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { GoogleG } from '@/components/Icons';

export default function GoogleButton({ next, disabled }: { next: string; disabled?: boolean }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function signIn() {
    setLoading(true);
    setError(null);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
        queryParams: { prompt: 'select_account' },
      },
    });
    // On success the browser is redirected to Google, so we only get here on error.
    if (error) {
      setError(error.message);
      setLoading(false);
    }
  }

  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <button className="btn btn-white google-btn" onClick={signIn} disabled={disabled || loading}>
        <GoogleG />
        {loading ? 'Redirecting to Google…' : 'Continue with Google'}
      </button>
      {error && <div className="notice notice-err">{error}</div>}
    </div>
  );
}
