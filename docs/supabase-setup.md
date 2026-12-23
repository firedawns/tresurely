# Shared demo on Supabase

This is only for the public demo at [https://firedawns.github.io/tresurely/](https://firedawns.github.io/tresurely/). It is not the production architecture. If the two settings below are missing, Tresurely keeps the books in the browser, exactly as it does today.

People on the demo sign in with email and a password. There is no Google sign-in and no one-time code. The anon key is safe to put in the website. It is not a service-role key. Row Level Security decides what each person can read.

## 1. Create a free project

1. Sign in at [https://supabase.com](https://supabase.com) and create a project on the free plan.
2. If **Canada Central** is offered as the region, choose it. Otherwise pick the closest region.
3. Wait until the project finishes starting.

## 2. Run the database script

1. In the project, open **SQL Editor**.
2. Paste the contents of `supabase/migrations/0001_ledger.sql` and run it. If that file was already applied, also run `supabase/migrations/0002_general_fund.sql`, `supabase/migrations/0003_invite_claim.sql`, and `supabase/migrations/0004_people_guard.sql`.
3. Optional: paste `supabase/seed.sql` and run that too. It adds Harbour Parish (`HAR-1001`) and St. Mark (`STM-1002`). Sign up later as `demo.treasurer@tresurely.test` to become that treasurer. Change the email in the seed first if you want a different address.

## 3. Turn off email confirmation

The demo is easier if a new account can sign in immediately. If confirmation stays on, the app tells the person to check their email. Use a real inbox: addresses such as `example.com` are rejected.

1. Open **Authentication** → **Providers** → **Email** (or **Authentication** → **Sign In / Providers**).
2. Leave email and password enabled.
3. Turn **Confirm email** off.
4. Save.

## 4. Copy the URL and the anon key

1. Open **Project Settings** → **API** (or **Data API**).
2. Copy the project URL. It looks like `https://xxxx.supabase.co`.
3. Copy the **anon** / **public** key. Do not copy the service-role key. That key must never be added to the website or to this repo.

## 5. Add them to GitHub and redeploy

1. Open the tresurely repository on GitHub → **Settings** → **Secrets and variables** → **Actions**.
2. Open **Variables** and add `VITE_SUPABASE_URL` with the project URL.
3. Open **Secrets** and add `VITE_SUPABASE_ANON_KEY` with the anon key.
4. Open **Actions** → **Deploy GitHub Pages** → **Run workflow**.

The next build of the Pages site includes those values. Until this step, the live site stays on-device.

## 6. Try it with two people

1. Open [https://firedawns.github.io/tresurely/](https://firedawns.github.io/tresurely/).
2. One person chooses **Get started**, enters a name, email, and password, then **Set up a new church**. The app shows a church ID such as `HAR-8326`.
3. The other person, on another phone, signs up with a different email and enters that church ID. They see **Request pending** and no balances.
4. The first person opens **Join requests**, approves a role, and the second person chooses **Check again**. Both now see that church. A church does not see the level above it. Nobody can approve their own claim.

To go back to on-device books, delete the two GitHub settings and run the Pages workflow again.
