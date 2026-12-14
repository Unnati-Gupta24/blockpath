# Blockpath: learn blockchain from scratch

A multi-page learning site in the spirit of Cyfrin Updraft, with an editorial studio-style design (pure black, white grotesk type, mono labels, electric-blue accent, floating bottom dock) inspired by tps.world:

- **Google sign-in** (Supabase Auth). Every learning page is protected.
- **7 tracks and 27 lessons**, each with embedded YouTube videos, docs, tools and practice links.
- **A notepad beside every lesson** that autosaves to the database.
- **A notebook** (`/notes`) with search, filters, tags, pinning, and Markdown export.
- **Progress tracking**, a dashboard, a library of 78 resources with bookmarks, and a profile page.
- Data lives in **Supabase Postgres** with row-level security, so each user can only read and change their own rows.

**Stack:** Next.js 15 (App Router) · React 19 · Supabase (Auth + Postgres) · plain CSS · TypeScript

```
app/
  page.tsx                      Landing page (public)
  login/                        Google sign-in (public)
  auth/callback/route.ts        OAuth code -> session cookie
  auth/signout/route.ts         Sign out
  (app)/dashboard               Progress, up next, recent notes      (protected)
  (app)/learn                   All tracks                            (protected)
  (app)/learn/[course]          Lessons in a track                    (protected)
  (app)/learn/[course]/[lesson] Video + resources + notepad + complete (protected)
  (app)/notes                   Notebook                              (protected)
  (app)/library                 All resources + bookmarks             (protected)
  (app)/profile                 Account, stats, sign out              (protected)
lib/curriculum.ts               ALL course content (edit this to add lessons)
supabase/schema.sql             Tables + security policies (run once)
middleware.ts                   Refreshes the session, guards protected pages
```

---

## Why Supabase rather than Neon?

Both have free Postgres. Supabase also includes Google login, and its row-level security works straight from the browser, so this app needs no separate auth service and no API server. With Neon you would still need an auth provider and server code for every read and write. Supabase is the simpler path here.

---

## Setup: about 20 minutes, all free

You need: a Google account, a GitHub account, and Node.js 20+ for local development.

### 1. Create the Supabase project (free)

1. Go to <https://supabase.com>, sign up, and click **New project**.
2. Pick a name and a strong database password, and choose the region closest to you (for India, **Mumbai / ap-south-1**).
3. When the project is ready, open **SQL Editor → New query**, paste all of `supabase/schema.sql`, and click **Run**. You should see "Success".
4. Open **Project Settings → API Keys** and copy:
   - the **Project URL** (`https://xxxx.supabase.co`)
   - the **Publishable key** (`sb_publishable_...`). Older projects show an **anon** key instead, which also works.

**Free plan (as of December 2026):** 2 active projects, 500 MB database, 50,000 monthly active users, 5 GB egress. **A free project is paused after 1 week with no activity.** You can un-pause it with one click in the dashboard, and your data is kept.

### 2. Create the Google OAuth client (free)

1. Go to <https://console.cloud.google.com> and create a project (for example "Blockpath").
2. Open **Google Auth Platform**. Set up **Branding** (app name, support email), then **Audience** (External) and add yourself as a test user while testing.
3. Under **Data Access**, make sure `openid`, `userinfo.email` and `userinfo.profile` are listed. Add `openid` manually if it's missing.
4. Under **Clients → Create client**, choose **Web application**:
   - **Authorized JavaScript origins:** `http://localhost:3000`. Add your Vercel URL here later, for example `https://blockpath-yourname.vercel.app`.
   - **Authorized redirect URIs:** your Supabase callback URL. Copy it from Supabase → **Authentication → Sign In / Providers → Google**. It looks like `https://xxxx.supabase.co/auth/v1/callback`.
5. Click **Create**, then copy the **Client ID** and **Client Secret**.

### 3. Connect Google to Supabase

1. In Supabase, open **Authentication → Sign In / Providers → Google**, turn it on, paste the Client ID and Client Secret, and save.
2. In **Authentication → URL Configuration**:
   - **Site URL:** `http://localhost:3000` for now. Change it to your Vercel URL after you deploy.
   - **Redirect URLs:** add `http://localhost:3000/auth/callback` and, after deploying, `https://YOUR-APP.vercel.app/auth/callback`.

### 4. Run it locally

```bash
npm install
cp .env.example .env.local      # then paste your URL and key into .env.local
npm run dev
```

Open <http://localhost:3000>, click **Sign in** and choose your Google account. You should land on the dashboard. Type in a lesson's notepad and refresh: the note is still there.

### 5. Get a free public link (Vercel)

1. Push this folder to a new GitHub repo:
   ```bash
   git init && git add . && git commit -m "Blockpath"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/blockpath.git
   git push -u origin main
   ```
2. Go to <https://vercel.com>, sign up with GitHub (the **Hobby** plan is free; no card needed), and click **Add New → Project**. Import the repo.
3. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_SUPABASE_URL` = your Project URL
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` = your publishable (or anon) key
4. Click **Deploy**. About a minute later you get a free link such as `https://blockpath-yourname.vercel.app`.
5. **Finish the auth wiring for the live URL. If you skip this, Google login fails in production:**
   - Supabase → Authentication → URL Configuration: set **Site URL** to the Vercel URL and add `https://…vercel.app/auth/callback` to **Redirect URLs**.
   - Google Cloud → your OAuth client: add the Vercel URL to **Authorized JavaScript origins**.

Each later `git push` redeploys automatically. Vercel's Hobby plan is for personal, non-commercial use. A commercial site needs the Pro plan.

**To let anyone sign in:** while the Google app is in "Testing", only the test users you listed can log in. In Google Auth Platform → **Audience**, click **Publish app** so anyone with a Google account can sign in. Basic scopes like these usually don't need Google's verification review.

---

## Adding or changing lessons

All content lives in `lib/curriculum.ts`. To add a lesson, copy an existing lesson object and change:

- `slug`: the URL part (keep it unique within the course and don't rename it later, because saved progress and notes point to it)
- `videos`: `{ id, title, creator }`. The `id` is the part after `watch?v=` in a YouTube URL
- `links`: docs, tools, practice sites
- `takeaways`, `summary`, and an optional `practice` task

The pages, dashboard, progress bars and library update automatically.

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| Login page says "Supabase isn't connected yet" | Env vars are missing. Check `.env.local` locally or Vercel → Settings → Environment Variables, then redeploy. |
| After Google you land on `/login?error=auth` | The callback URL isn't in Supabase **Redirect URLs**, or the Site URL is wrong. |
| Google shows `redirect_uri_mismatch` | The Google client's **Authorized redirect URI** must be the *Supabase* callback (`…supabase.co/auth/v1/callback`), not your site. |
| Google says "access blocked / app not verified" | Add yourself as a test user, or publish the app (see above). |
| Notes say "Not saved, retrying" | Run `supabase/schema.sql` again, or check whether the project is paused in Supabase. |
| Site was idle for a week and now fails | The free Supabase project is paused. Open the dashboard and click **Restore**. |
