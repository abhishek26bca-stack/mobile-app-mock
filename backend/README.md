# Native Plant Finder API

## Setup

1. Create a Supabase project.
2. Run `supabase/migrations/20261231_plant_finder.sql` in the Supabase SQL editor.
3. Copy `backend/.env.example` to `backend/.env`.
4. Fill `DATABASE_URL`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and the Supabase JWT secret.
5. Install dependencies: `pip install -r backend/requirements.txt`
6. Start: `uvicorn app.main:app --reload --app-dir backend`

The API docs are at `/docs`. Public catalogue endpoints do not require authentication. Favourites and notes require a Supabase access token. Admin plant management requires the authenticated user's profile role to be `admin`.

Never expose the Supabase service-role key or database password to Expo. The mobile app receives only the public anon key.
