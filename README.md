# Steward

Parish treasury for a church family. Fast to log, clear to approve, and it does not move money.

Steward is a phone-sized demo. Sample books live in the browser. Nothing is sent to a server, and there is no real sign-in provider. Amounts are Canadian dollars.

The sample tree is Canada, then Ontario, then the cities Toronto and London. Toronto holds St. Brigid and St. Anne. London holds St. Paul. A person sees their own level and the units under it. They do not see the level above them, or a sibling region.

## Demo sign-in

Open the app and pick a role, then a person. There is no password.

- **Member** — Jonah Lee at St. Brigid, Noah Kim at St. Anne, Ada Mensah at St. Paul. A member only sees funds they have been added to.
- **Fund approver** — Daniel Mathew, Priya Nair, Sara Joseph, and Helen Okonkwo at St. Brigid. They sign the step they are named on, or the backup. They cannot sign their own claim.
- **Fund coordinator** — Imani Brooks, choir at St. Anne. A coordinator sees only the fund they are named on.
- **Church leader** — Ruth Abebe at St. Anne, and Nora Ellis at St. Paul. A church leader opens funds for their own church, names the approvers and an optional coordinator, and is added as an approver before the treasurer. They do not see another church.
- **Treasurer** — Thomas Reid (Toronto), Claire Beaulieu (Ontario), Naomi Singh (Canada), Owen Blake (London). Final approval. They see fund balances and the weekly report for their level and everything under it. Thomas can add a fund or a church under Toronto. Claire’s org tree rolls up Toronto and London. Naomi sees the whole sample. Payment is recorded as paid outside the app.
- **Admin** — Amelia Costa at St. Brigid. She sets people and roles for that parish, and each fund’s approver, backup, and up to two extra levels before the treasurer.

On More, switch between the dashboard and a simple home, or read how to add Steward to an iPhone or Android home screen.

## Funds and churches

A treasurer adds a fund (name, purpose, required approver, backup, up to two extra levels, optional coordinator) and a church under their own level. The new church gets a church leader, either someone already in the books or a new name. That leader signs in and opens funds for their church only.

The treasurer is always the last approver. A treasurer can sign for a fund under their level, and cannot sign their own claim. Closing a fund turns off its expense link (`/spend/…`), which accepts claims for that fund only.

Old books saved in this browser before the church family are replaced with this sample the next time the app opens. Use Restore sample parish on More to load it again.

## Money

Approved claims are marked **Approved — paid outside the app**. The treasurer can add a paid note (date and method). Reimbursement, Interac e-Transfer, cheques, and a member wallet are marked coming later. Official CRA donation receipts are marked coming later too. A gift can still be recorded as tax-deductible in the parish books.

## Try it

```bash
npm install
npm run dev
```

Sample data loads in the browser and stays on that device.
