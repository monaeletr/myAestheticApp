# Private Reading Shelf

Milestone 1 implementation for a private reading archive.

## Setup

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the Supabase SQL editor.
3. Copy `.env.example` to `.env.local` and fill in:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Install dependencies and run the app:

```bash
npm install
npm run dev
```

## Scope

This build includes only Milestone 1:

- Supabase Auth
- protected routes
- manual book CRUD
- timeline sorted by finish date
- book detail/edit/delete

It intentionally excludes AI, reflections, moodboards, social features, and later roadmap milestones.
