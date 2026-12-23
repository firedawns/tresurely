# Tresurely

Parish treasury for a church family. Fast to log, clear to approve, and it does not move money.

Tresurely is a phone-sized app. A new browser starts empty. Nothing is sent to a server, and there is no password, code, or Google sign-in. The default currency is Canadian dollars.

## First visit

A plain-language walkthrough is in [docs/first-time-login.md](docs/first-time-login.md).

The welcome screen offers **Get started** and **Load demo data**. Get started asks for a name and email, then how you help (submit expenses, review them, or look after the funds), then a church ID. There is no password, no code, and no Google sign-in.

- **ID found, and the person opened an invite link** (the link carries the church ID plus a token): they join directly with the invited role.
- **ID found, with no invite:** Tresurely files a join request. The person sees Request pending and no funds, balances, or claims. A church leader or treasurer approves a role (and a fund, for a member or coordinator) or declines.
- **ID not found:** the screen says so, and offers another try or a new church.

**Set up a new church or organization** searches this device by name and city first (“Is this your church?”). Picking a match files a join request. Otherwise the creator enters the name, city, level (one church up to a country), currency (CAD unless they change it), and an optional CRA charity number. They become the treasurer. Tresurely generates the church ID (for example `STA-4821`). People never type an ID of their own. The code is shown with copy and share, and again on More.

They can then add levels and several churches in one sitting. Each church gets its own ID and a leader name, with an optional email. Next is the first fund and an optional opening balance, then invites grouped by church. The dashboard shows the Getting started list until it is dismissed.

A new fund with no approver named uses the church leader on a church fund, or the treasurer of that level otherwise. An invited person confirms their name and email on the link and then sees only their church or fund. Members only see funds they were invited to. Invite links work on the device that created them, because the books stay in the browser.

Church ID lookup, the name-and-city search, and join requests go through a small directory (`lookupById`, `searchByNameCity`, `createJoinRequest`, `listJoinRequests`, `decideJoinRequest` in `src/lib/ledger/directory.ts`). Today that directory reads the books in this browser. There is no server yet. A hosting decision is due 8 December 2026, and a server can replace those methods later without changing the screens.

**Load demo data** fills DMW sample books. **Clear all data**, on More, returns to the welcome screen. Sample data is never loaded on a fresh visit.

The sample tree is DMW Sample Canada, then Ontario, then Toronto and London. Toronto holds DMW Sample St. Brigid and St. Anne. London holds St. Paul. Names are labeled Sample so testers can see they are dummy books. A person sees their own level and the units under it. They do not see the level above them, or a sibling region.

A new church also gets a **General reimbursements** fund, so someone can submit an everyday expense with a fund and a category and without creating an event.

## Demo sign-in

Open the app and pick a role, then a person. There is no password.

- **Member** — Jonah Lee at St. Brigid, Noah Kim at St. Anne, Ada Mensah at St. Paul. A member only sees funds they have been added to.
- **Fund approver** — Daniel Mathew, Priya Nair, Sara Joseph, and Helen Okonkwo at St. Brigid. They sign the step they are named on, or the backup. They cannot sign their own claim.
- **Fund coordinator** — Imani Brooks, choir at St. Anne. A coordinator sees only the fund they are named on.
- **Church leader** — Ruth Abebe at St. Anne, and Nora Ellis at St. Paul. A church leader opens funds for their own church, names the approvers and an optional coordinator, and is added as an approver before the treasurer. They do not see another church.
- **Treasurer** — Thomas Reid (Toronto), Claire Beaulieu (Ontario), Naomi Singh (Canada), Owen Blake (London). Final approval. They see fund balances and the weekly report for their level and everything under it. Thomas can add a fund or a church under Toronto. Claire’s org tree rolls up Toronto and London. Naomi sees the whole sample. Payment is recorded as paid outside the app.
- **Admin** — Amelia Costa at St. Brigid. She sets people and roles for that parish, and each fund’s approver, backup, and up to two extra levels before the treasurer.

On More, switch between the dashboard and a simple home, or read how to add Tresurely to an iPhone or Android home screen.

## Funds and churches

A treasurer adds a fund (name, purpose, required approver, backup, up to two extra levels, optional coordinator) and a church under their own level. The new church gets a church leader, either someone already in the books or a new name. That leader signs in and opens funds for their church only.

The treasurer is always the last approver. A treasurer can sign for a fund under their level, and cannot sign their own claim. Closing a fund turns off its expense link (`/spend/…`), which accepts claims for that fund only.

On More, Load demo data replaces whatever is on this device with the sample. Clear all data wipes it and returns to the welcome screen.

## Money

Approved claims are marked **Approved — paid outside the app**. The treasurer can add a paid note (date and method). Reimbursement, Interac e-Transfer, cheques, and a member wallet are marked coming later. Official CRA donation receipts are marked coming later too. A gift can still be recorded as tax-deductible in the parish books.

## Live app

The public app is [https://firedawns.github.io/tresurely/](https://firedawns.github.io/tresurely/). With no Supabase settings, the books stay in that browser. When `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set at build time, the demo shares one set of books. That is a free-plan demo, not the production hosting decision. The steps are in [docs/supabase-setup.md](docs/supabase-setup.md). Add it to an iPhone or Android home screen from More, or from the browser’s install prompt.

A push to `main` runs the **Deploy GitHub Pages** workflow (`.github/workflows/pages.yml`). That builds a static copy with `npm run build:pages` and publishes the `gh-pages` folder. The workflow can also be started by hand from the Actions tab. Local `npm run dev` is unchanged and still serves the app at the site root, not under `/tresurely/`.

## Try it

```bash
npm install
npm run dev
```

The books stay in the browser. A first visit opens the welcome screen.
