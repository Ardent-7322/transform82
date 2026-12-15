# Transform 82 — Fitness Tracker

A responsive React + Vite fitness tracker for the December 15, 2026 – March 7, 2027 plan. Daily records include workout checklists, meal completion, water, sleep, weight, calories, protein and notes.

## Cloud sync setup (required for multiple devices)

This app uses Supabase Auth + a private `daily_logs` table. Each account can only read and edit its own logs through Row Level Security.

1. Create a free project at https://supabase.com.
2. In Supabase, open **Project Settings → API** and copy the Project URL and `anon`/publishable key. Never use the `service_role` key in a browser app.
3. In the project folder, copy `.env.example` to `.env` and fill in:

   ```env
   VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR_ANON_OR_PUBLISHABLE_KEY
   ```

4. In Supabase **SQL Editor**, run the contents of `supabase.sql`.
5. In Supabase **Authentication → URL Configuration**, add your local URL for development and your deployed URL after deployment. For email confirmation, use the confirmation link flow and configure the Site URL / redirect URLs.
6. Install and run locally:

   ```bash
   npm install
   npm run dev
   ```

## Deploy so it opens on any device

1. Push this project to a private GitHub repository.
2. Import the repository into Vercel (or Netlify).
3. Set build command to `npm run build` and output directory to `dist`.
4. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as deployment environment variables.
5. Deploy, then add the deployed URL to Supabase Authentication → URL Configuration.
6. Open the deployed URL on phone or laptop and sign in with the same account. Logs sync through Supabase.

## Notes

- The app contains 83 calendar dates inclusive (Dec 15 through Mar 7); the date difference is 82 days.
- The daily calorie and protein goals are starting estimates, not medical or dietetic advice. Adjust based on weekly weight trend and recovery.
- Workout schedule is phased: first 14 days reconditioning, next 14 days upper/lower, then PPL x 2.
- Records auto-save on the device and sync to the cloud when signed in. Without Supabase the app runs in local-only mode.
- Phone: open the deployed URL, then "Add to Home Screen".
